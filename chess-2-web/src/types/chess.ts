import type { Move, Square } from 'chess.js';

export type ColorSide = 'w' | 'b';
export type PieceType = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';
export type FileChar = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g' | 'h';
export type SpriteTier = 'base' | 'awakened' | 'ascended';
export type MoveQuality = '' | 'brilliant' | 'excellent' | 'blunder';
export type PieceSkin = 'dual_form' | 'manga_ink' | 'cursed_crystal' | 'classic';
export type QualityPreset = 'high' | 'balanced' | 'low';
export type Language = 'en' | 'jp';
export type Pacing = 'drama' | 'snappy';

export type UltimateArtId =
  | ''
  | 'pawn_willbreaker'
  | 'knight_phantom_eclipse'
  | 'bishop_astral_cannon'
  | 'rook_molten_impact'
  | 'queen_void_cataclysm'
  | 'king_emperors_judgement'
  | 'combo_twin_vector'
  | 'combo_bastion_counter';

export type CounterBanterId = '' | 'classical_e' | 'stalwart_d' | 'sicilian_c';

export interface SettingsState {
  language: Language;
  pacing: Pacing;
  intelligenceAge: number; // 5..99
  playerColor: ColorSide;
  pieceSkin: PieceSkin;
  qualityPreset: QualityPreset;
  musicEnabled: boolean;
  sfxEnabled: boolean;
  narratorEnabled: boolean;
  unlockedPlays: string[];
}

export interface PieceVisualRef {
  id: number;
  type: PieceType;
  color: ColorSide;
  square: Square;
  originFile: FileChar;
  tier: SpriteTier;
  hasComradeScarf: boolean;
  killCount: number;
}

export interface MoveContext {
  move: Move;
  san: string;
  moverId: number;
  capturedId: number;
  capturedType: PieceType | null;
  fromSq: Square;
  toSq: Square;
  enPassantCapturedSq: Square | null;
  isCastlingKingside: boolean;
  isCastlingQueenside: boolean;
  isEnPassant: boolean;
  isPromotion: boolean;
  isCapture: boolean;
  isUnderdogCapture: boolean;
  isSovereignDuel: boolean;
  isRevengeCapture: boolean;
  avengedAllyType: PieceType | null;
  avengedAllySquare: Square | null;
  fallenAlliesCount: number;
  fallenAlliesList: PieceType[];
  isFork: boolean;
  forkedSquares: Square[];
  isBishopPin: boolean;
  isRookSacrifice: boolean;
  isQueenBait: boolean;
  isEvadingCheck: boolean;
  isOpeningFirstMove: boolean;
  isFirstDeployment: boolean;
  pawnStepCount: 1 | 2;
  pawnOriginFile: FileChar | null;
  counterBanterId: CounterBanterId;
  travelDistance: number;
  isProtectedMove: boolean;
  givesCheck: boolean;
  isCheckmate: boolean;
  isDraw: boolean;
  drawReason: string;
  checkingKingSq: Square | null;
  checkmateVectorSquares: Square[];
  moverDesperate: boolean;
  defenderDesperate: boolean;
  tensionDelta: number;
  newTension: number;
  resonanceW: number;
  resonanceB: number;
  resonanceDelta: number;
  ultimateArtId: UltimateArtId;
  duoPartnerId: number;
  duoPartnerSq: Square | null;
  moverTierAfter: SpriteTier;
  defenderTier: SpriteTier;
  isKingProtectingPawnDeath: boolean;
  gambitId: string;
  moveQuality: MoveQuality;
  materialDiff: number; // positive = White ahead
  variantIndex: 0 | 1;
  moverKillCount: number;
  allyQueenFallen: boolean;
  enemyQueenFallen: boolean;
  kingCheckedCount: number;
  rivalryKey: string;
}

export interface GambitEntry {
  id: string;
  kanji: string;
  nameEn: string;
  nameJp: string;
  howEn: string;
  howJp: string;
  loreEn: string;
  loreJp: string;
}

export const PIECE_VALUES: Record<PieceType, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 100,
};

export const PIECE_NAMES_EN: Record<PieceType, string> = {
  p: 'Pawn',
  n: 'Knight',
  b: 'Bishop',
  r: 'Rook',
  q: 'Queen',
  k: 'King',
};

export const PIECE_NAMES_JP: Record<PieceType, string> = {
  p: 'ポーン',
  n: 'ナイト',
  b: 'ビショップ',
  r: 'ルーク',
  q: 'クイーン',
  k: 'キング',
};

export const ARCHETYPE_TITLES_EN: Record<PieceType, string> = {
  p: 'Frontline Vanguard',
  n: 'Shadow Shinobi',
  b: 'Arcane Cantor',
  r: 'Iron Bastion',
  q: 'Calamity Monarch',
  k: 'Burdened Sovereign',
};

export const ARCHETYPE_TITLES_JP: Record<PieceType, string> = {
  p: '不屈の前衛戦士',
  n: '影の忍・ナイト',
  b: '秘術の詠唱者',
  r: '鉄壁の巨兵',
  q: '災厄の女帝',
  k: '宿命の王',
};
