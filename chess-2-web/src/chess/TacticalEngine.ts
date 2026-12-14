import { Chess, type Move, type Square } from 'chess.js';
import {
  PIECE_VALUES,
  type ColorSide,
  type CounterBanterId,
  type FileChar,
  type MoveContext,
  type MoveQuality,
  type PieceType,
  type PieceVisualRef,
  type SpriteTier,
  type UltimateArtId,
} from '../types/chess';
import { detectGambitFromSan } from '../data/gambitBookDb';

interface Snapshot {
  fen: string;
  pieceIds: Record<string, number>;
  pieceOriginFile: Record<number, FileChar>;
  movedPieceIds: number[];
  avengedPieceIds: number[];
  promotedPieceIds: number[];
  killerVictims: Record<number, PieceType[]>;
  capturedByWhite: PieceType[];
  capturedByBlack: PieceType[];
  sanHistory: string[];
  tension: number;
  resonance: { w: number; b: number };
  lastCaptureSq: Square | null;
  lastCapturePly: number;
  plyCount: number;
  kingCheckedCount: { w: number; b: number };
  lastCastledPly: { w: number; b: number };
  castledSide: { w: 'k' | 'q' | null; b: 'k' | 'q' | null };
  lastMoveFrom: Square | null;
  lastMoveTo: Square | null;
  lastMoverPiece: PieceType | null;
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
const CENTRAL_SQUARES = new Set<Square>(['d4', 'e4', 'd5', 'e5']);

export class TacticalEngine {
  private chess: Chess;
  private pieceIds: Record<string, number> = {};
  private pieceOriginFile: Record<number, FileChar> = {};
  private movedPieceIds = new Set<number>();
  private avengedPieceIds = new Set<number>();
  private promotedPieceIds = new Set<number>();
  private killerVictims: Record<number, PieceType[]> = {};
  private capturedByWhite: PieceType[] = [];
  private capturedByBlack: PieceType[] = [];
  private sanHistory: string[] = [];
  private tension = 0;
  private resonance: { w: number; b: number } = { w: 0, b: 0 };
  private lastCaptureSq: Square | null = null;
  private lastCapturePly = -100;
  private plyCount = 0;
  private kingCheckedCount: { w: number; b: number } = { w: 0, b: 0 };
  private lastCastledPly: { w: number; b: number } = { w: -100, b: -100 };
  private castledSide: { w: 'k' | 'q' | null; b: 'k' | 'q' | null } = { w: null, b: null };
  private lastMoveFrom: Square | null = null;
  private lastMoveTo: Square | null = null;
  private lastMoverPiece: PieceType | null = null;
  private undoStack: Snapshot[] = [];

  constructor() {
    this.chess = new Chess();
    this.reset();
  }

  public reset(): void {
    this.chess.reset();
    this.pieceIds = {};
    this.pieceOriginFile = {};
    this.movedPieceIds.clear();
    this.avengedPieceIds.clear();
    this.promotedPieceIds.clear();
    this.killerVictims = {};
    this.capturedByWhite = [];
    this.capturedByBlack = [];
    this.sanHistory = [];
    this.tension = 0;
    this.resonance = { w: 0, b: 0 };
    this.lastCaptureSq = null;
    this.lastCapturePly = -100;
    this.plyCount = 0;
    this.kingCheckedCount = { w: 0, b: 0 };
    this.lastCastledPly = { w: -100, b: -100 };
    this.castledSide = { w: null, b: null };
    this.lastMoveFrom = null;
    this.lastMoveTo = null;
    this.lastMoverPiece = null;
    this.undoStack = [];

    let nextId = 1;
    const board = this.chess.board();
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const cell = board[r][f];
        if (cell) {
          const id = nextId++;
          this.pieceIds[cell.square] = id;
          this.pieceOriginFile[id] = cell.square[0] as FileChar;
        }
      }
    }
  }

  public getFen(): string {
    return this.chess.fen();
  }

  public getTurn(): ColorSide {
    return this.chess.turn();
  }

  public getTension(): number {
    return this.tension;
  }

  public getResonance(color?: ColorSide): number {
    if (color) return this.resonance[color];
    return Math.max(this.resonance.w, this.resonance.b);
  }

  public getSanHistory(): string[] {
    return [...this.sanHistory];
  }

  public computePieceTier(id: number, type: PieceType, color: ColorSide, square: Square): SpriteTier {
    const kills = this.killerVictims[id]?.length ?? 0;
    const desperate = this.isDesperate(color);
    const res = this.resonance[color];
    const rankNum = Number(square[1]);

    if (type === 'p') {
      const highRank = color === 'w' ? rankNum >= 5 : rankNum <= 4;
      if (highRank || kills >= 1 || this.avengedPieceIds.has(id)) {
        return 'awakened';
      }
      return 'base';
    }
    if (type === 'q') {
      const nonKingMat = this.getMaterialScore(color);
      if (this.promotedPieceIds.has(id) || (nonKingMat <= 9 && desperate)) {
        return 'ascended';
      }
      if (kills >= 1 || desperate || res >= 80) {
        return 'awakened';
      }
      return 'base';
    }
    if (type === 'k') {
      const nonKingMat = this.getMaterialScore(color);
      if (res >= 95 && desperate) {
        return 'ascended';
      }
      if (desperate || this.kingCheckedCount[color] >= 2 || nonKingMat <= 12) {
        return 'awakened';
      }
      return 'base';
    }
    // Knight, Bishop, Rook
    if (kills >= 1 || desperate || res >= 75) {
      return 'awakened';
    }
    return 'base';
  }

  public getVisualPieces(): PieceVisualRef[] {
    const out: PieceVisualRef[] = [];
    const board = this.chess.board();
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const cell = board[r][f];
        if (cell) {
          const id = this.pieceIds[cell.square] ?? -1;
          const type = cell.type as PieceType;
          const color = cell.color as ColorSide;
          out.push({
            id,
            type,
            color,
            square: cell.square,
            originFile: this.pieceOriginFile[id] ?? (cell.square[0] as FileChar),
            tier: this.computePieceTier(id, type, color, cell.square),
            hasComradeScarf: this.avengedPieceIds.has(id),
            killCount: this.killerVictims[id]?.length ?? 0,
          });
        }
      }
    }
    return out;
  }

  public getPieceAt(sq: Square): PieceVisualRef | null {
    const p = this.chess.get(sq);
    if (!p) return null;
    const id = this.pieceIds[sq] ?? -1;
    const type = p.type as PieceType;
    const color = p.color as ColorSide;
    return {
      id,
      type,
      color,
      square: sq,
      originFile: this.pieceOriginFile[id] ?? (sq[0] as FileChar),
      tier: this.computePieceTier(id, type, color, sq),
      hasComradeScarf: this.avengedPieceIds.has(id),
      killCount: this.killerVictims[id]?.length ?? 0,
    };
  }

  public getLegalMovesFrom(sq: Square): Move[] {
    return this.chess.moves({ square: sq, verbose: true });
  }

  public getMaterialScore(color: ColorSide): number {
    let score = 0;
    const board = this.chess.board();
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const c = board[r][f];
        if (c && c.color === color && c.type !== 'k') {
          score += PIECE_VALUES[c.type as PieceType] ?? 0;
        }
      }
    }
    return score;
  }

  public getMaterialDiff(): number {
    return this.getMaterialScore('w') - this.getMaterialScore('b');
  }

  public isDesperate(color: ColorSide): boolean {
    const mine = this.getMaterialScore(color);
    const theirs = this.getMaterialScore(color === 'w' ? 'b' : 'w');
    return theirs - mine >= 5;
  }

  public findKingSquare(color: ColorSide): Square | null {
    const board = this.chess.board();
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const c = board[r][f];
        if (c && c.color === color && c.type === 'k') {
          return c.square;
        }
      }
    }
    return null;
  }

  public canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  public saveSnapshot(): void {
    const kvCopy: Record<number, PieceType[]> = {};
    for (const [k, v] of Object.entries(this.killerVictims)) {
      kvCopy[Number(k)] = [...v];
    }
    this.undoStack.push({
      fen: this.chess.fen(),
      pieceIds: { ...this.pieceIds },
      pieceOriginFile: { ...this.pieceOriginFile },
      movedPieceIds: [...this.movedPieceIds],
      avengedPieceIds: [...this.avengedPieceIds],
      promotedPieceIds: [...this.promotedPieceIds],
      killerVictims: kvCopy,
      capturedByWhite: [...this.capturedByWhite],
      capturedByBlack: [...this.capturedByBlack],
      sanHistory: [...this.sanHistory],
      tension: this.tension,
      resonance: { ...this.resonance },
      lastCaptureSq: this.lastCaptureSq,
      lastCapturePly: this.lastCapturePly,
      plyCount: this.plyCount,
      kingCheckedCount: { ...this.kingCheckedCount },
      lastCastledPly: { ...this.lastCastledPly },
      castledSide: { ...this.castledSide },
      lastMoveFrom: this.lastMoveFrom,
      lastMoveTo: this.lastMoveTo,
      lastMoverPiece: this.lastMoverPiece,
    });
    if (this.undoStack.length > 24) this.undoStack.shift();
  }

  public undo(): boolean {
    const snap = this.undoStack.pop();
    if (!snap) return false;
    this.chess.load(snap.fen);
    this.pieceIds = { ...snap.pieceIds };
    this.pieceOriginFile = { ...snap.pieceOriginFile };
    this.movedPieceIds = new Set(snap.movedPieceIds);
    this.avengedPieceIds = new Set(snap.avengedPieceIds);
    this.promotedPieceIds = new Set(snap.promotedPieceIds);
    this.killerVictims = snap.killerVictims;
    this.capturedByWhite = snap.capturedByWhite;
    this.capturedByBlack = snap.capturedByBlack;
    this.sanHistory = snap.sanHistory;
    this.tension = snap.tension;
    this.resonance = { ...snap.resonance };
    this.lastCaptureSq = snap.lastCaptureSq;
    this.lastCapturePly = snap.lastCapturePly;
    this.plyCount = snap.plyCount;
    this.kingCheckedCount = { ...snap.kingCheckedCount };
    this.lastCastledPly = { ...snap.lastCastledPly };
    this.castledSide = { ...snap.castledSide };
    this.lastMoveFrom = snap.lastMoveFrom;
    this.lastMoveTo = snap.lastMoveTo;
    this.lastMoverPiece = snap.lastMoverPiece;
    return true;
  }

  public applyMove(from: Square, to: Square, promotion?: PieceType): MoveContext | null {
    const moverColor = this.chess.turn() as ColorSide;
    const defenderColor: ColorSide = moverColor === 'w' ? 'b' : 'w';
    const wasInCheck = this.chess.inCheck();
    const wasFirstMove = this.plyCount <= 1;
    const prevCaptureSq = this.lastCaptureSq;
    const prevCapturePly = this.lastCapturePly;
    const prevFrom = this.lastMoveFrom;
    const prevTo = this.lastMoveTo;

    const moverId = this.pieceIds[from] ?? -1;
    const isFirstDeployment = moverId >= 0 && !this.movedPieceIds.has(moverId);
    const directTarget = this.chess.get(to);
    const preDefenderId = this.pieceIds[to] ?? -1;
    const preDefenderTier: SpriteTier =
      directTarget && preDefenderId >= 0
        ? this.computePieceTier(preDefenderId, directTarget.type as PieceType, defenderColor, to)
        : 'base';

    const defenderKingBeforeSq = this.findKingSquare(defenderColor);

    let executed: Move;
    try {
      executed = this.chess.move({ from, to, promotion });
    } catch {
      return null;
    }

    if (moverId >= 0) {
      this.movedPieceIds.add(moverId);
    }

    const isEnPassant = executed.isEnPassant();
    let enPassantCapturedSq: Square | null = null;
    let capturedId = -1;
    let capturedType: PieceType | null = null;
    let defenderTier: SpriteTier = preDefenderTier;

    if (isEnPassant) {
      enPassantCapturedSq = `${to[0]}${from[1]}` as Square;
      capturedId = this.pieceIds[enPassantCapturedSq] ?? -1;
      capturedType = 'p';
      if (capturedId >= 0) {
        defenderTier = this.computePieceTier(capturedId, 'p', defenderColor, enPassantCapturedSq);
      }
      delete this.pieceIds[enPassantCapturedSq];
    } else if (executed.isCapture()) {
      capturedId = this.pieceIds[to] ?? -1;
      capturedType = (executed.captured as PieceType | undefined) ?? (directTarget?.type as PieceType | undefined) ?? null;
    }

    const isKingProtectingPawnDeath =
      capturedType === 'p' &&
      defenderKingBeforeSq !== null &&
      this.chebyshevDist(to, defenderKingBeforeSq) <= 1;

    // Update persistent piece IDs
    delete this.pieceIds[from];
    this.pieceIds[to] = moverId;

    const isCastlingKingside = executed.isKingsideCastle();
    const isCastlingQueenside = executed.isQueensideCastle();
    if (isCastlingKingside) {
      const rank = from[1];
      const rf = `h${rank}` as Square;
      const rt = `f${rank}` as Square;
      this.pieceIds[rt] = this.pieceIds[rf];
      delete this.pieceIds[rf];
      if (this.pieceIds[rt] >= 0) this.movedPieceIds.add(this.pieceIds[rt]);
    } else if (isCastlingQueenside) {
      const rank = from[1];
      const rf = `a${rank}` as Square;
      const rt = `d${rank}` as Square;
      this.pieceIds[rt] = this.pieceIds[rf];
      delete this.pieceIds[rf];
      if (this.pieceIds[rt] >= 0) this.movedPieceIds.add(this.pieceIds[rt]);
    }

    this.plyCount += 1;
    this.sanHistory.push(executed.san);

    if (isCastlingKingside || isCastlingQueenside) {
      this.lastCastledPly[moverColor] = this.plyCount;
      this.castledSide[moverColor] = isCastlingKingside ? 'k' : 'q';
    }

    if (executed.isPromotion() && moverId >= 0) {
      this.promotedPieceIds.add(moverId);
    }

    const isCapture = executed.isCapture();
    let avengedAllyType: PieceType | null = null;
    let avengedAllySquare: Square | null = null;
    if (isCapture && capturedType) {
      if (moverColor === 'w') this.capturedByWhite.push(capturedType);
      else this.capturedByBlack.push(capturedType);

      if (capturedId >= 0 && this.killerVictims[capturedId]?.length) {
        const list = this.killerVictims[capturedId];
        avengedAllyType = list[list.length - 1];
        avengedAllySquare = to;
        delete this.killerVictims[capturedId];
      }
      if (!this.killerVictims[moverId]) this.killerVictims[moverId] = [];
      this.killerVictims[moverId].push(capturedType);

      this.lastCaptureSq = to;
      this.lastCapturePly = this.plyCount;
    }

    const isRevengeCapture =
      isCapture && prevCaptureSq === to && this.plyCount - prevCapturePly <= 2;

    if ((avengedAllyType !== null || isRevengeCapture) && moverId >= 0) {
      this.avengedPieceIds.add(moverId);
      if (!avengedAllyType && isRevengeCapture) {
        const fallenEnemySide = moverColor === 'w' ? this.capturedByBlack : this.capturedByWhite;
        if (fallenEnemySide.length > 0) {
          avengedAllyType = fallenEnemySide[fallenEnemySide.length - 1];
          avengedAllySquare = to;
        }
      }
    }

    const fallenAlliesList =
      moverColor === 'w' ? [...this.capturedByBlack] : [...this.capturedByWhite];
    const fallenAlliesCount = fallenAlliesList.length;
    const ptype = executed.piece as PieceType;

    // Tactical pattern detections
    const isUnderdogCapture =
      isCapture && capturedType !== null && PIECE_VALUES[ptype] < PIECE_VALUES[capturedType];
    const isSovereignDuel =
      isCapture && capturedType === ptype && (ptype === 'q' || ptype === 'r');

    const defendedByAlly = this.chess.isAttacked(to, moverColor);
    const attackedByEnemy = this.chess.isAttacked(to, defenderColor);
    const isProtectedMove = defendedByAlly && attackedByEnemy && !isCapture;
    const isRookSacrifice = ptype === 'r' && attackedByEnemy && !defendedByAlly;
    const isQueenBait = ptype === 'q' && attackedByEnemy && !defendedByAlly;
    const isBishopPin = ptype === 'b' ? this.detectBishopPin(to, moverColor) : false;

    const forkedSquares = this.detectForkTargets(to, ptype, moverColor);
    const isFork = forkedSquares.length >= 2;

    const givesCheck = this.chess.inCheck();
    if (givesCheck) {
      this.kingCheckedCount[defenderColor] += 1;
    }
    const isCheckmate = this.chess.isCheckmate();
    let isDraw = false;
    let drawReason = '';
    if (this.chess.isStalemate()) {
      isDraw = true;
      drawReason = 'stalemate';
    } else if (this.chess.isThreefoldRepetition()) {
      isDraw = true;
      drawReason = 'repetition';
    } else if (this.chess.isInsufficientMaterial()) {
      isDraw = true;
      drawReason = 'insufficient';
    } else if (this.chess.isDraw()) {
      isDraw = true;
      drawReason = '50move';
    }

    const checkingKingSq = givesCheck ? this.findKingSquare(defenderColor) : null;
    const checkmateVectorSquares = isCheckmate && checkingKingSq
      ? this.collectCheckmateVectorSquares(moverColor, checkingKingSq)
      : [];

    const moverDesperate = this.isDesperate(moverColor);
    const defenderDesperate = this.isDesperate(defenderColor);

    const travelDistance = this.chebyshevDist(from, to);
    const pawnStepCount: 1 | 2 = ptype === 'p' && Math.abs(Number(to[1]) - Number(from[1])) === 2 ? 2 : 1;
    const pawnOriginFile: FileChar | null =
      ptype === 'p' ? (this.pieceOriginFile[moverId] ?? (from[0] as FileChar)) : null;

    // Reactive Counter-Deployment Banter on ply 2 (Black's first reply to White's 1. e4 or 1. d4)
    let counterBanterId: CounterBanterId = '';
    if (this.plyCount === 2 && prevFrom && prevTo) {
      if (prevTo === 'e4' && to === 'e5' && ptype === 'p') counterBanterId = 'classical_e';
      else if (prevTo === 'd4' && to === 'd5' && ptype === 'p') counterBanterId = 'stalwart_d';
      else if (prevTo === 'e4' && to === 'c5' && ptype === 'p') counterBanterId = 'sicilian_c';
    }

    // Legacy tension + Sovereign Resonance accrual
    let tDelta = 2;
    if (CENTRAL_SQUARES.has(to)) tDelta += 5;
    if (isCapture) tDelta += 10;
    if (isUnderdogCapture) tDelta += 15;
    if (givesCheck) tDelta += 15;
    if (executed.isPromotion()) tDelta += 20;
    if (isCheckmate) tDelta = 100;
    this.tension = Math.min(100, this.tension + tDelta);

    let rDelta = 10;
    const toRank = Number(to[1]);
    if (ptype === 'p' && ((moverColor === 'w' && toRank >= 5) || (moverColor === 'b' && toRank <= 4))) {
      rDelta += 6;
    }
    if (isCapture) rDelta += 18;
    if (isUnderdogCapture) rDelta += 22;
    if (avengedAllyType !== null || isRevengeCapture) rDelta += 28;
    if (isRookSacrifice || isQueenBait) rDelta += 24;
    if (wasInCheck) rDelta += 18;
    if (isFork || isBishopPin) rDelta += 18;
    if (givesCheck) rDelta += 18;
    if (isCastlingKingside || isCastlingQueenside) rDelta += 16;
    if (executed.isPromotion()) rDelta += 25;
    if (isCheckmate) rDelta = 100;

    const prevRes = this.resonance[moverColor];
    this.resonance[moverColor] = Math.min(100, prevRes + rDelta);

    const activePieceAfterType = (executed.promotion as PieceType | undefined) ?? ptype;
    const moverTierAfter = this.computePieceTier(moverId, activePieceAfterType, moverColor, to);

    // Detect Limit-Break Ultimate Arts & Duo Resonance Combos
    let ultimateArtId: UltimateArtId = '';
    let duoPartnerId = -1;
    let duoPartnerSq: Square | null = null;

    const resonanceFull = this.resonance[moverColor] >= 100;
    const heroicTrigger =
      isCheckmate ||
      (ptype === 'p' && (capturedType === 'q' || capturedType === 'r')) ||
      (isCapture && avengedAllyType !== null);

    if (isCapture || isCheckmate) {
      const bastionPartner = this.findBastionCounterPartner(to, ptype, moverColor);
      const batteryPartner = this.findBatteryPartner(from, to, ptype, moverColor);

      if (isCapture && bastionPartner && (resonanceFull || this.resonance[moverColor] >= 65)) {
        ultimateArtId = 'combo_bastion_counter';
        duoPartnerId = bastionPartner.id;
        duoPartnerSq = bastionPartner.square;
      } else if (isCapture && batteryPartner && this.resonance[moverColor] >= 80) {
        ultimateArtId = 'combo_twin_vector';
        duoPartnerId = batteryPartner.id;
        duoPartnerSq = batteryPartner.square;
      } else if (resonanceFull || heroicTrigger || (ptype === 'n' && isFork) || (ptype === 'b' && travelDistance >= 5 && isCapture) || (ptype === 'r' && travelDistance >= 5 && isCapture)) {
        switch (ptype) {
          case 'p':
            if (isCheckmate || capturedType === 'q' || capturedType === 'r' || avengedAllyType !== null || resonanceFull) {
              ultimateArtId = 'pawn_willbreaker';
            }
            break;
          case 'n':
            if (isCheckmate || isFork || resonanceFull) {
              ultimateArtId = 'knight_phantom_eclipse';
            }
            break;
          case 'b':
            if (isCheckmate || (isCapture && travelDistance >= 5) || isBishopPin || resonanceFull) {
              ultimateArtId = 'bishop_astral_cannon';
            }
            break;
          case 'r':
            if (isCheckmate || (isCapture && travelDistance >= 5) || resonanceFull) {
              ultimateArtId = 'rook_molten_impact';
            }
            break;
          case 'q':
            if (isCheckmate || isSovereignDuel || isFork || resonanceFull) {
              ultimateArtId = 'queen_void_cataclysm';
            }
            break;
          case 'k':
            if (isCheckmate || (isCapture && (moverTierAfter !== 'base' || this.resonance[moverColor] >= 80))) {
              ultimateArtId = 'king_emperors_judgement';
            }
            break;
        }
      }
    }

    if (ultimateArtId && !isCheckmate) {
      this.resonance[moverColor] = 0;
    }

    const gambitId = detectGambitFromSan(this.sanHistory);
    const moveQuality = this.evaluateMoveQuality({
      ptype,
      capturedType,
      isUnderdogCapture,
      isFork,
      isRookSacrifice,
      isQueenBait,
      givesCheck,
      isCheckmate,
      isPromotion: executed.isPromotion(),
      attackedByEnemy,
      defendedByAlly,
    });

    const moverKillCount = this.killerVictims[moverId]?.length ?? 0;
    const allyQueenFallen =
      moverColor === 'w' ? this.capturedByBlack.includes('q') : this.capturedByWhite.includes('q');
    const enemyQueenFallen =
      moverColor === 'w' ? this.capturedByWhite.includes('q') : this.capturedByBlack.includes('q');
    const rivalryKey = capturedType ? `${ptype}_vs_${capturedType}` : '';

    this.lastMoveFrom = from;
    this.lastMoveTo = to;
    this.lastMoverPiece = ptype;

    return {
      move: executed,
      san: executed.san,
      moverId,
      capturedId,
      capturedType,
      fromSq: from,
      toSq: to,
      enPassantCapturedSq,
      isCastlingKingside,
      isCastlingQueenside,
      isEnPassant,
      isPromotion: executed.isPromotion(),
      isCapture,
      isUnderdogCapture,
      isSovereignDuel,
      isRevengeCapture,
      avengedAllyType,
      avengedAllySquare,
      fallenAlliesCount,
      fallenAlliesList,
      isFork,
      forkedSquares,
      isBishopPin,
      isRookSacrifice,
      isQueenBait,
      isEvadingCheck: wasInCheck,
      isOpeningFirstMove: wasFirstMove,
      isFirstDeployment,
      pawnStepCount,
      pawnOriginFile,
      counterBanterId,
      travelDistance,
      isProtectedMove,
      givesCheck,
      isCheckmate,
      isDraw,
      drawReason,
      checkingKingSq,
      checkmateVectorSquares,
      moverDesperate,
      defenderDesperate,
      tensionDelta: tDelta,
      newTension: this.tension,
      resonanceW: this.resonance.w,
      resonanceB: this.resonance.b,
      resonanceDelta: rDelta,
      ultimateArtId,
      duoPartnerId,
      duoPartnerSq,
      moverTierAfter,
      defenderTier,
      isKingProtectingPawnDeath,
      gambitId,
      moveQuality,
      materialDiff: this.getMaterialDiff(),
      variantIndex: (this.plyCount % 2) as 0 | 1,
      moverKillCount,
      allyQueenFallen,
      enemyQueenFallen,
      kingCheckedCount: this.kingCheckedCount[moverColor],
      rivalryKey,
    };
  }

  private chebyshevDist(a: Square, b: Square): number {
    const ax = FILES.indexOf(a[0] as FileChar);
    const ay = Number(a[1]) - 1;
    const bx = FILES.indexOf(b[0] as FileChar);
    const by = Number(b[1]) - 1;
    return Math.max(Math.abs(bx - ax), Math.abs(by - ay));
  }

  private findBatteryPartner(
    from: Square,
    to: Square,
    ptype: PieceType,
    moverColor: ColorSide,
  ): { id: number; square: Square } | null {
    if (ptype !== 'q' && ptype !== 'b' && ptype !== 'r') return null;
    const fx = FILES.indexOf(from[0] as FileChar);
    const fy = Number(from[1]) - 1;
    const tx = FILES.indexOf(to[0] as FileChar);
    const ty = Number(to[1]) - 1;
    const dx = Math.sign(tx - fx);
    const dy = Math.sign(ty - fy);
    if (dx === 0 && dy === 0) return null;
    const isDiag = Math.abs(dx) === 1 && Math.abs(dy) === 1;

    // Look directly behind `to` along the inverse ray
    let cx = tx - dx;
    let cy = ty - dy;
    while (cx >= 0 && cx < 8 && cy >= 0 && cy < 8) {
      const sq = `${FILES[cx]}${cy + 1}` as Square;
      if (sq !== to) {
        const piece = this.chess.get(sq);
        if (piece) {
          if (piece.color !== moverColor) return null;
          const matchesDiag = isDiag && (piece.type === 'q' || piece.type === 'b');
          const matchesOrtho = !isDiag && (piece.type === 'q' || piece.type === 'r');
          if (matchesDiag || matchesOrtho) {
            return { id: this.pieceIds[sq] ?? -1, square: sq };
          }
          return null;
        }
      }
      cx -= dx;
      cy -= dy;
    }
    return null;
  }

  private findBastionCounterPartner(
    to: Square,
    ptype: PieceType,
    moverColor: ColorSide,
  ): { id: number; square: Square } | null {
    if (this.plyCount - this.lastCastledPly[moverColor] > 4) return null;
    if (ptype !== 'k' && ptype !== 'r') return null;
    const side = this.castledSide[moverColor];
    if (!side) return null;
    const rank = moverColor === 'w' ? '1' : '8';
    const kingHome = `${side === 'k' ? 'g' : 'c'}${rank}` as Square;
    if (this.chebyshevDist(to, kingHome) > 2) return null;

    const partnerType: PieceType = ptype === 'k' ? 'r' : 'k';
    const board = this.chess.board();
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const c = board[r][f];
        if (c && c.color === moverColor && c.type === partnerType && this.chebyshevDist(c.square, to) <= 2) {
          return { id: this.pieceIds[c.square] ?? -1, square: c.square };
        }
      }
    }
    return null;
  }

  private collectCheckmateVectorSquares(attackerColor: ColorSide, kingSq: Square): Square[] {
    const kx = FILES.indexOf(kingSq[0] as FileChar);
    const ky = Number(kingSq[1]) - 1;
    const targetZone = new Set<Square>([kingSq]);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const nx = kx + dx;
        const ny = ky + dy;
        if (nx >= 0 && nx < 8 && ny >= 0 && ny < 8) {
          targetZone.add(`${FILES[nx]}${ny + 1}` as Square);
        }
      }
    }

    const attackers: Square[] = [];
    const board = this.chess.board();
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const c = board[r][f];
        if (!c || c.color !== attackerColor) continue;
        const attacked = this.squaresAttackedFrom(c.square, c.type as PieceType, attackerColor);
        if (attacked.some((sq) => targetZone.has(sq))) {
          attackers.push(c.square);
        }
      }
    }
    return attackers;
  }

  private evaluateMoveQuality(params: {
    ptype: PieceType;
    capturedType: PieceType | null;
    isUnderdogCapture: boolean;
    isFork: boolean;
    isRookSacrifice: boolean;
    isQueenBait: boolean;
    givesCheck: boolean;
    isCheckmate: boolean;
    isPromotion: boolean;
    attackedByEnemy: boolean;
    defendedByAlly: boolean;
  }): MoveQuality {
    if (params.isCheckmate) return 'brilliant';
    const pVal = PIECE_VALUES[params.ptype];
    const cVal = params.capturedType ? PIECE_VALUES[params.capturedType] : 0;

    if (params.isPromotion || params.isUnderdogCapture) return 'brilliant';
    if (params.isFork && (!params.attackedByEnemy || params.defendedByAlly || cVal >= 3)) return 'brilliant';
    if ((params.isRookSacrifice || params.isQueenBait) && params.givesCheck) return 'brilliant';

    if (pVal >= 3 && params.attackedByEnemy && !params.defendedByAlly && pVal - cVal >= 2) return 'blunder';
    if (pVal >= 5 && params.attackedByEnemy && cVal < 3) return 'blunder';

    if (cVal >= 3 && (!params.attackedByEnemy || params.defendedByAlly || cVal >= pVal)) return 'excellent';
    if (params.givesCheck && (!params.attackedByEnemy || params.defendedByAlly)) return 'excellent';

    return '';
  }

  private detectBishopPin(bishopSq: Square, moverColor: ColorSide): boolean {
    const enemy: ColorSide = moverColor === 'w' ? 'b' : 'w';
    const kingSq = this.findKingSquare(enemy);
    if (!kingSq) return false;
    const bx = FILES.indexOf(bishopSq[0] as FileChar);
    const by = Number(bishopSq[1]) - 1;
    const kx = FILES.indexOf(kingSq[0] as FileChar);
    const ky = Number(kingSq[1]) - 1;
    const dx = kx - bx;
    const dy = ky - by;
    if (Math.abs(dx) !== Math.abs(dy) || dx === 0) return false;
    const sx = dx > 0 ? 1 : -1;
    const sy = dy > 0 ? 1 : -1;
    let cx = bx + sx;
    let cy = by + sy;
    let enemyBetween = 0;
    let allyBetween = 0;
    while (cx !== kx || cy !== ky) {
      const sq = `${FILES[cx]}${cy + 1}` as Square;
      const p = this.chess.get(sq);
      if (p) {
        if (p.color === enemy) enemyBetween++;
        else allyBetween++;
      }
      cx += sx;
      cy += sy;
    }
    return enemyBetween === 1 && allyBetween === 0;
  }

  private detectForkTargets(sq: Square, ptype: PieceType, moverColor: ColorSide): Square[] {
    const enemy: ColorSide = moverColor === 'w' ? 'b' : 'w';
    const atkVal = PIECE_VALUES[ptype];
    const attacked = this.squaresAttackedFrom(sq, ptype, moverColor);
    const out: Square[] = [];
    for (const dst of attacked) {
      const t = this.chess.get(dst);
      if (t && t.color === enemy) {
        const tVal = PIECE_VALUES[t.type as PieceType];
        if (t.type === 'k' || tVal >= 3 || tVal > atkVal) {
          out.push(dst);
        }
      }
    }
    return out;
  }

  private squaresAttackedFrom(sq: Square, ptype: PieceType, color: ColorSide): Square[] {
    const x = FILES.indexOf(sq[0] as FileChar);
    const y = Number(sq[1]) - 1;
    const res: Square[] = [];
    const pushIfValid = (nx: number, ny: number) => {
      if (nx >= 0 && nx < 8 && ny >= 0 && ny < 8) {
        res.push(`${FILES[nx]}${ny + 1}` as Square);
      }
    };

    if (ptype === 'p') {
      const dir = color === 'w' ? 1 : -1;
      pushIfValid(x - 1, y + dir);
      pushIfValid(x + 1, y + dir);
      return res;
    }
    if (ptype === 'n') {
      const offs = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
      for (const [dx, dy] of offs) pushIfValid(x + dx, y + dy);
      return res;
    }
    if (ptype === 'k') {
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          if (dx !== 0 || dy !== 0) pushIfValid(x + dx, y + dy);
        }
      }
      return res;
    }

    const dirs: number[][] = [];
    if (ptype === 'b' || ptype === 'q') dirs.push([1, 1], [1, -1], [-1, 1], [-1, -1]);
    if (ptype === 'r' || ptype === 'q') dirs.push([1, 0], [-1, 0], [0, 1], [0, -1]);

    for (const [dx, dy] of dirs) {
      let cx = x + dx;
      let cy = y + dy;
      while (cx >= 0 && cx < 8 && cy >= 0 && cy < 8) {
        const dst = `${FILES[cx]}${cy + 1}` as Square;
        res.push(dst);
        if (this.chess.get(dst)) break;
        cx += dx;
        cy += dy;
      }
    }
    return res;
  }
}
