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
import { PIECE_VALUES, type ColorSide, type PieceType } from './types/chess';
import { chooseMoveForAge } from './ai/aiEngine';
import {
  RoomHostManager,
  type CompactMoveRecord,
  type HostMode,
  type MovePayload,
} from './net/RoomHostManager';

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
let room!: RoomHostManager;
let roomMoveHistory: CompactMoveRecord[] = [];
const remoteMoveQueue: MovePayload[] = [];
let drainingRemoteMoves = false;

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
  onHostRoom: (mode: HostMode) => {
    const hostColor = settingsStore.get().playerColor;
    room.hostRoom(hostColor, mode);
  },
  onJoinRoom: (code: string, role: 'player' | 'spectator') => {
    room.joinRoom(code, role);
  },
  onLeaveRoom: () => {
    room.leaveRoom();
  },
  onStartHostedMatch: () => {
    startNewMatch();
  },
  onSkipCutscene: () => choreography.requestSkip(),
  onPromotionChosen: (mv) => void handlePlayerMove(mv),
  onModalToggle: (open) => {
    if (open) {
      board.inputEnabled = false;
    } else if (matchActive && !busy && canLocalPlayerMove()) {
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

function getLocalBoardOrientation(): ColorSide {
  if (room.role === 'opponent' || room.role === 'host') return room.myColor;
  if (room.role === 'spectator') return room.hostColor;
  return settingsStore.get().playerColor;
}

function canLocalPlayerMove(): boolean {
  if (!matchActive || busy) return false;
  if (room.role === 'spectator') return false;
  if (room.role === 'host' && room.hostMode === 'spectate_cpu') return false;
  if (room.role === 'host' || room.role === 'opponent') {
    return engine.getTurn() === room.myColor;
  }
  return engine.getTurn() === settingsStore.get().playerColor;
}

function syncBoardForRemoteState(history: CompactMoveRecord[], hostColor: ColorSide): void {
  stopTitleDemo();
  choreography.requestSkip();
  choreography.resetMatchCounters();
  resetDialogueHistory();
  remoteMoveQueue.length = 0;
  drainingRemoteMoves = false;
  board.setArenaMood('neutral');
  board.clearCheckmateVectors();
  engine.reset();
  roomMoveHistory = [...history];

  for (const m of history) {
    engine.applyMove(m.from, m.to, m.promotion);
  }

  const orient = room.role === 'opponent' ? room.myColor : hostColor;
  board.setOrientation(orient, true);
  board.syncFromPieces(
    engine.getVisualPieces(),
    engine.getTension(),
    engine.isDesperate('w'),
    engine.isDesperate('b'),
    true,
  );
  matchActive = true;
  busy = false;
  ui.showTitle(false);
  ui.closeRoomModal();
  const lastSan = engine.getSanHistory().at(-1) ?? '';
  const banner =
    room.role === 'spectator'
      ? `SPECTATING ROOM ${room.roomCode}`
      : canLocalPlayerMove()
        ? `YOUR TURN (${room.myColor === 'w' ? 'WHITE' : 'BLACK'})`
        : `WAITING FOR OPPONENT...`;
  ui.updateHud(engine.getTurn(), engine.getTension(), lastSan, banner, engine.getMaterialDiff());
  board.inputEnabled = canLocalPlayerMove();
}

async function drainRemoteMoveQueue(): Promise<void> {
  if (drainingRemoteMoves) return;
  drainingRemoteMoves = true;
  try {
    while (remoteMoveQueue.length > 0) {
      const next = remoteMoveQueue.shift()!;
      if (!matchActive) break;
      await executeTurnMove(next.from, next.to, next.promotion);
    }
  } finally {
    drainingRemoteMoves = false;
  }
}

room = new RoomHostManager({
  onStatusChanged: (state) => {
    ui.updateRoomState(state);
  },
  getWelcomePayload: (assignedRole, assignedColor) => ({
    type: 'welcome',
    roomCode: room.roomCode,
    hostColor: room.hostColor,
    hostMode: room.hostMode,
    assignedRole,
    assignedColor,
    matchActive,
    moveHistory: [...roomMoveHistory],
    opponentConnected: room.getSnapshot().opponentConnected,
    spectatorCount: room.getSnapshot().spectatorCount,
  }),
  onRemoteWelcome: (msg) => {
    if (msg.matchActive || msg.moveHistory.length > 0) {
      syncBoardForRemoteState(msg.moveHistory, msg.hostColor);
    } else {
      ui.updateRoomState(room.getSnapshot());
    }
  },
  onRemoteStartMatch: (msg) => {
    syncBoardForRemoteState([], msg.hostColor);
  },
  onRemoteMove: (msg) => {
    if (!matchActive) {
      syncBoardForRemoteState([], room.hostColor);
    }
    remoteMoveQueue.push(msg);
    void drainRemoteMoveQueue();
  },
  onRemoteMoveRequest: (msg) => {
    if (room.role !== 'host' || !matchActive || busy || room.hostMode !== 'pvp') return;
    const expectedTurn = room.hostColor === 'w' ? 'b' : 'w';
    if (engine.getTurn() !== expectedTurn) return;
    void executeTurnMove(msg.from, msg.to, msg.promotion);
  },
  onRemoteUndo: (msg) => {
    syncBoardForRemoteState(msg.moveHistory, room.hostColor);
  },
});

function startNewMatch(): void {
  stopTitleDemo();
  choreography.requestSkip();
  choreography.resetMatchCounters();
  resetDialogueHistory();
  remoteMoveQueue.length = 0;
  drainingRemoteMoves = false;
  board.setArenaMood('neutral');
  board.clearCheckmateVectors();
  audioManager.playOpeningBgm(false);
  audioManager.setBgmDucked(true);
  engine.reset();
  roomMoveHistory = [];

  const pColor = getLocalBoardOrientation();
  board.setOrientation(pColor, true);
  board.syncFromPieces(engine.getVisualPieces(), engine.getTension(), false, false, true);
  matchActive = true;
  busy = false;
  ui.updateHud(engine.getTurn(), engine.getTension(), '', '', 0);

  if (room.role === 'host') {
    room.broadcastStartMatch(room.hostColor, room.hostMode);
    if (room.hostMode === 'spectate_cpu') {
      board.inputEnabled = false;
      void triggerCpuTurn();
      return;
    }
    board.inputEnabled = canLocalPlayerMove();
    if (!board.inputEnabled) {
      ui.updateHud(
        engine.getTurn(),
        engine.getTension(),
        '',
        `Room ${room.roomCode}: Waiting for opponent...`,
        0,
      );
    }
    return;
  }

  if (engine.getTurn() !== pColor) {
    board.inputEnabled = false;
    void triggerCpuTurn();
  } else {
    board.inputEnabled = true;
  }
}

async function handlePlayerMove(mv: Move): Promise<void> {
  if (!matchActive || busy) return;
  if (room.role === 'spectator') return;
  if (room.role === 'opponent') {
    if (!canLocalPlayerMove()) return;
    board.inputEnabled = false;
    board.clearSelection();
    room.sendMoveRequest(mv.from, mv.to, mv.promotion as PieceType | undefined);
    return;
  }
  engine.saveSnapshot();
  await executeTurnMove(mv.from, mv.to, mv.promotion as PieceType | undefined);
}

function handleUndo(): void {
  if (!matchActive || busy || !engine.canUndo()) return;
  if (room.role === 'opponent' || room.role === 'spectator') return;
  choreography.requestSkip();
  board.setArenaMood('neutral');
  board.clearCheckmateVectors();
  engine.undo();
  if (roomMoveHistory.length > 0) roomMoveHistory.pop();
  if (room.role === 'host') {
    room.broadcastUndo(roomMoveHistory);
  }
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
  board.inputEnabled = canLocalPlayerMove();
}

async function executeTurnMove(from: Square, to: Square, promotion?: PieceType): Promise<void> {
  busy = true;
  board.inputEnabled = false;
  board.clearSelection();

  const ctx = engine.applyMove(from, to, promotion);
  if (!ctx) {
    busy = false;
    board.inputEnabled = canLocalPlayerMove();
    return;
  }

  roomMoveHistory.push({ from, to, promotion });
  if (room.role === 'host') {
    room.broadcastMove(from, to, promotion);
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
    if (room.role === 'spectator' || (room.role === 'host' && room.hostMode === 'spectate_cpu')) {
      const winner = ctx.move.color === 'w' ? 'WHITE' : 'BLACK';
      ui.showMatchEnd('CHECKMATE', '詰み', `${winner} wins the battle!`, `${winner} の勝利！`);
    } else {
      const mySide = getLocalBoardOrientation();
      const playerWon = ctx.move.color === mySide;
      if (playerWon) {
        ui.showMatchEnd('CHECKMATE', '詰み — 勝利', 'Victory! You conquered the board.', '勝利！盤上を制圧した。');
      } else {
        ui.showMatchEnd('CHECKMATE', '詰み — 敗北', 'Defeat. Your King was sealed.', '敗北。王を封じられた。');
      }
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
  if (room.role === 'none') {
    if (engine.getTurn() !== settingsStore.get().playerColor) {
      await triggerCpuTurn();
    } else {
      board.inputEnabled = true;
    }
  } else if (room.role === 'host' && room.hostMode === 'spectate_cpu') {
    await triggerCpuTurn();
  } else {
    board.inputEnabled = canLocalPlayerMove();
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

const urlRoom = new URLSearchParams(window.location.search).get('room');
if (urlRoom && urlRoom.trim().length >= 4) {
  ui.openRoomModal(urlRoom.trim().toUpperCase());
}
