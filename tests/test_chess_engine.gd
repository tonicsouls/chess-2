extends SceneTree

func _init() -> void:
	var passed := 0
	var failed := 0

	# 1. Starting position has exactly 20 legal moves for White
	var eng := ChessEngine.new()
	var start_moves := eng.get_legal_moves()
	if start_moves.size() == 20:
		passed += 1
	else:
		push_error("Expected 20 starting moves, got %d" % start_moves.size())
		failed += 1

	# 2. Fool's Mate checkmate detection (1. f3 e5 2. g4 Qh4#)
	var fm := ChessEngine.new()
	_play_alg(fm, "f2", "f3")
	_play_alg(fm, "e7", "e5")
	_play_alg(fm, "g2", "g4")
	var mate_ctx := _play_alg(fm, "d8", "h4")
	if mate_ctx != null and mate_ctx.is_checkmate:
		passed += 1
	else:
		push_error("Fool's Mate checkmate detection failed")
		failed += 1

	# 3. En Passant detection (1. e4 a6 2. e5 d5 3. exd6 e.p.)
	var ep := ChessEngine.new()
	_play_alg(ep, "e2", "e4")
	_play_alg(ep, "a7", "a6")
	_play_alg(ep, "e4", "e5")
	_play_alg(ep, "d7", "d5")
	var ep_ctx := _play_alg(ep, "e5", "d6")
	if ep_ctx != null and ep_ctx.move.is_en_passant and ep.get_piece(ChessTypes.algebraic_to_square("d5")) == null:
		passed += 1
	else:
		push_error("En Passant detection/execution failed")
		failed += 1

	# 4. Castling kingside detection (1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. O-O)
	var cas := ChessEngine.new()
	_play_alg(cas, "e2", "e4")
	_play_alg(cas, "e7", "e5")
	_play_alg(cas, "g1", "f3")
	_play_alg(cas, "b8", "c6")
	_play_alg(cas, "f1", "c4")
	_play_alg(cas, "f8", "c5")
	var cas_ctx := _play_alg(cas, "e1", "g1")
	var f1_piece := cas.get_piece(ChessTypes.algebraic_to_square("f1"))
	if cas_ctx != null and cas_ctx.move.is_castling_kingside and f1_piece != null and f1_piece.type == ChessTypes.PieceType.ROOK:
		passed += 1
	else:
		push_error("Kingside castling failed")
		failed += 1

	# 5. Built-in CPU AI returns a valid legal move
	var ai_mv := ChessAI.choose_move(eng, 1)
	if ai_mv != null:
		passed += 1
	else:
		push_error("ChessAI failed to choose a move")
		failed += 1

	print("CHESS 2 ENGINE TESTS: %d passed, %d failed" % [passed, failed])
	quit(0 if failed == 0 else 1)

func _play_alg(eng: ChessEngine, from_a: String, to_a: String) -> ChessTypes.TacticalContext:
	var f := ChessTypes.algebraic_to_square(from_a)
	var t := ChessTypes.algebraic_to_square(to_a)
	for mv in eng.get_legal_moves():
		if mv.from_sq == f and mv.to_sq == t:
			return eng.apply_move(mv)
	return null
