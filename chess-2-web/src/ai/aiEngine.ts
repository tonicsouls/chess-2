import { Chess, type Move } from 'chess.js';

const INF = 1_000_000;

const PIECE_CP: Record<string, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20000,
};

const PAWN_PST = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [50, 50, 50, 50, 50, 50, 50, 50],
  [10, 10, 20, 30, 30, 20, 10, 10],
  [5, 5, 10, 25, 25, 10, 5, 5],
  [0, 0, 0, 20, 20, 0, 0, 0],
  [5, -5, -10, 0, 0, -10, -5, 5],
  [5, 10, 10, -20, -20, 10, 10, 5],
  [0, 0, 0, 0, 0, 0, 0, 0],
];

const KNIGHT_PST = [
  [-50, -40, -30, -30, -30, -30, -40, -50],
  [-40, -20, 0, 0, 0, 0, -20, -40],
  [-30, 0, 10, 15, 15, 10, 0, -30],
  [-30, 5, 15, 20, 20, 15, 5, -30],
  [-30, 0, 15, 20, 20, 15, 0, -30],
  [-30, 5, 10, 15, 15, 10, 5, -30],
  [-40, -20, 0, 5, 5, 0, -20, -40],
  [-50, -40, -30, -30, -30, -30, -40, -50],
];

const BISHOP_PST = [
  [-20, -10, -10, -10, -10, -10, -10, -20],
  [-10, 0, 0, 0, 0, 0, 0, -10],
  [-10, 0, 5, 10, 10, 5, 0, -10],
  [-10, 5, 5, 10, 10, 5, 5, -10],
  [-10, 0, 10, 10, 10, 10, 0, -10],
  [-10, 10, 10, 10, 10, 10, 10, -10],
  [-10, 5, 0, 0, 0, 0, 5, -10],
  [-20, -10, -10, -10, -10, -10, -10, -20],
];

const ROOK_PST = [
  [0, 0, 0, 0, 0, 0, 0, 0],
  [5, 10, 10, 10, 10, 10, 10, 5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [-5, 0, 0, 0, 0, 0, 0, -5],
  [0, 0, 0, 5, 5, 0, 0, 0],
];

const QUEEN_PST = [
  [-20, -10, -10, -5, -5, -10, -10, -20],
  [-10, 0, 0, 0, 0, 0, 0, -10],
  [-10, 0, 5, 5, 5, 5, 0, -10],
  [-5, 0, 5, 5, 5, 5, 0, -5],
  [0, 0, 5, 5, 5, 5, 0, -5],
  [-10, 5, 5, 5, 5, 5, 0, -10],
  [-10, 0, 5, 0, 0, 0, 0, -10],
  [-20, -10, -10, -5, -5, -10, -10, -20],
];

const KING_PST = [
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-30, -40, -40, -50, -50, -40, -40, -30],
  [-20, -30, -30, -40, -40, -30, -30, -20],
  [-10, -20, -20, -20, -20, -20, -20, -10],
  [20, 20, 0, 0, 0, 0, 20, 20],
  [20, 30, 10, 0, 0, 10, 30, 20],
];

function getPst(type: string, row: number, col: number): number {
  switch (type) {
    case 'p': return PAWN_PST[row][col];
    case 'n': return KNIGHT_PST[row][col];
    case 'b': return BISHOP_PST[row][col];
    case 'r': return ROOK_PST[row][col];
    case 'q': return QUEEN_PST[row][col];
    case 'k': return KING_PST[row][col];
    default: return 0;
  }
}

function evaluateBoard(chess: Chess, perspective: 'w' | 'b'): number {
  const board = chess.board();
  let total = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const cell = board[r][c];
      if (!cell) continue;
      const base = PIECE_CP[cell.type] ?? 0;
      const pstRow = cell.color === 'w' ? r : 7 - r;
      const val = base + getPst(cell.type, pstRow, c);
      total += cell.color === perspective ? val : -val;
    }
  }
  return total;
}

function orderMoves(moves: Move[]): Move[] {
  return [...moves].sort((a, b) => {
    const score = (m: Move): number => {
      let s = 0;
      if (m.captured) s += 10 * (PIECE_CP[m.captured] ?? 0) - (PIECE_CP[m.piece] ?? 0);
      if (m.promotion) s += 800;
      if (m.isKingsideCastle() || m.isQueensideCastle()) s += 60;
      return s;
    };
    return score(b) - score(a);
  });
}

function negamax(chess: Chess, depth: number, alpha: number, beta: number, deadlineMs: number): number {
  if (chess.isGameOver()) {
    if (chess.isCheckmate()) return -90000 - depth * 100;
    return 0;
  }
  if (depth <= 0 || performance.now() > deadlineMs) {
    return evaluateBoard(chess, chess.turn());
  }

  const ordered = orderMoves(chess.moves({ verbose: true }));
  const limit = depth >= 2 ? Math.min(ordered.length, 16) : ordered.length;
  let best = -INF;
  for (let i = 0; i < limit; i++) {
    const mv = ordered[i];
    chess.move(mv);
    const val = -negamax(chess, depth - 1, -beta, -alpha, deadlineMs);
    chess.undo();
    if (val > best) best = val;
    if (val > alpha) alpha = val;
    if (alpha >= beta) break;
  }
  return best;
}

export function chooseMoveForAge(fen: string, age: number): { from: string; to: string; promotion?: string } | null {
  const chess = new Chess(fen);
  const legal = chess.moves({ verbose: true });
  if (legal.length === 0) return null;
  if (legal.length === 1) return { from: legal[0].from, to: legal[0].to, promotion: legal[0].promotion };

  // Smoothly scale intelligence from 5 yo (heavy mistakes) -> 99 yo (engine apex)
  const norm = Math.max(0, Math.min(1, (age - 5) / 94));
  let depth = 1;
  let mistakeProb = 0.0;
  let jitterCp = 0;

  if (age <= 12) {
    depth = 1;
    mistakeProb = 0.70 - ((age - 5) / 7) * 0.25; // 70% -> 45%
    jitterCp = 160;
  } else if (age <= 25) {
    depth = 2;
    mistakeProb = 0.35 - ((age - 13) / 12) * 0.17; // 35% -> 18%
    jitterCp = 70;
  } else if (age <= 55) {
    depth = age >= 42 ? 3 : 2;
    mistakeProb = 0.15 - ((age - 26) / 29) * 0.10; // 15% -> 5%
    jitterCp = 26;
  } else if (age <= 85) {
    depth = 3;
    mistakeProb = 0.04 - ((age - 56) / 29) * 0.03; // 4% -> 1%
    jitterCp = 8;
  } else {
    depth = age >= 93 ? 4 : 3;
    mistakeProb = 0;
    jitterCp = 0;
  }

  // Child / beginner occasional human-like mistake
  if (Math.random() < mistakeProb) {
    const pickCount = Math.max(2, Math.round((1 - norm) * legal.length));
    const idx = Math.floor(Math.random() * Math.min(legal.length, pickCount));
    const m = legal[idx];
    return { from: m.from, to: m.to, promotion: m.promotion };
  }

  const ordered = orderMoves(legal);
  const deadline = performance.now() + (depth >= 4 ? 1150 : 650);
  const scored: Array<{ score: number; mv: Move }> = [];
  let alpha = -INF;
  const beta = INF;

  for (const mv of ordered) {
    chess.move(mv);
    let score = -negamax(chess, depth - 1, -beta, -alpha, deadline);
    chess.undo();
    if (jitterCp > 0) {
      score += Math.round((Math.random() * 2 - 1) * jitterCp);
    }
    scored.push({ score, mv });
    if (score > alpha) alpha = score;
  }

  scored.sort((a, b) => b.score - a.score);
  const best = scored[0].mv;
  return { from: best.from, to: best.to, promotion: best.promotion };
}
