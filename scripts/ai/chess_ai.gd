class_name ChessAI
extends RefCounted

const INF := 1000000

const PIECE_CENTIPAWNS := {
	ChessTypes.PieceType.NONE: 0,
	ChessTypes.PieceType.PAWN: 100,
	ChessTypes.PieceType.KNIGHT: 320,
	ChessTypes.PieceType.BISHOP: 330,
	ChessTypes.PieceType.ROOK: 500,
	ChessTypes.PieceType.QUEEN: 900,
	ChessTypes.PieceType.KING: 20000,
}

# Piece-square bonuses from White's perspective (rank 0 = white back rank, rank 7 = black back rank)
const PAWN_PST := [
	[0, 0, 0, 0, 0, 0, 0, 0],
	[5, 10, 10, -20, -20, 10, 10, 5],
	[5, -5, -10, 0, 0, -10, -5, 5],
	[0, 0, 0, 20, 20, 0, 0, 0],
	[5, 5, 10, 25, 25, 10, 5, 5],
	[10, 10, 20, 30, 30, 20, 10, 10],
	[50, 50, 50, 50, 50, 50, 50, 50],
	[0, 0, 0, 0, 0, 0, 0, 0],
]

const KNIGHT_PST := [
	[-50, -40, -30, -30, -30, -30, -40, -50],
	[-40, -20, 0, 5, 5, 0, -20, -40],
	[-30, 5, 10, 15, 15, 10, 5, -30],
	[-30, 0, 15, 20, 20, 15, 0, -30],
	[-30, 5, 15, 20, 20, 15, 5, -30],
	[-30, 0, 10, 15, 15, 10, 0, -30],
	[-40, -20, 0, 0, 0, 0, -20, -40],
	[-50, -40, -30, -30, -30, -30, -40, -50],
]

const BISHOP_PST := [
	[-20, -10, -10, -10, -10, -10, -10, -20],
	[-10, 5, 0, 0, 0, 0, 5, -10],
	[-10, 10, 10, 10, 10, 10, 10, -10],
	[-10, 0, 10, 10, 10, 10, 0, -10],
	[-10, 5, 5, 10, 10, 5, 5, -10],
	[-10, 0, 5, 10, 10, 5, 0, -10],
	[-10, 0, 0, 0, 0, 0, 0, -10],
	[-20, -10, -10, -10, -10, -10, -10, -20],
]

const ROOK_PST := [
	[0, 0, 0, 5, 5, 0, 0, 0],
	[-5, 0, 0, 0, 0, 0, 0, -5],
	[-5, 0, 0, 0, 0, 0, 0, -5],
	[-5, 0, 0, 0, 0, 0, 0, -5],
	[-5, 0, 0, 0, 0, 0, 0, -5],
	[-5, 0, 0, 0, 0, 0, 0, -5],
	[5, 10, 10, 10, 10, 10, 10, 5],
	[0, 0, 0, 0, 0, 0, 0, 0],
]

const QUEEN_PST := [
	[-20, -10, -10, -5, -5, -10, -10, -20],
	[-10, 0, 5, 0, 0, 0, 0, -10],
	[-10, 5, 5, 5, 5, 5, 0, -10],
	[0, 0, 5, 5, 5, 5, 0, -5],
	[-5, 0, 5, 5, 5, 5, 0, -5],
	[-10, 0, 5, 5, 5, 5, 0, -10],
	[-10, 0, 0, 0, 0, 0, 0, -10],
	[-20, -10, -10, -5, -5, -10, -10, -20],
]

const KING_PST := [
	[20, 30, 10, 0, 0, 10, 30, 20],
	[20, 20, 0, 0, 0, 0, 20, 20],
	[-10, -20, -20, -20, -20, -20, -20, -10],
	[-20, -30, -30, -40, -40, -30, -30, -20],
	[-30, -40, -40, -50, -50, -40, -40, -30],
	[-30, -40, -40, -50, -50, -40, -40, -30],
	[-30, -40, -40, -50, -50, -40, -40, -30],
	[-30, -40, -40, -50, -50, -40, -40, -30],
]

static func choose_move(engine: ChessEngine, difficulty: int = 1) -> ChessTypes.ChessMove:
	var legal := engine.get_legal_moves(engine.side_to_move)
	if legal.is_empty():
		return null
	if legal.size() == 1:
		return legal[0]

	var depth := 2
	var jitter := 12
	match difficulty:
		0: # Casual
			depth = 1
			jitter = 75
		1: # Tactical
			depth = 2
			jitter = 18
		_: # Shonen Master
			depth = 3
			jitter = 4

	var ordered := _order_moves(legal)
	var best_score := -INF
	var best_move: ChessTypes.ChessMove = ordered[0]
	var alpha := -INF
	var beta := INF

	for mv in ordered:
		var child := engine.clone(false)
		child.apply_move_fast(mv)
		var score := -_negamax(child, depth - 1, -beta, -alpha)
		if jitter > 0:
			score += randi_range(-jitter, jitter)
		if score > best_score:
			best_score = score
			best_move = mv
		if score > alpha:
			alpha = score

	return best_move

static func evaluate_move_quality(engine_before: ChessEngine, played_move: ChessTypes.ChessMove, ctx: ChessTypes.TacticalContext) -> String:
	# Instant O(1)/O(N) tactical quality check (< 2ms — zero placement lag!)
	if ctx.is_checkmate:
		return "brilliant"
	var mover_col := played_move.piece_color
	var enemy_col := ChessTypes.opposite_color(mover_col)
	var piece_val: int = int(PIECE_CENTIPAWNS.get(played_move.piece_type, 100))
	var cap_val: int = int(PIECE_CENTIPAWNS.get(played_move.captured_type, 0))

	# Check resulting board quickly
	var after := engine_before.clone(false)
	after.apply_move_fast(played_move)
	var attacked_after := after.is_square_attacked(played_move.to_sq, enemy_col)
	var defended_after := after.is_square_attacked(played_move.to_sq, mover_col)

	# Brilliant (!!): fearless sacrifice with check/fork, Giant Slayer slay, or Promotion
	if played_move.is_promotion() or ctx.is_underdog_capture:
		return "brilliant"
	if ctx.is_fork and (not attacked_after or defended_after or cap_val >= 300):
		return "brilliant"
	if (ctx.is_rook_sacrifice or ctx.is_queen_bait) and ctx.gives_check:
		return "brilliant"

	# Blunder (??): moved a Knight/Bishop/Rook/Queen onto an undefended attacked square without winning equal material
	if piece_val >= 300 and attacked_after and not defended_after and (piece_val - cap_val) >= 250:
		return "blunder"
	# Also blunder if moving a higher piece into a lower-value attacker even if defended (e.g. Queen into Pawn)
	if piece_val >= 500 and attacked_after and cap_val < 300:
		return "blunder"

	# Excellent (!): clean profitable capture or strong check
	if cap_val >= 300 and (not attacked_after or defended_after or cap_val >= piece_val):
		return "excellent"
	if ctx.gives_check and (not attacked_after or defended_after):
		return "excellent"

	return ""

static func _negamax(engine: ChessEngine, depth: int, alpha: int, beta: int) -> int:
	var legal := engine.get_legal_moves(engine.side_to_move)
	if legal.is_empty():
		if engine.is_in_check(engine.side_to_move):
			return -90000 - depth * 100
		return 0
	if depth <= 0:
		return _evaluate(engine, engine.side_to_move)

	var ordered := _order_moves(legal)
	var limit := mini(ordered.size(), 12 if depth >= 2 else ordered.size())
	var best := -INF
	for i in range(limit):
		var mv: ChessTypes.ChessMove = ordered[i]
		var child := engine.clone(false)
		child.apply_move_fast(mv)
		var val := -_negamax(child, depth - 1, -beta, -alpha)
		if val > best:
			best = val
		if val > alpha:
			alpha = val
		if alpha >= beta:
			break
	return best

static func _order_moves(moves: Array[ChessTypes.ChessMove]) -> Array[ChessTypes.ChessMove]:
	var scored: Array = []
	for mv in moves:
		var s := 0
		if mv.is_capture():
			s += 10 * int(PIECE_CENTIPAWNS.get(mv.captured_type, 0)) - int(PIECE_CENTIPAWNS.get(mv.piece_type, 0))
		if mv.is_promotion():
			s += 800
		if mv.is_castling():
			s += 60
		scored.append([s, mv])
	scored.sort_custom(func(a, b): return a[0] > b[0])
	var out: Array[ChessTypes.ChessMove] = []
	for item in scored:
		out.append(item[1])
	return out

static func _evaluate(engine: ChessEngine, perspective: int) -> int:
	var total := 0
	for x in range(8):
		for y in range(8):
			var p: ChessTypes.PieceData = engine.board[x][y]
			if p == null:
				continue
			var base: int = PIECE_CENTIPAWNS.get(p.type, 0)
			var rank_idx := y if p.color == ChessTypes.ColorSide.WHITE else (7 - y)
			var pst_bonus := _get_pst(p.type, rank_idx, x)
			var val := base + pst_bonus
			if p.color == perspective:
				total += val
			else:
				total -= val
	return total

static func _get_pst(ptype: int, rank_idx: int, file_idx: int) -> int:
	match ptype:
		ChessTypes.PieceType.PAWN: return PAWN_PST[rank_idx][file_idx]
		ChessTypes.PieceType.KNIGHT: return KNIGHT_PST[rank_idx][file_idx]
		ChessTypes.PieceType.BISHOP: return BISHOP_PST[rank_idx][file_idx]
		ChessTypes.PieceType.ROOK: return ROOK_PST[rank_idx][file_idx]
		ChessTypes.PieceType.QUEEN: return QUEEN_PST[rank_idx][file_idx]
		ChessTypes.PieceType.KING: return KING_PST[rank_idx][file_idx]
		_: return 0
