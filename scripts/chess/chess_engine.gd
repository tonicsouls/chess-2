class_name ChessEngine
extends RefCounted

const CENTRAL_SQUARES := [
	Vector2i(3, 3), # d4
	Vector2i(4, 3), # e4
	Vector2i(3, 4), # d5
	Vector2i(4, 4), # e5
]

var board: Array = [] # Array of 8 arrays of 8 PieceData/null: board[x][y]
var side_to_move: int = ChessTypes.ColorSide.WHITE
var castling_wk: bool = true
var castling_wq: bool = true
var castling_bk: bool = true
var castling_bq: bool = true
var en_passant_sq: Vector2i = Vector2i(-1, -1)
var halfmove_clock: int = 0
var fullmove_number: int = 1
var ply_count: int = 0

var position_counts: Dictionary = {}
var move_history: Array[ChessTypes.ChessMove] = []
var san_history: Array[String] = []
var captured_by_white: Array[int] = []
var captured_by_black: Array[int] = []

var last_capture_sq: Vector2i = Vector2i(-1, -1)
var last_capture_ply: int = -100
var tension: int = 0
var next_piece_id: int = 1
var killer_victims: Dictionary = {} # killer_piece_id -> Array[int] (victim PieceTypes)

func _init() -> void:
	reset_board()

func reset_board() -> void:
	board.clear()
	for x in range(8):
		var col: Array = []
		col.resize(8)
		board.append(col)

	side_to_move = ChessTypes.ColorSide.WHITE
	castling_wk = true
	castling_wq = true
	castling_bk = true
	castling_bq = true
	en_passant_sq = Vector2i(-1, -1)
	halfmove_clock = 0
	fullmove_number = 1
	ply_count = 0
	position_counts.clear()
	move_history.clear()
	san_history.clear()
	captured_by_white.clear()
	captured_by_black.clear()
	last_capture_sq = Vector2i(-1, -1)
	last_capture_ply = -100
	tension = 0
	next_piece_id = 1
	killer_victims.clear()

	var back_rank := [
		ChessTypes.PieceType.ROOK,
		ChessTypes.PieceType.KNIGHT,
		ChessTypes.PieceType.BISHOP,
		ChessTypes.PieceType.QUEEN,
		ChessTypes.PieceType.KING,
		ChessTypes.PieceType.BISHOP,
		ChessTypes.PieceType.KNIGHT,
		ChessTypes.PieceType.ROOK,
	]

	for x in range(8):
		_place_new_piece(Vector2i(x, 0), back_rank[x], ChessTypes.ColorSide.WHITE)
		_place_new_piece(Vector2i(x, 1), ChessTypes.PieceType.PAWN, ChessTypes.ColorSide.WHITE)
		_place_new_piece(Vector2i(x, 6), ChessTypes.PieceType.PAWN, ChessTypes.ColorSide.BLACK)
		_place_new_piece(Vector2i(x, 7), back_rank[x], ChessTypes.ColorSide.BLACK)

	_record_position()

func _place_new_piece(sq: Vector2i, ptype: int, pcolor: int) -> void:
	var p := ChessTypes.PieceData.new(ptype, pcolor, next_piece_id, false)
	next_piece_id += 1
	board[sq.x][sq.y] = p

func clone(include_history: bool = true) -> ChessEngine:
	var copy := ChessEngine.new()
	copy.board.clear()
	for x in range(8):
		var col: Array = []
		col.resize(8)
		for y in range(8):
			var p: ChessTypes.PieceData = board[x][y]
			col[y] = p.duplicate_piece() if p != null else null
		copy.board.append(col)

	copy.side_to_move = side_to_move
	copy.castling_wk = castling_wk
	copy.castling_wq = castling_wq
	copy.castling_bk = castling_bk
	copy.castling_bq = castling_bq
	copy.en_passant_sq = en_passant_sq
	copy.halfmove_clock = halfmove_clock
	copy.fullmove_number = fullmove_number
	copy.ply_count = ply_count
	copy.last_capture_sq = last_capture_sq
	copy.last_capture_ply = last_capture_ply
	copy.tension = tension
	copy.next_piece_id = next_piece_id
	if include_history:
		copy.position_counts = position_counts.duplicate()
	return copy

func get_piece(sq: Vector2i) -> ChessTypes.PieceData:
	if not ChessTypes.is_valid_square(sq):
		return null
	return board[sq.x][sq.y]

func set_piece(sq: Vector2i, piece: ChessTypes.PieceData) -> void:
	if ChessTypes.is_valid_square(sq):
		board[sq.x][sq.y] = piece

func find_king(col: int) -> Vector2i:
	for x in range(8):
		for y in range(8):
			var p: ChessTypes.PieceData = board[x][y]
			if p != null and p.color == col and p.type == ChessTypes.PieceType.KING:
				return Vector2i(x, y)
	return Vector2i(-1, -1)

func is_in_check(col: int) -> bool:
	var king_sq := find_king(col)
	if king_sq.x < 0:
		return false
	return is_square_attacked(king_sq, ChessTypes.opposite_color(col))

func is_square_attacked(sq: Vector2i, by_color: int) -> bool:
	# Pawn attacks
	var pawn_dir := 1 if by_color == ChessTypes.ColorSide.WHITE else -1
	var pawn_y := sq.y - pawn_dir
	for dx in [-1, 1]:
		var psq := Vector2i(sq.x + dx, pawn_y)
		var p := get_piece(psq)
		if p != null and p.color == by_color and p.type == ChessTypes.PieceType.PAWN:
			return true

	# Knight attacks
	const KNIGHT_OFFSETS := [
		Vector2i(1, 2), Vector2i(2, 1), Vector2i(2, -1), Vector2i(1, -2),
		Vector2i(-1, -2), Vector2i(-2, -1), Vector2i(-2, 1), Vector2i(-1, 2),
	]
	for off in KNIGHT_OFFSETS:
		var p := get_piece(sq + off)
		if p != null and p.color == by_color and p.type == ChessTypes.PieceType.KNIGHT:
			return true

	# King attacks
	for dx in range(-1, 2):
		for dy in range(-1, 2):
			if dx == 0 and dy == 0:
				continue
			var p := get_piece(Vector2i(sq.x + dx, sq.y + dy))
			if p != null and p.color == by_color and p.type == ChessTypes.PieceType.KING:
				return true

	# Diagonal sliders (Bishop / Queen)
	const DIAG_DIRS: Array[Vector2i] = [Vector2i(1, 1), Vector2i(1, -1), Vector2i(-1, 1), Vector2i(-1, -1)]
	for d in DIAG_DIRS:
		var cur: Vector2i = sq + d
		while ChessTypes.is_valid_square(cur):
			var p := get_piece(cur)
			if p != null:
				if p.color == by_color and (p.type == ChessTypes.PieceType.BISHOP or p.type == ChessTypes.PieceType.QUEEN):
					return true
				break
			cur += d

	# Orthogonal sliders (Rook / Queen)
	const ORTHO_DIRS: Array[Vector2i] = [Vector2i(1, 0), Vector2i(-1, 0), Vector2i(0, 1), Vector2i(0, -1)]
	for d in ORTHO_DIRS:
		var cur: Vector2i = sq + d
		while ChessTypes.is_valid_square(cur):
			var p := get_piece(cur)
			if p != null:
				if p.color == by_color and (p.type == ChessTypes.PieceType.ROOK or p.type == ChessTypes.PieceType.QUEEN):
					return true
				break
			cur += d

	return false

func get_legal_moves(col: int = -1) -> Array[ChessTypes.ChessMove]:
	var target_color := side_to_move if col < 0 else col
	var pseudo := _generate_pseudo_legal_moves(target_color)
	var legal: Array[ChessTypes.ChessMove] = []
	for mv in pseudo:
		var test_engine := clone()
		test_engine.apply_move_fast(mv)
		if not test_engine.is_in_check(target_color):
			legal.append(mv)
	return legal

func get_legal_moves_from(from_sq: Vector2i) -> Array[ChessTypes.ChessMove]:
	var p := get_piece(from_sq)
	if p == null or p.color != side_to_move:
		return []
	# Generate pseudo-legal moves ONLY for this single piece (8x faster selection!)
	var pseudo: Array[ChessTypes.ChessMove] = []
	match p.type:
		ChessTypes.PieceType.PAWN:
			_gen_pawn_moves(from_sq, p, pseudo)
		ChessTypes.PieceType.KNIGHT:
			_gen_knight_moves(from_sq, p, pseudo)
		ChessTypes.PieceType.BISHOP:
			_gen_slider_moves(from_sq, p, [Vector2i(1, 1), Vector2i(1, -1), Vector2i(-1, 1), Vector2i(-1, -1)], pseudo)
		ChessTypes.PieceType.ROOK:
			_gen_slider_moves(from_sq, p, [Vector2i(1, 0), Vector2i(-1, 0), Vector2i(0, 1), Vector2i(0, -1)], pseudo)
		ChessTypes.PieceType.QUEEN:
			_gen_slider_moves(from_sq, p, [
				Vector2i(1, 1), Vector2i(1, -1), Vector2i(-1, 1), Vector2i(-1, -1),
				Vector2i(1, 0), Vector2i(-1, 0), Vector2i(0, 1), Vector2i(0, -1),
			], pseudo)
		ChessTypes.PieceType.KING:
			_gen_king_moves(from_sq, p, pseudo)
	var legal: Array[ChessTypes.ChessMove] = []
	for mv in pseudo:
		var test_engine := clone(false)
		test_engine.apply_move_fast(mv)
		if not test_engine.is_in_check(side_to_move):
			legal.append(mv)
	return legal

func _generate_pseudo_legal_moves(col: int) -> Array[ChessTypes.ChessMove]:
	var moves: Array[ChessTypes.ChessMove] = []
	for x in range(8):
		for y in range(8):
			var p: ChessTypes.PieceData = board[x][y]
			if p == null or p.color != col:
				continue
			var sq := Vector2i(x, y)
			match p.type:
				ChessTypes.PieceType.PAWN:
					_gen_pawn_moves(sq, p, moves)
				ChessTypes.PieceType.KNIGHT:
					_gen_knight_moves(sq, p, moves)
				ChessTypes.PieceType.BISHOP:
					_gen_slider_moves(sq, p, [Vector2i(1, 1), Vector2i(1, -1), Vector2i(-1, 1), Vector2i(-1, -1)], moves)
				ChessTypes.PieceType.ROOK:
					_gen_slider_moves(sq, p, [Vector2i(1, 0), Vector2i(-1, 0), Vector2i(0, 1), Vector2i(0, -1)], moves)
				ChessTypes.PieceType.QUEEN:
					_gen_slider_moves(sq, p, [
						Vector2i(1, 1), Vector2i(1, -1), Vector2i(-1, 1), Vector2i(-1, -1),
						Vector2i(1, 0), Vector2i(-1, 0), Vector2i(0, 1), Vector2i(0, -1),
					], moves)
				ChessTypes.PieceType.KING:
					_gen_king_moves(sq, p, moves)
	return moves

func _make_move(from_sq: Vector2i, to_sq: Vector2i, p: ChessTypes.PieceData, target: ChessTypes.PieceData = null, promo: int = ChessTypes.PieceType.NONE) -> ChessTypes.ChessMove:
	var mv := ChessTypes.ChessMove.new()
	mv.from_sq = from_sq
	mv.to_sq = to_sq
	mv.piece_type = p.type
	mv.piece_color = p.color
	mv.piece_id = p.id
	mv.promotion_type = promo
	if target != null:
		mv.captured_type = target.type
		mv.captured_color = target.color
		mv.captured_id = target.id
	return mv

func _gen_pawn_moves(sq: Vector2i, p: ChessTypes.PieceData, moves: Array[ChessTypes.ChessMove]) -> void:
	var dir := 1 if p.color == ChessTypes.ColorSide.WHITE else -1
	var start_rank := 1 if p.color == ChessTypes.ColorSide.WHITE else 6
	var promo_rank := 7 if p.color == ChessTypes.ColorSide.WHITE else 0

	var one_step := Vector2i(sq.x, sq.y + dir)
	if ChessTypes.is_valid_square(one_step) and get_piece(one_step) == null:
		if one_step.y == promo_rank:
			for pt in [ChessTypes.PieceType.QUEEN, ChessTypes.PieceType.ROOK, ChessTypes.PieceType.BISHOP, ChessTypes.PieceType.KNIGHT]:
				moves.append(_make_move(sq, one_step, p, null, pt))
		else:
			moves.append(_make_move(sq, one_step, p))
			if sq.y == start_rank:
				var two_step := Vector2i(sq.x, sq.y + dir * 2)
				if get_piece(two_step) == null:
					moves.append(_make_move(sq, two_step, p))

	for dx in [-1, 1]:
		var cap_sq := Vector2i(sq.x + dx, sq.y + dir)
		if not ChessTypes.is_valid_square(cap_sq):
			continue
		var target := get_piece(cap_sq)
		if target != null and target.color != p.color:
			if cap_sq.y == promo_rank:
				for pt in [ChessTypes.PieceType.QUEEN, ChessTypes.PieceType.ROOK, ChessTypes.PieceType.BISHOP, ChessTypes.PieceType.KNIGHT]:
					moves.append(_make_move(sq, cap_sq, p, target, pt))
			else:
				moves.append(_make_move(sq, cap_sq, p, target))
		elif cap_sq == en_passant_sq:
			var ep_pawn_sq := Vector2i(cap_sq.x, sq.y)
			var ep_target := get_piece(ep_pawn_sq)
			if ep_target != null and ep_target.color != p.color and ep_target.type == ChessTypes.PieceType.PAWN:
				var mv := _make_move(sq, cap_sq, p, ep_target)
				mv.is_en_passant = true
				mv.en_passant_captured_sq = ep_pawn_sq
				moves.append(mv)

func _gen_knight_moves(sq: Vector2i, p: ChessTypes.PieceData, moves: Array[ChessTypes.ChessMove]) -> void:
	const OFFSETS: Array[Vector2i] = [
		Vector2i(1, 2), Vector2i(2, 1), Vector2i(2, -1), Vector2i(1, -2),
		Vector2i(-1, -2), Vector2i(-2, -1), Vector2i(-2, 1), Vector2i(-1, 2),
	]
	for off in OFFSETS:
		var dst: Vector2i = sq + off
		if not ChessTypes.is_valid_square(dst):
			continue
		var target := get_piece(dst)
		if target == null or target.color != p.color:
			moves.append(_make_move(sq, dst, p, target))

func _gen_slider_moves(sq: Vector2i, p: ChessTypes.PieceData, dirs: Array, moves: Array[ChessTypes.ChessMove]) -> void:
	for d in dirs:
		var cur: Vector2i = sq + d
		while ChessTypes.is_valid_square(cur):
			var target := get_piece(cur)
			if target == null:
				moves.append(_make_move(sq, cur, p))
			else:
				if target.color != p.color:
					moves.append(_make_move(sq, cur, p, target))
				break
			cur += d

func _gen_king_moves(sq: Vector2i, p: ChessTypes.PieceData, moves: Array[ChessTypes.ChessMove]) -> void:
	for dx in range(-1, 2):
		for dy in range(-1, 2):
			if dx == 0 and dy == 0:
				continue
			var dst := Vector2i(sq.x + dx, sq.y + dy)
			if not ChessTypes.is_valid_square(dst):
				continue
			var target := get_piece(dst)
			if target == null or target.color != p.color:
				moves.append(_make_move(sq, dst, p, target))

	# Castling
	var enemy := ChessTypes.opposite_color(p.color)
	if p.color == ChessTypes.ColorSide.WHITE and sq == Vector2i(4, 0) and not is_square_attacked(sq, enemy):
		if castling_wk and get_piece(Vector2i(5, 0)) == null and get_piece(Vector2i(6, 0)) == null:
			var rook := get_piece(Vector2i(7, 0))
			if rook != null and rook.type == ChessTypes.PieceType.ROOK and rook.color == p.color:
				if not is_square_attacked(Vector2i(5, 0), enemy) and not is_square_attacked(Vector2i(6, 0), enemy):
					var mv := _make_move(sq, Vector2i(6, 0), p)
					mv.is_castling_kingside = true
					moves.append(mv)
		if castling_wq and get_piece(Vector2i(3, 0)) == null and get_piece(Vector2i(2, 0)) == null and get_piece(Vector2i(1, 0)) == null:
			var rook := get_piece(Vector2i(0, 0))
			if rook != null and rook.type == ChessTypes.PieceType.ROOK and rook.color == p.color:
				if not is_square_attacked(Vector2i(3, 0), enemy) and not is_square_attacked(Vector2i(2, 0), enemy):
					var mv := _make_move(sq, Vector2i(2, 0), p)
					mv.is_castling_queenside = true
					moves.append(mv)
	elif p.color == ChessTypes.ColorSide.BLACK and sq == Vector2i(4, 7) and not is_square_attacked(sq, enemy):
		if castling_bk and get_piece(Vector2i(5, 7)) == null and get_piece(Vector2i(6, 7)) == null:
			var rook := get_piece(Vector2i(7, 7))
			if rook != null and rook.type == ChessTypes.PieceType.ROOK and rook.color == p.color:
				if not is_square_attacked(Vector2i(5, 7), enemy) and not is_square_attacked(Vector2i(6, 7), enemy):
					var mv := _make_move(sq, Vector2i(6, 7), p)
					mv.is_castling_kingside = true
					moves.append(mv)
		if castling_bq and get_piece(Vector2i(3, 7)) == null and get_piece(Vector2i(2, 7)) == null and get_piece(Vector2i(1, 7)) == null:
			var rook := get_piece(Vector2i(0, 7))
			if rook != null and rook.type == ChessTypes.PieceType.ROOK and rook.color == p.color:
				if not is_square_attacked(Vector2i(3, 7), enemy) and not is_square_attacked(Vector2i(2, 7), enemy):
					var mv := _make_move(sq, Vector2i(2, 7), p)
					mv.is_castling_queenside = true
					moves.append(mv)

func apply_move_fast(mv: ChessTypes.ChessMove) -> void:
	var mover := get_piece(mv.from_sq)
	if mover == null:
		return

	# Remove en passant pawn if applicable
	if mv.is_en_passant:
		set_piece(mv.en_passant_captured_sq, null)

	# Move piece
	set_piece(mv.from_sq, null)
	mover.has_moved = true
	if mv.is_promotion():
		mover.type = mv.promotion_type
	set_piece(mv.to_sq, mover)

	# Castling rook shift
	if mv.is_castling_kingside:
		var y := mv.from_sq.y
		var rook := get_piece(Vector2i(7, y))
		set_piece(Vector2i(7, y), null)
		if rook != null:
			rook.has_moved = true
			set_piece(Vector2i(5, y), rook)
	elif mv.is_castling_queenside:
		var y := mv.from_sq.y
		var rook := get_piece(Vector2i(0, y))
		set_piece(Vector2i(0, y), null)
		if rook != null:
			rook.has_moved = true
			set_piece(Vector2i(3, y), rook)

	# Update castling rights
	if mv.piece_type == ChessTypes.PieceType.KING:
		if mv.piece_color == ChessTypes.ColorSide.WHITE:
			castling_wk = false
			castling_wq = false
		else:
			castling_bk = false
			castling_bq = false
	if mv.from_sq == Vector2i(0, 0) or mv.to_sq == Vector2i(0, 0):
		castling_wq = false
	if mv.from_sq == Vector2i(7, 0) or mv.to_sq == Vector2i(7, 0):
		castling_wk = false
	if mv.from_sq == Vector2i(0, 7) or mv.to_sq == Vector2i(0, 7):
		castling_bq = false
	if mv.from_sq == Vector2i(7, 7) or mv.to_sq == Vector2i(7, 7):
		castling_bk = false

	# En passant square update
	if mv.piece_type == ChessTypes.PieceType.PAWN and absi(mv.to_sq.y - mv.from_sq.y) == 2:
		en_passant_sq = Vector2i(mv.from_sq.x, floori(float(mv.from_sq.y + mv.to_sq.y) * 0.5))
	else:
		en_passant_sq = Vector2i(-1, -1)

	# Clocks
	if mv.piece_type == ChessTypes.PieceType.PAWN or mv.is_capture():
		halfmove_clock = 0
	else:
		halfmove_clock += 1

	if side_to_move == ChessTypes.ColorSide.BLACK:
		fullmove_number += 1
	ply_count += 1
	side_to_move = ChessTypes.opposite_color(side_to_move)

func apply_move(mv: ChessTypes.ChessMove) -> ChessTypes.TacticalContext:
	var ctx := ChessTypes.TacticalContext.new()
	ctx.move = mv

	var prev_capture_sq := last_capture_sq
	var prev_capture_ply := last_capture_ply
	var mover_color := mv.piece_color
	var defender_color := ChessTypes.opposite_color(mover_color)
	var was_in_check := is_in_check(mover_color)
	var was_first_move := ply_count <= 1

	# Compute basic SAN before mutating board
	var san := _build_san_prefix(mv)

	apply_move_fast(mv)
	move_history.append(mv)
	ctx.is_opening_first_move = was_first_move
	ctx.is_evading_check = was_in_check

	if mv.is_capture():
		if mover_color == ChessTypes.ColorSide.WHITE:
			captured_by_white.append(mv.captured_type)
		else:
			captured_by_black.append(mv.captured_type)
		# Check if the captured enemy had previously killed one of our allies! (Rare Vengeance Flashback trigger)
		if killer_victims.has(mv.captured_id):
			var victims: Array = killer_victims[mv.captured_id]
			if not victims.is_empty():
				ctx.avenged_ally_type = int(victims[victims.size() - 1])
			killer_victims.erase(mv.captured_id)
		# Record this kill under the attacker's piece ID
		if not killer_victims.has(mv.piece_id):
			killer_victims[mv.piece_id] = []
		(killer_victims[mv.piece_id] as Array).append(mv.captured_type)
		last_capture_sq = mv.to_sq
		last_capture_ply = ply_count

	ctx.fallen_allies_count = captured_by_black.size() if mover_color == ChessTypes.ColorSide.WHITE else captured_by_white.size()

	_record_position()

	# Tactical detections
	if mv.is_capture():
		var atk_val: int = ChessTypes.PIECE_VALUES.get(mv.piece_type, 1)
		var def_val: int = ChessTypes.PIECE_VALUES.get(mv.captured_type, 1)
		if atk_val < def_val:
			ctx.is_underdog_capture = true
		if mv.piece_type == mv.captured_type and (mv.piece_type == ChessTypes.PieceType.QUEEN or mv.piece_type == ChessTypes.PieceType.ROOK):
			ctx.is_sovereign_duel = true
		if mv.to_sq == prev_capture_sq and (ply_count - prev_capture_ply) <= 2:
			ctx.is_revenge_capture = true

	ctx.is_central_contestation = CENTRAL_SQUARES.has(mv.to_sq)

	# Check if mover is protected by an ally or hanging as dramatic sacrifice/bait
	var defended_by_ally := is_square_attacked(mv.to_sq, mover_color)
	var attacked_by_enemy := is_square_attacked(mv.to_sq, defender_color)
	ctx.is_protected_move = defended_by_ally and attacked_by_enemy and not mv.is_capture()
	ctx.is_rook_sacrifice = mv.piece_type == ChessTypes.PieceType.ROOK and attacked_by_enemy and not defended_by_ally
	ctx.is_queen_bait = mv.piece_type == ChessTypes.PieceType.QUEEN and attacked_by_enemy and not defended_by_ally
	if mv.piece_type == ChessTypes.PieceType.BISHOP:
		ctx.is_bishop_pin = _detect_bishop_pin(mv.to_sq, mover_color)

	# Fork detection: piece at to_sq now attacks >= 2 high-value enemy pieces (or King + major/minor)
	ctx.forked_squares = _detect_fork_targets(mv.to_sq, mover_color)
	ctx.is_fork = ctx.forked_squares.size() >= 2

	# Pawn rank progress (0..6)
	if mv.piece_type == ChessTypes.PieceType.PAWN:
		ctx.pawn_rank_progress = mv.to_sq.y - 1 if mover_color == ChessTypes.ColorSide.WHITE else 6 - mv.to_sq.y

	# Status check
	ctx.resulting_status = get_game_status()
	ctx.gives_check = ctx.resulting_status == ChessTypes.GameStatus.CHECK or ctx.resulting_status == ChessTypes.GameStatus.CHECKMATE
	ctx.is_checkmate = ctx.resulting_status == ChessTypes.GameStatus.CHECKMATE
	ctx.is_stalemate = ctx.resulting_status == ChessTypes.GameStatus.STALEMATE
	ctx.is_draw = ctx.resulting_status in [
		ChessTypes.GameStatus.STALEMATE,
		ChessTypes.GameStatus.DRAW_50_MOVE,
		ChessTypes.GameStatus.DRAW_REPETITION,
		ChessTypes.GameStatus.DRAW_INSUFFICIENT,
	]
	if ctx.gives_check:
		ctx.checking_king_sq = find_king(defender_color)

	# Desperation states
	ctx.mover_desperate = is_desperate(mover_color)
	ctx.defender_desperate = is_desperate(defender_color)

	# Tension Gauge calculation per GDD
	var t_delta := 2
	if ctx.is_central_contestation:
		t_delta += 5
	if mv.is_capture():
		t_delta += 10
	if ctx.is_underdog_capture:
		t_delta += 15
	if ctx.gives_check:
		t_delta += 15
	if mv.is_promotion():
		t_delta += 20
	if ctx.is_checkmate:
		t_delta = 100
	ctx.tension_delta = t_delta
	tension = clampi(tension + t_delta, 0, 100)
	ctx.new_tension = tension

	if ctx.is_checkmate:
		san += "#"
	elif ctx.gives_check:
		san += "+"
	ctx.san = san
	san_history.append(san)
	return ctx

func _build_san_prefix(mv: ChessTypes.ChessMove) -> String:
	if mv.is_castling_kingside:
		return "O-O"
	if mv.is_castling_queenside:
		return "O-O-O"
	var out := ""
	if mv.piece_type == ChessTypes.PieceType.PAWN:
		if mv.is_capture():
			out += char(97 + mv.from_sq.x) + "x"
	else:
		out += ChessTypes.piece_letter(mv.piece_type)
		if mv.is_capture():
			out += "x"
	out += ChessTypes.square_to_algebraic(mv.to_sq)
	if mv.is_promotion():
		out += "=" + ChessTypes.piece_letter(mv.promotion_type)
	return out

func _detect_bishop_pin(bishop_sq: Vector2i, mover_color: int) -> bool:
	var enemy := ChessTypes.opposite_color(mover_color)
	var king_sq := find_king(enemy)
	if king_sq.x < 0:
		return false
	var dx := king_sq.x - bishop_sq.x
	var dy := king_sq.y - bishop_sq.y
	if absi(dx) != absi(dy) or dx == 0:
		return false
	var step := Vector2i(1 if dx > 0 else -1, 1 if dy > 0 else -1)
	var cur: Vector2i = bishop_sq + step
	var enemy_between := 0
	var ally_between := 0
	while cur != king_sq and ChessTypes.is_valid_square(cur):
		var p := get_piece(cur)
		if p != null:
			if p.color == enemy:
				enemy_between += 1
			else:
				ally_between += 1
		cur += step
	return enemy_between == 1 and ally_between == 0

func _detect_fork_targets(sq: Vector2i, mover_color: int) -> Array[Vector2i]:
	var targets: Array[Vector2i] = []
	var p := get_piece(sq)
	if p == null:
		return targets
	var atk_val: int = ChessTypes.PIECE_VALUES.get(p.type, 1)
	var enemy := ChessTypes.opposite_color(mover_color)
	var attacked := _squares_attacked_by_piece(sq, p)
	for dst in attacked:
		var t := get_piece(dst)
		if t != null and t.color == enemy:
			var t_val: int = ChessTypes.PIECE_VALUES.get(t.type, 1)
			if t.type == ChessTypes.PieceType.KING or t_val >= 3 or t_val > atk_val:
				targets.append(dst)
	return targets

func _squares_attacked_by_piece(sq: Vector2i, p: ChessTypes.PieceData) -> Array[Vector2i]:
	var result: Array[Vector2i] = []
	match p.type:
		ChessTypes.PieceType.PAWN:
			var dir := 1 if p.color == ChessTypes.ColorSide.WHITE else -1
			for dx in [-1, 1]:
				var dst := Vector2i(sq.x + dx, sq.y + dir)
				if ChessTypes.is_valid_square(dst):
					result.append(dst)
		ChessTypes.PieceType.KNIGHT:
			for off in [
				Vector2i(1, 2), Vector2i(2, 1), Vector2i(2, -1), Vector2i(1, -2),
				Vector2i(-1, -2), Vector2i(-2, -1), Vector2i(-2, 1), Vector2i(-1, 2),
			]:
				var dst: Vector2i = sq + off
				if ChessTypes.is_valid_square(dst):
					result.append(dst)
		ChessTypes.PieceType.BISHOP:
			_collect_slider_attacks(sq, [Vector2i(1, 1), Vector2i(1, -1), Vector2i(-1, 1), Vector2i(-1, -1)], result)
		ChessTypes.PieceType.ROOK:
			_collect_slider_attacks(sq, [Vector2i(1, 0), Vector2i(-1, 0), Vector2i(0, 1), Vector2i(0, -1)], result)
		ChessTypes.PieceType.QUEEN:
			_collect_slider_attacks(sq, [
				Vector2i(1, 1), Vector2i(1, -1), Vector2i(-1, 1), Vector2i(-1, -1),
				Vector2i(1, 0), Vector2i(-1, 0), Vector2i(0, 1), Vector2i(0, -1),
			], result)
		ChessTypes.PieceType.KING:
			for dx in range(-1, 2):
				for dy in range(-1, 2):
					if dx == 0 and dy == 0:
						continue
					var dst := Vector2i(sq.x + dx, sq.y + dy)
					if ChessTypes.is_valid_square(dst):
						result.append(dst)
	return result

func _collect_slider_attacks(sq: Vector2i, dirs: Array, out: Array[Vector2i]) -> void:
	for d in dirs:
		var cur: Vector2i = sq + d
		while ChessTypes.is_valid_square(cur):
			out.append(cur)
			if get_piece(cur) != null:
				break
			cur += d

func get_material_score(col: int) -> int:
	var score := 0
	for x in range(8):
		for y in range(8):
			var p: ChessTypes.PieceData = board[x][y]
			if p != null and p.color == col and p.type != ChessTypes.PieceType.KING:
				score += int(ChessTypes.PIECE_VALUES.get(p.type, 0))
	return score

func is_desperate(col: int) -> bool:
	var mine := get_material_score(col)
	var theirs := get_material_score(ChessTypes.opposite_color(col))
	return (theirs - mine) >= 5

func get_game_status() -> int:
	var legal := get_legal_moves(side_to_move)
	var in_check := is_in_check(side_to_move)
	if legal.is_empty():
		return ChessTypes.GameStatus.CHECKMATE if in_check else ChessTypes.GameStatus.STALEMATE
	if halfmove_clock >= 100:
		return ChessTypes.GameStatus.DRAW_50_MOVE
	var key := get_position_key()
	if int(position_counts.get(key, 0)) >= 3:
		return ChessTypes.GameStatus.DRAW_REPETITION
	if _is_insufficient_material():
		return ChessTypes.GameStatus.DRAW_INSUFFICIENT
	return ChessTypes.GameStatus.CHECK if in_check else ChessTypes.GameStatus.ONGOING

func _is_insufficient_material() -> bool:
	var minors: Array = []
	for x in range(8):
		for y in range(8):
			var p: ChessTypes.PieceData = board[x][y]
			if p == null or p.type == ChessTypes.PieceType.KING:
				continue
			if p.type in [ChessTypes.PieceType.PAWN, ChessTypes.PieceType.ROOK, ChessTypes.PieceType.QUEEN]:
				return false
			minors.append([p.type, (x + y) % 2])
	if minors.size() <= 1:
		return true
	if minors.size() == 2:
		if minors[0][0] == ChessTypes.PieceType.BISHOP and minors[1][0] == ChessTypes.PieceType.BISHOP:
			return minors[0][1] == minors[1][1]
	return false

func get_position_key() -> String:
	var parts: PackedStringArray = []
	for y in range(8):
		for x in range(8):
			var p: ChessTypes.PieceData = board[x][y]
			if p == null:
				parts.append(".")
			else:
				parts.append(str(p.color) + str(p.type))
	parts.append("|" + str(side_to_move))
	parts.append("|" + str(int(castling_wk)) + str(int(castling_wq)) + str(int(castling_bk)) + str(int(castling_bq)))
	parts.append("|" + str(en_passant_sq.x) + "," + str(en_passant_sq.y))
	return "".join(parts)

func _record_position() -> void:
	var key := get_position_key()
	position_counts[key] = int(position_counts.get(key, 0)) + 1
