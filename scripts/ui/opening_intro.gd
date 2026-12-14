class_name OpeningIntro
extends CanvasLayer

signal intro_finished

var camera_rig: CameraRig
var fx_layer: ScreenFXController
var board_3d: Board3D

var _root: Control
var _backdrop: ColorRect
var _tagline_label: Label
var _spotlight_panel: Control
var _spot_kanji: Label
var _spot_portrait: TextureRect
var _spot_name: Label
var _spot_sub: Label
var _clash_panel: Control
var _clash_left: TextureRect
var _clash_right: TextureRect
var _clash_vs: Label
var _title_panel: VBoxContainer
var _title_main: Label
var _title_sub: Label
var _skip_btn: Button

var _running: bool = false
var _skipped: bool = false

func _ready() -> void:
	layer = 15
	_build_ui()
	get_viewport().size_changed.connect(_apply_responsive_layout)
	_apply_responsive_layout()
	visible = false

func _apply_responsive_layout() -> void:
	var sz := get_viewport().get_visible_rect().size
	var is_mobile := sz.x < 760.0 or sz.y > sz.x
	if is_mobile:
		_tagline_label.custom_minimum_size = Vector2(maxf(sz.x - 40.0, 280.0), 120.0)
		_tagline_label.position = Vector2(-_tagline_label.custom_minimum_size.x * 0.5, -60.0)
		_tagline_label.add_theme_font_size_override("font_size", 24)
		_spot_name.add_theme_font_size_override("font_size", 36)
		_spot_sub.add_theme_font_size_override("font_size", 18)
		_title_panel.custom_minimum_size = Vector2(maxf(sz.x - 32.0, 280.0), 180.0)
		_title_panel.position = Vector2(-_title_panel.custom_minimum_size.x * 0.5, -90.0)
		_title_main.add_theme_font_size_override("font_size", 68)
		_title_sub.add_theme_font_size_override("font_size", 18)
		_skip_btn.anchor_left = 0.62
		_skip_btn.anchor_right = 0.96
		_skip_btn.anchor_top = 0.88
		_skip_btn.anchor_bottom = 0.96
	else:
		_tagline_label.custom_minimum_size = Vector2(820.0, 100.0)
		_tagline_label.position = Vector2(-410.0, -50.0)
		_tagline_label.add_theme_font_size_override("font_size", 32)
		_spot_name.add_theme_font_size_override("font_size", 58)
		_spot_sub.add_theme_font_size_override("font_size", 24)
		_title_panel.custom_minimum_size = Vector2(760.0, 200.0)
		_title_panel.position = Vector2(-380.0, -100.0)
		_title_main.add_theme_font_size_override("font_size", 104)
		_title_sub.add_theme_font_size_override("font_size", 26)
		_skip_btn.anchor_left = 0.82
		_skip_btn.anchor_right = 0.97
		_skip_btn.anchor_top = 0.86
		_skip_btn.anchor_bottom = 0.95

func _build_ui() -> void:
	_root = Control.new()
	_root.set_anchors_preset(Control.PRESET_FULL_RECT)
	add_child(_root)

	_backdrop = ColorRect.new()
	_backdrop.set_anchors_preset(Control.PRESET_FULL_RECT)
	_backdrop.color = Color(0.03, 0.04, 0.07, 0.45)
	_backdrop.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_root.add_child(_backdrop)

	# Beat 1: Opening Tagline
	_tagline_label = Label.new()
	_tagline_label.set_anchors_preset(Control.PRESET_CENTER)
	_tagline_label.custom_minimum_size = Vector2(820, 100)
	_tagline_label.position = Vector2(-410, -50)
	_tagline_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_tagline_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_tagline_label.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_tagline_label.add_theme_font_size_override("font_size", 32)
	_tagline_label.add_theme_color_override("font_color", Color(0.96, 0.94, 0.88))
	_tagline_label.add_theme_color_override("font_outline_color", Color(0.02, 0.02, 0.04))
	_tagline_label.add_theme_constant_override("outline_size", 8)
	_tagline_label.visible = false
	_root.add_child(_tagline_label)

	# Beat 2: Six Archetypes Roll Call Spotlight
	_spotlight_panel = Control.new()
	_spotlight_panel.set_anchors_preset(Control.PRESET_FULL_RECT)
	_spotlight_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_spotlight_panel.visible = false
	_root.add_child(_spotlight_panel)

	var band := ColorRect.new()
	band.anchor_left = 0.0
	band.anchor_right = 1.0
	band.anchor_top = 0.28
	band.anchor_bottom = 0.72
	band.color = Color(0.04, 0.05, 0.09, 0.86)
	band.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_spotlight_panel.add_child(band)

	_spot_kanji = Label.new()
	_spot_kanji.anchor_left = 0.06
	_spot_kanji.anchor_top = 0.30
	_spot_kanji.add_theme_font_size_override("font_size", 112)
	_spot_kanji.add_theme_color_override("font_color", Color(1.0, 0.84, 0.32, 0.25))
	_spotlight_panel.add_child(_spot_kanji)

	_spot_portrait = TextureRect.new()
	_spot_portrait.anchor_left = 0.14
	_spot_portrait.anchor_right = 0.44
	_spot_portrait.anchor_top = 0.18
	_spot_portrait.anchor_bottom = 0.82
	_spot_portrait.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	_spot_portrait.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	_spotlight_panel.add_child(_spot_portrait)

	var text_col := VBoxContainer.new()
	text_col.anchor_left = 0.46
	text_col.anchor_right = 0.94
	text_col.anchor_top = 0.34
	text_col.anchor_bottom = 0.68
	text_col.alignment = BoxContainer.ALIGNMENT_CENTER
	text_col.add_theme_constant_override("separation", 8)
	_spotlight_panel.add_child(text_col)

	_spot_name = Label.new()
	_spot_name.add_theme_font_size_override("font_size", 58)
	_spot_name.add_theme_color_override("font_color", Color(0.98, 0.96, 0.92))
	_spot_name.add_theme_color_override("font_outline_color", Color(0.02, 0.02, 0.04))
	_spot_name.add_theme_constant_override("outline_size", 8)
	text_col.add_child(_spot_name)

	_spot_sub = Label.new()
	_spot_sub.add_theme_font_size_override("font_size", 24)
	_spot_sub.add_theme_color_override("font_color", Color(0.45, 0.86, 1.0))
	text_col.add_child(_spot_sub)

	# Beat 3: Sovereign Clash Split-Screen
	_clash_panel = Control.new()
	_clash_panel.set_anchors_preset(Control.PRESET_FULL_RECT)
	_clash_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_clash_panel.visible = false
	_root.add_child(_clash_panel)

	var left_bg := ColorRect.new()
	left_bg.anchor_left = 0.0
	left_bg.anchor_right = 0.5
	left_bg.anchor_top = 0.20
	left_bg.anchor_bottom = 0.80
	left_bg.color = Color(0.06, 0.16, 0.24, 0.92)
	_clash_panel.add_child(left_bg)

	var right_bg := ColorRect.new()
	right_bg.anchor_left = 0.5
	right_bg.anchor_right = 1.0
	right_bg.anchor_top = 0.20
	right_bg.anchor_bottom = 0.80
	right_bg.color = Color(0.24, 0.05, 0.09, 0.92)
	_clash_panel.add_child(right_bg)

	_clash_left = TextureRect.new()
	_clash_left.anchor_left = 0.08
	_clash_left.anchor_right = 0.44
	_clash_left.anchor_top = 0.16
	_clash_left.anchor_bottom = 0.84
	_clash_left.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	_clash_left.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	_clash_left.texture = PieceSpriteFactory.get_texture(ChessTypes.PieceType.QUEEN, ChessTypes.ColorSide.WHITE, PieceSpriteFactory.VisualForm.WARRIOR)
	_clash_panel.add_child(_clash_left)

	_clash_right = TextureRect.new()
	_clash_right.anchor_left = 0.56
	_clash_right.anchor_right = 0.92
	_clash_right.anchor_top = 0.16
	_clash_right.anchor_bottom = 0.84
	_clash_right.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	_clash_right.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	_clash_right.texture = PieceSpriteFactory.get_texture(ChessTypes.PieceType.QUEEN, ChessTypes.ColorSide.BLACK, PieceSpriteFactory.VisualForm.WARRIOR)
	_clash_panel.add_child(_clash_right)

	_clash_vs = Label.new()
	_clash_vs.set_anchors_preset(Control.PRESET_CENTER)
	_clash_vs.custom_minimum_size = Vector2(260, 140)
	_clash_vs.position = Vector2(-130, -70)
	_clash_vs.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_clash_vs.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_clash_vs.text = "VS"
	_clash_vs.add_theme_font_size_override("font_size", 96)
	_clash_vs.add_theme_color_override("font_color", Color(1.0, 0.88, 0.32))
	_clash_vs.add_theme_color_override("font_outline_color", Color(0.02, 0.02, 0.04))
	_clash_vs.add_theme_constant_override("outline_size", 14)
	_clash_panel.add_child(_clash_vs)

	# Beat 4: Title Slam
	_title_panel = VBoxContainer.new()
	_title_panel.set_anchors_preset(Control.PRESET_CENTER)
	_title_panel.custom_minimum_size = Vector2(760, 200)
	_title_panel.position = Vector2(-380, -100)
	_title_panel.alignment = BoxContainer.ALIGNMENT_CENTER
	_title_panel.visible = false
	_root.add_child(_title_panel)

	_title_main = Label.new()
	_title_main.text = "CHESS 2"
	_title_main.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_title_main.add_theme_font_size_override("font_size", 104)
	_title_main.add_theme_color_override("font_color", Color(0.99, 0.96, 0.88))
	_title_main.add_theme_color_override("font_outline_color", Color(0.88, 0.68, 0.20))
	_title_main.add_theme_constant_override("outline_size", 12)
	_title_panel.add_child(_title_main)

	_title_sub = Label.new()
	_title_sub.text = "ANIME BATTLE CHESS  //  盤上の領域展開"
	_title_sub.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_title_sub.add_theme_font_size_override("font_size", 26)
	_title_sub.add_theme_color_override("font_color", Color(0.55, 0.86, 1.0))
	_title_panel.add_child(_title_sub)

	# Touch-Friendly Skip OP Button
	_skip_btn = Button.new()
	_skip_btn.anchor_left = 0.82
	_skip_btn.anchor_right = 0.97
	_skip_btn.anchor_top = 0.86
	_skip_btn.anchor_bottom = 0.95
	_skip_btn.add_theme_font_size_override("font_size", 20)
	_skip_btn.text = "SKIP OP >>"
	_skip_btn.pressed.connect(skip_intro)
	_root.add_child(_skip_btn)

func skip_intro() -> void:
	_skipped = true

func play_opening(restart_music: bool = true) -> void:
	if _running:
		return
	_running = true
	_skipped = false
	visible = true
	_skip_btn.text = GameSettings.pick_text("SKIP OP >>", "OPスキップ >>")

	# Start Opening Theme MP3 with smooth fade from pure black!
	AudioManager.play_bgm("opening_theme", -3.0, true, restart_music)
	if fx_layer != null:
		fx_layer.set_blackout_alpha(1.0)
		await fx_layer.fade_from_black(0.45)

	# --- BEAT 1: 3D Army Awakening Swoop (Low aisle pan as armies ignite row-by-row!) ---
	_tagline_label.text = GameSettings.pick_text(
		"Sixty-four squares.\nSilent—until the armies awaken.",
		"六十四の盤上。\n軍勢が目覚めるまで、すべては静寂。"
	)
	_tagline_label.visible = true
	_tagline_label.modulate = Color(1, 1, 1, 0)
	if fx_layer != null:
		fx_layer.set_vignette(0.70)

	var lit_front := false
	var lit_back := false
	var b1_t := 0.0
	while b1_t < 2.8 and not _skipped:
		if camera_rig != null:
			# Low dramatic swoop along the center corridor between White & Black
			var angle := lerpf(-0.9, 0.9, b1_t / 2.8)
			camera_rig.orbit_showcase(angle, 6.2 - b1_t * 0.45, 2.0 + sin(b1_t * 1.4) * 0.5, 8.0 * sin(b1_t * 1.5), 34.0)
		if board_3d != null and not lit_front and b1_t >= 0.85:
			lit_front = true
			board_3d.set_rank_warrior_mode(1, true)
			board_3d.set_rank_warrior_mode(6, true)
			AudioManager.play_sfx("lightning_surge", -4.0, 1.1)
			if camera_rig != null:
				camera_rig.shake(0.14, 0.18)
		if board_3d != null and not lit_back and b1_t >= 1.65:
			lit_back = true
			board_3d.set_rank_warrior_mode(0, true)
			board_3d.set_rank_warrior_mode(7, true)
			AudioManager.play_sfx("sub_bass_drop", -3.0)
			if camera_rig != null:
				camera_rig.shake(0.22, 0.25)
		_tagline_label.modulate.a = sin(clampf(b1_t / 2.8, 0.0, 1.0) * PI)
		await get_tree().process_frame
		b1_t += get_process_delta_time()
	_tagline_label.visible = false
	if not _skipped and fx_layer != null:
		await fx_layer.fade_to_black(0.16)
		await fx_layer.fade_from_black(0.18)

	# --- BEAT 2: Six Archetypes Roll Call ---
	var roster := [
		{"type": ChessTypes.PieceType.PAWN, "col": ChessTypes.ColorSide.WHITE, "kanji": "前衛", "accent": Color(0.35, 0.88, 1.0)},
		{"type": ChessTypes.PieceType.KNIGHT, "col": ChessTypes.ColorSide.BLACK, "kanji": "暗殺", "accent": Color(0.98, 0.28, 0.38)},
		{"type": ChessTypes.PieceType.BISHOP, "col": ChessTypes.ColorSide.WHITE, "kanji": "狙撃", "accent": Color(0.45, 0.92, 1.0)},
		{"type": ChessTypes.PieceType.ROOK, "col": ChessTypes.ColorSide.BLACK, "kanji": "重戦車", "accent": Color(1.0, 0.55, 0.20)},
		{"type": ChessTypes.PieceType.QUEEN, "col": ChessTypes.ColorSide.WHITE, "kanji": "災厄", "accent": Color(0.78, 0.45, 1.0)},
		{"type": ChessTypes.PieceType.KING, "col": ChessTypes.ColorSide.BLACK, "kanji": "至高", "accent": Color(1.0, 0.84, 0.28)},
	]

	if not _skipped:
		_spotlight_panel.visible = true
		if fx_layer != null:
			fx_layer.set_speed_lines(0.75)

	for i in range(roster.size()):
		if _skipped:
			break
		var item: Dictionary = roster[i]
		var ptype: int = item["type"]
		var pcol: int = item["col"]
		_spot_kanji.text = str(item["kanji"])
		_spot_portrait.texture = PieceSpriteFactory.get_texture(ptype, pcol, PieceSpriteFactory.VisualForm.WARRIOR)
		_spot_name.text = GameSettings.pick_text(
			str(ChessTypes.PIECE_NAMES_EN.get(ptype, "")).to_upper(),
			str(ChessTypes.PIECE_NAMES_JP.get(ptype, ""))
		)
		_spot_sub.text = GameSettings.pick_text(
			str(ChessTypes.ARCHETYPE_TITLES_EN.get(ptype, "")),
			str(ChessTypes.ARCHETYPE_TITLES_JP.get(ptype, ""))
		)
		_spot_sub.add_theme_color_override("font_color", item["accent"])

		if camera_rig != null:
			camera_rig.orbit_showcase(1.2 + float(i) * 0.85, 5.4, 2.2, 12.0 if (i % 2 == 0) else -12.0, 34.0)
			camera_rig.shake(0.12, 0.15)
		AudioManager.play_sfx("sword_draw", -7.0, 0.9 + float(i) * 0.06)

		var t := 0.0
		while t < 0.78 and not _skipped:
			await get_tree().process_frame
			t += get_process_delta_time()

	_spotlight_panel.visible = false
	if not _skipped and fx_layer != null:
		await fx_layer.fade_to_black(0.14)
		await fx_layer.fade_from_black(0.14)

	# --- BEAT 3: Sovereign Split-Screen Clash ---
	if not _skipped:
		_clash_panel.visible = true
		AudioManager.play_sfx("katana_shing", -3.0, 1.0)
		if fx_layer != null:
			fx_layer.set_chromatic(0.65)
			fx_layer.set_speed_lines(0.95)
		if camera_rig != null:
			camera_rig.shake(0.26, 0.35)

		var c_t := 0.0
		while c_t < 1.35 and not _skipped:
			await get_tree().process_frame
			c_t += get_process_delta_time()

		if not _skipped and fx_layer != null:
			fx_layer.trigger_impact_frame(0.14, false)
			AudioManager.play_sfx("impact_boom", -2.0)
		var flash_t := 0.0
		while flash_t < 0.22 and not _skipped:
			await get_tree().process_frame
			flash_t += get_process_delta_time()

	_clash_panel.visible = false
	if not _skipped and fx_layer != null:
		await fx_layer.fade_to_black(0.12)
		await fx_layer.fade_from_black(0.16)

	# --- BEAT 4: Title Slam ---
	if not _skipped:
		_title_panel.visible = true
		_title_panel.scale = Vector2(1.4, 1.4)
		_title_panel.pivot_offset = _title_panel.size * 0.5
		AudioManager.play_sfx("sub_bass_drop", -2.0)
		if fx_layer != null:
			fx_layer.set_chromatic(0.0)
			fx_layer.set_speed_lines(0.35)
		if camera_rig != null:
			camera_rig.reset_to_neutral(5.5)
			camera_rig.shake(0.24, 0.30)
		var tw := create_tween()
		tw.tween_property(_title_panel, "scale", Vector2.ONE, 0.16).set_trans(Tween.TRANS_BACK)

		var t_end := 0.0
		while t_end < 1.85 and not _skipped:
			await get_tree().process_frame
			t_end += get_process_delta_time()

	# Clean exit to Title Menu (keep opening_theme playing!)
	if not _skipped and fx_layer != null:
		await fx_layer.fade_to_black(0.18)
	_tagline_label.visible = false
	_spotlight_panel.visible = false
	_clash_panel.visible = false
	_title_panel.visible = false
	visible = false
	if board_3d != null:
		board_3d.reset_all_pieces_to_classic()
	if fx_layer != null:
		fx_layer.clear_all()
	if camera_rig != null:
		camera_rig.reset_to_neutral(8.0)

	_running = false
	intro_finished.emit()
