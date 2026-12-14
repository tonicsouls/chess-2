extends Node3D

const GambitBookModalScript := preload("res://scripts/ui/gambit_book_modal.gd")

var engine: ChessEngine
var board_3d: Board3D
var camera_rig: CameraRig
var choreography: ChoreographyRunner
var screen_fx: ScreenFXController
var dialogue_ui: DialogueOverlay
var hud: GameHUD
var opening_intro: OpeningIntro
var gambit_book: CanvasLayer

var _match_active: bool = false
var _busy: bool = false
var _undo_stack: Array[ChessEngine] = []

func _ready() -> void:
	# Initialize global singletons directly (no fragile project.godot autoload dependency)
	if GameSettings.instance == null:
		var gs := GameSettings.new()
		gs.name = "GameSettings"
		add_child(gs)
	if AudioManager.instance == null:
		var am := AudioManager.new()
		am.name = "AudioManager"
		add_child(am)

	_setup_environment()

	camera_rig = CameraRig.new()
	camera_rig.name = "CameraRig"
	add_child(camera_rig)

	board_3d = Board3D.new()
	board_3d.name = "Board3D"
	board_3d.camera_rig = camera_rig
	add_child(board_3d)

	screen_fx = ScreenFXController.new()
	screen_fx.name = "ScreenFX"
	add_child(screen_fx)

	dialogue_ui = DialogueOverlay.new()
	dialogue_ui.name = "DialogueOverlay"
	add_child(dialogue_ui)

	hud = GameHUD.new()
	hud.name = "GameHUD"
	add_child(hud)

	gambit_book = GambitBookModalScript.new()
	gambit_book.name = "GambitBookModal"
	add_child(gambit_book)

	opening_intro = OpeningIntro.new()
	opening_intro.name = "OpeningIntro"
	opening_intro.camera_rig = camera_rig
	opening_intro.fx_layer = screen_fx
	opening_intro.board_3d = board_3d
	add_child(opening_intro)

	choreography = ChoreographyRunner.new()
	choreography.name = "ChoreographyRunner"
	choreography.board_3d = board_3d
	choreography.camera_rig = camera_rig
	choreography.fx_layer = screen_fx
	choreography.dialogue_ui = dialogue_ui
	add_child(choreography)

	# Wire signals
	board_3d.move_selected.connect(_on_player_move_selected)
	board_3d.promotion_requested.connect(_on_promotion_requested)
	dialogue_ui.skip_pressed.connect(func(): choreography.request_skip())
	hud.start_match_requested.connect(_start_new_match)
	hud.restart_requested.connect(_start_new_match)
	hud.promotion_chosen.connect(_on_player_move_selected)
	hud.menu_requested.connect(func():
		choreography.request_skip()
		_match_active = false
		board_3d.input_enabled = false
		AudioManager.play_bgm("opening_theme", -3.0, true, false)
		AudioManager.set_bgm_ducked(false, 0.4)
		hud.show_title_screen(true)
	)
	hud.replay_op_requested.connect(func():
		board_3d.input_enabled = false
		opening_intro.play_opening(true)
	)
	hud.playbook_requested.connect(func():
		board_3d.input_enabled = false
		gambit_book.open_book()
	)
	hud.undo_requested.connect(_on_undo_requested)
	gambit_book.closed.connect(func():
		if _match_active and not _busy and engine.side_to_move == GameSettings.player_color:
			board_3d.input_enabled = true
	)
	if GameSettings.instance != null:
		GameSettings.instance.play_unlocked.connect(func(play_id: String):
			hud.show_unlock_toast(play_id)
		)
	opening_intro.intro_finished.connect(func():
		hud.show_title_screen(true)
	)

	# Show serene board in background and launch the Anime Opening + Music!
	engine = ChessEngine.new()
	board_3d.sync_from_engine(engine, true)
	board_3d.input_enabled = false
	hud.show_title_screen(false)
	opening_intro.play_opening(true)

func _setup_environment() -> void:
	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color(0.0, 0.0, 0.0)
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(0.78, 0.80, 0.86)
	env.ambient_light_energy = 0.78

	var world_env := WorldEnvironment.new()
	world_env.environment = env
	add_child(world_env)

	var key_light := DirectionalLight3D.new()
	key_light.rotation_degrees = Vector3(-52.0, 28.0, 0.0)
	key_light.light_energy = 1.15
	key_light.light_color = Color(1.0, 0.96, 0.90)
	key_light.shadow_enabled = true
	add_child(key_light)

	var rim_light := DirectionalLight3D.new()
	rim_light.rotation_degrees = Vector3(-28.0, -145.0, 0.0)
	rim_light.light_energy = 0.45
	rim_light.light_color = Color(0.55, 0.78, 1.0)
	add_child(rim_light)

func _start_new_match() -> void:
	choreography.request_skip()
	choreography.reset_match_counters()
	AudioManager.set_bgm_ducked(true, 0.5)
	engine = ChessEngine.new()
	_undo_stack.clear()
	board_3d.player_color = GameSettings.player_color
	camera_rig.set_orientation(GameSettings.player_color == ChessTypes.ColorSide.WHITE, true)
	board_3d.sync_from_engine(engine, true)
	_match_active = true
	_busy = false
	hud.update_match_hud(engine.side_to_move, engine.tension, "", "", 0)

	if engine.side_to_move != GameSettings.player_color:
		board_3d.input_enabled = false
		_trigger_cpu_turn()
	else:
		board_3d.input_enabled = true

func _on_promotion_requested(matching_moves: Array[ChessTypes.ChessMove]) -> void:
	board_3d.input_enabled = false
	hud.show_promotion_picker(matching_moves)

func _on_player_move_selected(move: ChessTypes.ChessMove) -> void:
	if not _match_active or _busy:
		return
	_undo_stack.append(engine.clone(true))
	if _undo_stack.size() > 20:
		_undo_stack.remove_at(0)
	_execute_turn_move(move)

func _on_undo_requested() -> void:
	if not _match_active or _busy or _undo_stack.is_empty():
		return
	choreography.request_skip()
	engine = _undo_stack.pop_back()
	board_3d.sync_from_engine(engine, false)
	var mat_diff := engine.get_material_score(ChessTypes.ColorSide.WHITE) - engine.get_material_score(ChessTypes.ColorSide.BLACK)
	hud.update_match_hud(engine.side_to_move, engine.tension, "", GameSettings.pick_text("Turn undone.", "一手戻しました。"), mat_diff)
	board_3d.input_enabled = engine.side_to_move == GameSettings.player_color

func _execute_turn_move(move: ChessTypes.ChessMove) -> void:
	_busy = true
	board_3d.input_enabled = false
	board_3d.clear_selection()

	var engine_before := engine.clone()
	var ctx := engine.apply_move(move)
	ctx.move_quality = ChessAI.evaluate_move_quality(engine_before, move, ctx)
	var badge := ""
	match ctx.move_quality:
		"brilliant": badge = "  [!! BRILLIANT]"
		"excellent": badge = "  [! EXCELLENT]"
		"blunder": badge = "  [?? BLUNDER]"
	var mat_diff := engine.get_material_score(ChessTypes.ColorSide.WHITE) - engine.get_material_score(ChessTypes.ColorSide.BLACK)
	hud.update_match_hud(engine.side_to_move, ctx.new_tension, ctx.san + badge, "", mat_diff)

	await choreography.play_move_sequence(ctx, engine)

	if not _match_active:
		_busy = false
		return

	if _handle_end_conditions(ctx):
		_busy = false
		return

	_busy = false
	if engine.side_to_move != GameSettings.player_color:
		_trigger_cpu_turn()
	else:
		board_3d.input_enabled = true

func _trigger_cpu_turn() -> void:
	if not _match_active or _busy:
		return
	_busy = true
	hud.update_match_hud(
		engine.side_to_move,
		engine.tension,
		engine.san_history.back() if not engine.san_history.is_empty() else "",
		GameSettings.pick_text("CPU is reading the board...", "CPUが盤面を読んでいる……")
	)
	await get_tree().create_timer(0.06).timeout
	if not _match_active:
		_busy = false
		return
	var cpu_move := ChessAI.choose_move(engine, GameSettings.ai_difficulty)
	_busy = false
	if cpu_move != null:
		_execute_turn_move(cpu_move)

func _handle_end_conditions(ctx: ChessTypes.TacticalContext) -> bool:
	match ctx.resulting_status:
		ChessTypes.GameStatus.CHECKMATE:
			_match_active = false
			var player_won: bool = ctx.move.piece_color == GameSettings.player_color
			if player_won:
				hud.show_match_end("CHECKMATE", "詰み — 勝利", "Victory! You conquered the board.", "勝利！盤上を制圧した。")
			else:
				hud.show_match_end("CHECKMATE", "詰み — 敗北", "Defeat. The CPU sealed your King.", "敗北。CPUに王を封じられた。")
			return true
		ChessTypes.GameStatus.STALEMATE:
			_match_active = false
			hud.show_match_end("STALEMATE", "ステイルメイト", "Draw — no legal moves remain.", "引き分け——合法手が存在しない。")
			return true
		ChessTypes.GameStatus.DRAW_50_MOVE:
			_match_active = false
			hud.show_match_end("DRAW", "引き分け", "Draw by 50-move rule.", "50手ルールにより引き分け。")
			return true
		ChessTypes.GameStatus.DRAW_REPETITION:
			_match_active = false
			hud.show_match_end("DRAW", "千日手", "Draw by threefold repetition.", "同形三回（千日手）により引き分け。")
			return true
		ChessTypes.GameStatus.DRAW_INSUFFICIENT:
			_match_active = false
			hud.show_match_end("DRAW", "引き分け", "Draw by insufficient material.", "戦力不足により引き分け。")
			return true
		_:
			return false
