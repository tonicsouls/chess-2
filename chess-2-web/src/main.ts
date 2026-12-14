import './style.css';
import gsap from 'gsap';
import { Chess, type Move, type Square } from 'chess.js';
import { audioManager } from './audio/AudioManager';
import { Board25DScene } from './board/Board25DScene';
import { TacticalEngine } from './chess/TacticalEngine';
import { ChoreographyRunner } from './cinematics/ChoreographyRunner';
import { resetDialogueHistory } from './data/dialogueDb';
import { settingsStore } from './state/settings';
import { UIManager } from './ui/UIManager';
import { PIECE_VALUES, type PieceType } from './types/chess';
import { chooseMoveForAge } from './ai/aiEngine';

const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
const uiRoot = document.getElementById('ui-root') as HTMLElement;

const engine = new TacticalEngine();
let aiWorker: Worker | null = null;
const canUseWorker =
  (typeof __STANDALONE_HTML__ === 'undefined' || !__STANDALONE_HTML__) &&
  window.location.protocol !== 'file:' &&
  typeof Worker !== 'undefined';

let matchActive = false;
let busy = false;
let aiReqCounter = 0;
let pendingAiResolver: ((mv: { from: string; to: string; promotion?: string } | null) => void) | null = null;

if (canUseWorker) {
  try {
    aiWorker = new Worker(new URL('./ai/ai.worker.ts', import.meta.url), { type: 'module' });
    aiWorker.onmessage = (
      ev: MessageEvent<{ requestId: number; move: { from: string; to: string; promotion?: string } | null }>,
    ) => {
      if (ev.data.requestId === aiReqCounter && pendingAiResolver) {
        const res = pendingAiResolver;
        pendingAiResolver = null;
        res(ev.data.move);
      }
    };
    aiWorker.onerror = () => {
      aiWorker = null;
      if (pendingAiResolver) {
        const res = pendingAiResolver;
        pendingAiResolver = null;
        res(null);
      }
    };
  } catch {
    aiWorker = null;
  }
}

// Live Title Screen CPU-vs-CPU Demo State
let demoActive = false;
let demoTimer: number | null = null;
const demoEngine = new TacticalEngine();

function requestAiMove(
  fen: string,
  intelligenceAge: number,
): Promise<{ from: string; to: string; promotion?: string } | null> {
  if (!aiWorker) {
    return new Promise((resolve) => {
      window.setTimeout(() => resolve(chooseMoveForAge(fen, intelligenceAge)), 20);
    });
  }
  aiReqCounter++;
  const reqId = aiReqCounter;
  return new Promise((resolve) => {
    pendingAiResolver = resolve;
    aiWorker!.postMessage({ requestId: reqId, fen, intelligenceAge });
  });
}

let board!: Board25DScene;
let ui!: UIManager;
let choreography!: ChoreographyRunner;

function pickSmartDemoMove(fen: string): Move | null {
  const c = new Chess(fen);
  const moves = c.moves({ verbose: true });
  if (moves.length === 0) return null;

  const scored = moves.map((mv) => {
    let score = Math.random() * 1.4;
    if (mv.captured) {
      score += 4 + (PIECE_VALUES[mv.captured as PieceType] ?? 1);
    }
    if (mv.san.includes('+')) score += 3.5;
    if (mv.san.includes('#')) score += 40;
    if (mv.to === 'd4' || mv.to === 'e4' || mv.to === 'd5' || mv.to === 'e5') score += 2.2;
    if (mv.piece === 'n' || mv.piece === 'b') score += 0.9;
    return { mv, score };
  });
  scored.sort((a, b) => b.score - a.score);
  const topN = Math.min(3, scored.length);
  return scored[Math.floor(Math.random() * topN)].mv;
}

function stopTitleDemo(): void {
  demoActive = false;
  if (demoTimer !== null) {
    window.clearTimeout(demoTimer);
    demoTimer = null;
  }
  board.setTitleDemoOrbit(false);
}

function startTitleDemo(): void {
  stopTitleDemo();
  demoActive = true;
  demoEngine.reset();
  board.setArenaMood('neutral');
  board.setOrientation('w', false);
  board.syncFromPieces(demoEngine.getVisualPieces(), 0, false, false, true);
  board.setTitleDemoOrbit(true);
  scheduleNextDemoStep(950);
}

function scheduleNextDemoStep(delayMs: number): void {
  if (!demoActive) return;
  demoTimer = window.setTimeout(() => void runTitleDemoStep(), delayMs);
}

async function runTitleDemoStep(): Promise<void> {
  if (!demoActive || matchActive) return;
  const mv = pickSmartDemoMove(demoEngine.getFen());
  if (!mv || demoEngine.getSanHistory().length >= 60) {
    demoEngine.reset();
    board.syncFromPieces(demoEngine.getVisualPieces(), 0, false, false, true);
    scheduleNextDemoStep(1400);
    return;
  }

  const ctx = demoEngine.applyMove(mv.from, mv.to, mv.promotion as PieceType | undefined);
  if (!ctx) {
    scheduleNextDemoStep(900);
    return;
  }

  const mover = board.getPieceById(ctx.moverId);
  const endPos = board.squareToWorld(ctx.toSq);
  if (mover) {
    mover.isAnimating = true;
    await gsap.to(mover.root.position, {
      x: endPos.x,
      z: endPos.z,
      duration: 0.34,
      ease: 'power2.out',
    });
    mover.square = ctx.toSq;
    mover.isAnimating = false;
  }

  if (!demoActive) return;
  if (ctx.capturedId >= 0) board.removePieceById(ctx.capturedId);
  if (ctx.isCastlingKingside || ctx.isCastlingQueenside) {
    board.syncFromPieces(demoEngine.getVisualPieces(), 0, false, false, false);
  }
  board.setLastMoveSquares(ctx.fromSq, ctx.toSq, ctx.givesCheck ? ctx.checkingKingSq : null);

  if (ctx.isCheckmate || ctx.isDraw) {
    scheduleNextDemoStep(2200);
    window.setTimeout(() => {
      if (demoActive) {
        demoEngine.reset();
        board.syncFromPieces(demoEngine.getVisualPieces(), 0, false, false, true);
      }
    }, 2000);
  } else {
    scheduleNextDemoStep(1150);
  }
}

board = new Board25DScene(canvas, {
  getLegalMovesFrom: (sq) => engine.getLegalMovesFrom(sq),
  getPieceAt: (sq) => engine.getPieceAt(sq),
  onMoveSelected: (mv) => void handlePlayerMove(mv),
  onPromotionRequested: (matches) => {
    board.inputEnabled = false;
    ui.showPromotionPicker(matches);
  },
});

ui = new UIManager(uiRoot, {
  onStartMatch: () => startNewMatch(),
  onUndo: () => handleUndo(),
  onMenu: () => {
    choreography.requestSkip();
    matchActive = false;
    busy = false;
    board.inputEnabled = false;
    board.setArenaMood('neutral');
    board.clearCheckmateVectors();
    audioManager.setBgmDucked(false);
    ui.showTitle(true);
  },
  onSkipCutscene: () => choreography.requestSkip(),
  onPromotionChosen: (mv) => void handlePlayerMove(mv),
  onModalToggle: (open) => {
    if (open) {
      board.inputEnabled = false;
    } else if (matchActive && !busy && engine.getTurn() === settingsStore.get().playerColor) {
      board.inputEnabled = true;
    }
  },
  onTitleVisibilityChanged: (visible) => {
    if (visible && !matchActive) {
      startTitleDemo();
    } else if (!visible) {
      stopTitleDemo();
    }
  },
});

choreography = new ChoreographyRunner(board, {
  showKanji: (k, col, ms) => ui.showKanji(k, col, ms),
  showMonologue: (pt, pc, line, sec) => ui.showMonologue(pt, pc, line, sec),
  showNarrator: (line, sec) => ui.showNarrator(line, sec),
  showFlashback: (at, ac, en, jp, sec, bwManga) => ui.showFlashback(at, ac, en, jp, sec, bwManga),
  showAscensionFlashback: (frames, sec) => ui.showAscensionFlashback(frames, sec),
  skipDialogue: () => ui.skipDialogue(),
  hideDialogue: () => ui.hideDialogue(),
});

function startNewMatch(): void {
  stopTitleDemo();
  choreography.requestSkip();
  choreography.resetMatchCounters();
  resetDialogueHistory();
  board.setArenaMood('neutral');
  board.clearCheckmateVectors();
  audioManager.playOpeningBgm(false);
  audioManager.setBgmDucked(true);
  engine.reset();

  const pColor = settingsStore.get().playerColor;
  board.setOrientation(pColor, true);
  board.syncFromPieces(engine.getVisualPieces(), engine.getTension(), false, false, true);
  matchActive = true;
  busy = false;
  ui.updateHud(engine.getTurn(), engine.getTension(), '', '', 0);

  if (engine.getTurn() !== pColor) {
    board.inputEnabled = false;
    void triggerCpuTurn();
  } else {
    board.inputEnabled = true;
  }
}

async function handlePlayerMove(mv: Move): Promise<void> {
  if (!matchActive || busy) return;
  engine.saveSnapshot();
  await executeTurnMove(mv.from, mv.to, mv.promotion as PieceType | undefined);
}

function handleUndo(): void {
  if (!matchActive || busy || !engine.canUndo()) return;
  choreography.requestSkip();
  board.setArenaMood('neutral');
  board.clearCheckmateVectors();
  engine.undo();
  board.syncFromPieces(
    engine.getVisualPieces(),
    engine.getTension(),
    engine.isDesperate('w'),
    engine.isDesperate('b'),
    false,
  );
  ui.updateHud(
    engine.getTurn(),
    engine.getTension(),
    '',
    settingsStore.pickText('Turn undone.', '一手戻しました。'),
    engine.getMaterialDiff(),
  );
  board.inputEnabled = engine.getTurn() === settingsStore.get().playerColor;
}

async function executeTurnMove(from: Square, to: Square, promotion?: PieceType): Promise<void> {
  busy = true;
  board.inputEnabled = false;
  board.clearSelection();

  const ctx = engine.applyMove(from, to, promotion);
  if (!ctx) {
    busy = false;
    board.inputEnabled = true;
    return;
  }

  let badge = '';
  if (ctx.moveQuality === 'brilliant') badge = '  [!! BRILLIANT]';
  else if (ctx.moveQuality === 'excellent') badge = '  [! EXCELLENT]';
  else if (ctx.moveQuality === 'blunder') badge = '  [?? BLUNDER]';

  ui.updateHud(engine.getTurn(), ctx.newTension, ctx.san + badge, '', ctx.materialDiff);
  await choreography.playMoveSequence(ctx, engine);

  if (!matchActive) {
    busy = false;
    return;
  }

  if (ctx.isCheckmate) {
    matchActive = false;
    busy = false;
    const playerWon = ctx.move.color === settingsStore.get().playerColor;
    if (playerWon) {
      ui.showMatchEnd('CHECKMATE', '詰み — 勝利', 'Victory! You conquered the board.', '勝利！盤上を制圧した。');
    } else {
      ui.showMatchEnd('CHECKMATE', '詰み — 敗北', 'Defeat. The CPU sealed your King.', '敗北。CPUに王を封じられた。');
    }
    return;
  }

  if (ctx.isDraw) {
    matchActive = false;
    busy = false;
    ui.showMatchEnd('DRAW', '引き分け', `Draw (${ctx.drawReason}).`, '引き分け。');
    return;
  }

  busy = false;
  if (engine.getTurn() !== settingsStore.get().playerColor) {
    await triggerCpuTurn();
  } else {
    board.inputEnabled = true;
  }
}

async function triggerCpuTurn(): Promise<void> {
  if (!matchActive || busy) return;
  busy = true;
  const age = settingsStore.get().intelligenceAge;
  ui.updateHud(
    engine.getTurn(),
    engine.getTension(),
    engine.getSanHistory().at(-1) ?? '',
    settingsStore.pickText(`CPU (${age} yo) is thinking...`, `CPU (${age}歳) が思考中……`),
    engine.getMaterialDiff(),
  );

  const chosen = await requestAiMove(engine.getFen(), age);
  busy = false;
  if (!matchActive || !chosen) return;

  await executeTurnMove(chosen.from as Square, chosen.to as Square, chosen.promotion as PieceType | undefined);
}

// Initial boot: show Title Screen over live panning CPU-vs-CPU regular chess match!
board.inputEnabled = false;
ui.showTitle(true);
