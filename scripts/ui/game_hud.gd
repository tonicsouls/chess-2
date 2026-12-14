class_name GameHUD
extends CanvasLayer

const GambitBook := preload("res://scripts/dialogue/gambit_book_db.gd")

signal start_match_requested
signal restart_requested
signal promotion_chosen(move: ChessTypes.ChessMove)
signal menu_requested
signal replay_op_requested
signal playbook_requested
signal undo_requested

var _hud_bar: PanelContainer
var _hud_vbox: VBoxContainer
var _hud_row1: HBoxContainer
var _hud_row2: HBoxContainer
var _turn_label: Label
var _material_label: Label
var _tension_bar: ProgressBar
var _tension_label: Label
var _lang_btn: Button
var _pacing_btn: Button
var _narrator_btn: Button
var _mute_btn: Button
var _undo_btn: Button
var _book_btn: Button
var _menu_btn: Button
var _eval_bar: ProgressBar
var _status_banner: Label
var _unlock_toast: PanelContainer
var _unlock_toast_label: Label

var _title_overlay: ColorRect
var _title_card: PanelContainer
var _start_btn: Button
var _title_book_btn: Button
var _replay_op_btn: Button
var _side_btn: Button
var _diff_btn: Button
var _title_lang_btn: Button
var _title_pacing_btn: Button
var _title_narrator_btn: Button

var _promo_overlay: ColorRect
var _promo_box: HBoxContainer
var _pending_promo_moves: Array[ChessTypes.ChessMove] = []

var _end_overlay: ColorRect
var _end_panel: PanelContainer
var _end_title: Label
var _end_subtitle: Label
var _play_again_btn: Button
var _end_menu_btn: Button

func _ready() -> void:
	layer = 10
	_build_hud_bar()
	_build_title_overlay()
	_build_promotion_overlay()
	_build_end_overlay()
	if GameSettings.instance != null:
		GameSettings.instance.language_changed.connect(func(_l): _refresh_all_labels())
		GameSettings.instance.settings_changed.connect(_refresh_all_labels)
	get_viewport().size_changed.connect(_apply_responsive_layout)
	_refresh_all_labels()
	_apply_responsive_layout()
	show_title_screen(true)

func _build_hud_bar() -> void:
	_hud_bar = PanelContainer.new()
	_hud_bar.anchor_left = 0.0
	_hud_bar.anchor_right = 1.0
	_hud_bar.anchor_top = 0.0
	_hud_bar.anchor_bottom = 0.085
	var st := StyleBoxFlat.new()
	st.bg_color = Color(0.05, 0.06, 0.09, 0.86)
	st.border_color = Color(0.55, 0.46, 0.28, 0.7)
	st.border_width_bottom = 2
	st.content_margin_left = 14
	st.content_margin_right = 14
	st.content_margin_top = 6
	st.content_margin_bottom = 6
	_hud_bar.add_theme_stylebox_override("panel", st)
	add_child(_hud_bar)

	_hud_vbox = VBoxContainer.new()
	_hud_vbox.add_theme_constant_override("separation", 6)
	_hud_bar.add_child(_hud_vbox)

	_hud_row1 = HBoxContainer.new()
	_hud_row1.add_theme_constant_override("separation", 10)
	_hud_vbox.add_child(_hud_row1)

	_hud_row2 = HBoxContainer.new()
	_hud_row2.add_theme_constant_override("separation", 8)
	_hud_row2.alignment = BoxContainer.ALIGNMENT_CENTER
	_hud_vbox.add_child(_hud_row2)

	_turn_label = Label.new()
	_turn_label.custom_minimum_size = Vector2(130, 0)
	_turn_label.add_theme_font_size_override("font_size", 18)
	_turn_label.add_theme_color_override("font_color", Color(0.96, 0.94, 0.88))
	_hud_row1.add_child(_turn_label)

	_material_label = Label.new()
	_material_label.custom_minimum_size = Vector2(78, 0)
	_material_label.add_theme_font_size_override("font_size", 15)
	_material_label.add_theme_color_override("font_color", Color(0.55, 0.88, 1.0))
	_hud_row1.add_child(_material_label)

	_tension_label = Label.new()
	_tension_label.add_theme_font_size_override("font_size", 15)
	_tension_label.add_theme_color_override("font_color", Color(0.95, 0.78, 0.32))
	_hud_row1.add_child(_tension_label)

	_tension_bar = ProgressBar.new()
	_tension_bar.min_value = 0.0
	_tension_bar.max_value = 100.0
	_tension_bar.value = 0.0
	_tension_bar.show_percentage = false
	_tension_bar.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_tension_bar.custom_minimum_size = Vector2(90, 20)
	_hud_row1.add_child(_tension_bar)

	_lang_btn = Button.new()
	_lang_btn.custom_minimum_size = Vector2(72, 36)
	_lang_btn.pressed.connect(func(): GameSettings.toggle_language())
	_hud_row2.add_child(_lang_btn)

	_pacing_btn = Button.new()
	_pacing_btn.custom_minimum_size = Vector2(80, 36)
	_pacing_btn.pressed.connect(func(): GameSettings.toggle_pacing())
	_hud_row2.add_child(_pacing_btn)

	_narrator_btn = Button.new()
	_narrator_btn.custom_minimum_size = Vector2(96, 36)
	_narrator_btn.pressed.connect(func(): GameSettings.toggle_narrator())
	_hud_row2.add_child(_narrator_btn)

	_mute_btn = Button.new()
	_mute_btn.custom_minimum_size = Vector2(68, 36)
	_mute_btn.pressed.connect(func(): GameSettings.set_muted(not GameSettings.muted))
	_hud_row2.add_child(_mute_btn)

	_undo_btn = Button.new()
	_undo_btn.custom_minimum_size = Vector2(72, 36)
	_undo_btn.pressed.connect(func(): undo_requested.emit())
	_hud_row2.add_child(_undo_btn)

	_book_btn = Button.new()
	_book_btn.custom_minimum_size = Vector2(84, 36)
	_book_btn.pressed.connect(func(): playbook_requested.emit())
	_hud_row2.add_child(_book_btn)

	_menu_btn = Button.new()
	_menu_btn.custom_minimum_size = Vector2(74, 36)
	_menu_btn.pressed.connect(func(): menu_requested.emit())
	_hud_row2.add_child(_menu_btn)

	_status_banner = Label.new()
	_status_banner.anchor_left = 0.25
	_status_banner.anchor_right = 0.75
	_status_banner.anchor_top = 0.095
	_status_banner.anchor_bottom = 0.145
	_status_banner.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_status_banner.add_theme_font_size_override("font_size", 18)
	_status_banner.add_theme_color_override("font_color", Color(0.95, 0.85, 0.55))
	_status_banner.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(_status_banner)

	# Secret Cutscene Unlocked Toast
	_unlock_toast = PanelContainer.new()
	_unlock_toast.anchor_left = 0.28
	_unlock_toast.anchor_right = 0.72
	_unlock_toast.anchor_top = 0.145
	_unlock_toast.anchor_bottom = 0.215
	_unlock_toast.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_unlock_toast.visible = false
	var tst := StyleBoxFlat.new()
	tst.bg_color = Color(0.08, 0.07, 0.04, 0.94)
	tst.border_color = Color(1.0, 0.86, 0.30, 0.98)
	tst.set_border_width_all(2)
	tst.set_corner_radius_all(8)
	tst.content_margin_left = 16
	tst.content_margin_right = 16
	_unlock_toast.add_theme_stylebox_override("panel", tst)
	add_child(_unlock_toast)

	_unlock_toast_label = Label.new()
	_unlock_toast_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_unlock_toast_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_unlock_toast_label.add_theme_font_size_override("font_size", 18)
	_unlock_toast_label.add_theme_color_override("font_color", Color(1.0, 0.90, 0.38))
	_unlock_toast.add_child(_unlock_toast_label)

	# Slim Anime Evaluation Bar along left edge (White vs Black momentum)
	_eval_bar = ProgressBar.new()
	_eval_bar.anchor_left = 0.010
	_eval_bar.anchor_right = 0.024
	_eval_bar.anchor_top = 0.22
	_eval_bar.anchor_bottom = 0.80
	_eval_bar.min_value = 0.0
	_eval_bar.max_value = 100.0
	_eval_bar.value = 50.0
	_eval_bar.fill_mode = ProgressBar.FILL_BOTTOM_TO_TOP
	_eval_bar.show_percentage = false
	_eval_bar.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(_eval_bar)

func _build_title_overlay() -> void:
	_title_overlay = ColorRect.new()
	_title_overlay.set_anchors_preset(Control.PRESET_FULL_RECT)
	_title_overlay.color = Color(0.04, 0.04, 0.07, 0.88)
	add_child(_title_overlay)

	var center := CenterContainer.new()
	center.set_anchors_preset(Control.PRESET_FULL_RECT)
	_title_overlay.add_child(center)

	_title_card = PanelContainer.new()
	_title_card.custom_minimum_size = Vector2(540, 440)
	var st := StyleBoxFlat.new()
	st.bg_color = Color(0.08, 0.09, 0.13, 0.96)
	st.border_color = Color(0.88, 0.72, 0.34, 0.92)
	st.set_border_width_all(3)
	st.set_corner_radius_all(12)
	st.content_margin_left = 32
	st.content_margin_right = 32
	st.content_margin_top = 28
	st.content_margin_bottom = 28
	_title_card.add_theme_stylebox_override("panel", st)
	center.add_child(_title_card)

	var vbox := VBoxContainer.new()
	vbox.add_theme_constant_override("separation", 16)
	vbox.alignment = BoxContainer.ALIGNMENT_CENTER
	_title_card.add_child(vbox)

	var title := Label.new()
	title.text = "CHESS 2"
	title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	title.add_theme_font_size_override("font_size", 52)
	title.add_theme_color_override("font_color", Color(0.98, 0.94, 0.84))
	vbox.add_child(title)

	var sub := Label.new()
	sub.text = "ANIME BATTLE CHESS  //  P1 vs CPU"
	sub.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	sub.add_theme_font_size_override("font_size", 18)
	sub.add_theme_color_override("font_color", Color(0.55, 0.84, 1.0))
	vbox.add_child(sub)

	_side_btn = Button.new()
	_side_btn.custom_minimum_size = Vector2(0, 48)
	_side_btn.add_theme_font_size_override("font_size", 20)
	_side_btn.pressed.connect(func():
		GameSettings.set_player_color(1 if GameSettings.player_color == 0 else 0)
	)
	vbox.add_child(_side_btn)

	_diff_btn = Button.new()
	_diff_btn.custom_minimum_size = Vector2(0, 48)
	_diff_btn.add_theme_font_size_override("font_size", 20)
	_diff_btn.pressed.connect(func():
		GameSettings.set_ai_difficulty((GameSettings.ai_difficulty + 1) % 3)
	)
	vbox.add_child(_diff_btn)

	var row := HBoxContainer.new()
	row.add_theme_constant_override("separation", 12)
	vbox.add_child(row)

	_title_lang_btn = Button.new()
	_title_lang_btn.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_title_lang_btn.custom_minimum_size = Vector2(0, 44)
	_title_lang_btn.pressed.connect(func(): GameSettings.toggle_language())
	row.add_child(_title_lang_btn)

	_title_pacing_btn = Button.new()
	_title_pacing_btn.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_title_pacing_btn.custom_minimum_size = Vector2(0, 44)
	_title_pacing_btn.pressed.connect(func(): GameSettings.toggle_pacing())
	row.add_child(_title_pacing_btn)

	_title_narrator_btn = Button.new()
	_title_narrator_btn.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_title_narrator_btn.custom_minimum_size = Vector2(0, 44)
	_title_narrator_btn.pressed.connect(func(): GameSettings.toggle_narrator())
	row.add_child(_title_narrator_btn)

	_start_btn = Button.new()
	_start_btn.custom_minimum_size = Vector2(0, 58)
	_start_btn.add_theme_font_size_override("font_size", 26)
	_start_btn.pressed.connect(func():
		show_title_screen(false)
		start_match_requested.emit()
	)
	vbox.add_child(_start_btn)

	var bottom_row := HBoxContainer.new()
	bottom_row.add_theme_constant_override("separation", 12)
	vbox.add_child(bottom_row)

	_title_book_btn = Button.new()
	_title_book_btn.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_title_book_btn.custom_minimum_size = Vector2(0, 44)
	_title_book_btn.add_theme_font_size_override("font_size", 18)
	_title_book_btn.pressed.connect(func(): playbook_requested.emit())
	bottom_row.add_child(_title_book_btn)

	_replay_op_btn = Button.new()
	_replay_op_btn.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_replay_op_btn.custom_minimum_size = Vector2(0, 44)
	_replay_op_btn.add_theme_font_size_override("font_size", 18)
	_replay_op_btn.pressed.connect(func():
		show_title_screen(false)
		replay_op_requested.emit()
	)
	bottom_row.add_child(_replay_op_btn)

func _build_promotion_overlay() -> void:
	_promo_overlay = ColorRect.new()
	_promo_overlay.set_anchors_preset(Control.PRESET_FULL_RECT)
	_promo_overlay.color = Color(0.02, 0.02, 0.05, 0.78)
	_promo_overlay.visible = false
	add_child(_promo_overlay)

	var center := CenterContainer.new()
	center.set_anchors_preset(Control.PRESET_FULL_RECT)
	_promo_overlay.add_child(center)

	var panel := PanelContainer.new()
	var st := StyleBoxFlat.new()
	st.bg_color = Color(0.07, 0.08, 0.12, 0.96)
	st.border_color = Color(1.0, 0.85, 0.30)
	st.set_border_width_all(3)
	st.set_corner_radius_all(10)
	st.content_margin_left = 24
	st.content_margin_right = 24
	st.content_margin_top = 20
	st.content_margin_bottom = 20
	panel.add_theme_stylebox_override("panel", st)
	center.add_child(panel)

	var vbox := VBoxContainer.new()
	vbox.add_theme_constant_override("separation", 16)
	panel.add_child(vbox)

	var lbl := Label.new()
	lbl.text = "ASCENSION // CHOOSE PROMOTION"
	lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	lbl.add_theme_font_size_override("font_size", 24)
	lbl.add_theme_color_override("font_color", Color(1.0, 0.88, 0.35))
	vbox.add_child(lbl)

	_promo_box = HBoxContainer.new()
	_promo_box.add_theme_constant_override("separation", 16)
	_promo_box.alignment = BoxContainer.ALIGNMENT_CENTER
	vbox.add_child(_promo_box)

func _build_end_overlay() -> void:
	_end_overlay = ColorRect.new()
	_end_overlay.set_anchors_preset(Control.PRESET_FULL_RECT)
	_end_overlay.color = Color(0.02, 0.02, 0.05, 0.82)
	_end_overlay.visible = false
	add_child(_end_overlay)

	var center := CenterContainer.new()
	center.set_anchors_preset(Control.PRESET_FULL_RECT)
	_end_overlay.add_child(center)

	_end_panel = PanelContainer.new()
	_end_panel.custom_minimum_size = Vector2(460, 260)
	var st := StyleBoxFlat.new()
	st.bg_color = Color(0.07, 0.08, 0.12, 0.96)
	st.border_color = Color(0.95, 0.78, 0.32)
	st.set_border_width_all(3)
	st.set_corner_radius_all(12)
	st.content_margin_left = 28
	st.content_margin_right = 28
	st.content_margin_top = 24
	st.content_margin_bottom = 24
	_end_panel.add_theme_stylebox_override("panel", st)
	center.add_child(_end_panel)

	var vbox := VBoxContainer.new()
	vbox.add_theme_constant_override("separation", 16)
	vbox.alignment = BoxContainer.ALIGNMENT_CENTER
	_end_panel.add_child(vbox)

	_end_title = Label.new()
	_end_title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_end_title.add_theme_font_size_override("font_size", 42)
	_end_title.add_theme_color_override("font_color", Color(1.0, 0.88, 0.35))
	vbox.add_child(_end_title)

	_end_subtitle = Label.new()
	_end_subtitle.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_end_subtitle.add_theme_font_size_override("font_size", 20)
	vbox.add_child(_end_subtitle)

	var hbox := HBoxContainer.new()
	hbox.add_theme_constant_override("separation", 14)
	hbox.alignment = BoxContainer.ALIGNMENT_CENTER
	vbox.add_child(hbox)

	_play_again_btn = Button.new()
	_play_again_btn.custom_minimum_size = Vector2(170, 50)
	_play_again_btn.add_theme_font_size_override("font_size", 20)
	_play_again_btn.pressed.connect(func():
		_end_overlay.visible = false
		restart_requested.emit()
	)
	hbox.add_child(_play_again_btn)

	_end_menu_btn = Button.new()
	_end_menu_btn.custom_minimum_size = Vector2(170, 50)
	_end_menu_btn.add_theme_font_size_override("font_size", 20)
	_end_menu_btn.pressed.connect(func():
		_end_overlay.visible = false
		show_title_screen(true)
	)
	hbox.add_child(_end_menu_btn)

func show_title_screen(vis: bool) -> void:
	_title_overlay.visible = vis
	_hud_bar.visible = not vis
	_status_banner.visible = not vis
	if _eval_bar != null:
		_eval_bar.visible = not vis
	if vis:
		_end_overlay.visible = false
		_promo_overlay.visible = false

func show_promotion_picker(moves: Array[ChessTypes.ChessMove]) -> void:
	_pending_promo_moves = moves
	for c in _promo_box.get_children():
		c.queue_free()
	var is_mobile := get_viewport().get_visible_rect().size.x < 760.0
	for mv in moves:
		var btn := Button.new()
		btn.custom_minimum_size = Vector2(74, 96) if is_mobile else Vector2(115, 130)
		var name_txt := GameSettings.pick_text(
			str(ChessTypes.PIECE_NAMES_EN.get(mv.promotion_type, "Queen")),
			str(ChessTypes.PIECE_NAMES_JP.get(mv.promotion_type, "クイーン"))
		)
		btn.text = name_txt
		btn.icon = PieceSpriteFactory.get_texture(mv.promotion_type, mv.piece_color, PieceSpriteFactory.VisualForm.WARRIOR)
		btn.icon_alignment = HORIZONTAL_ALIGNMENT_CENTER
		btn.vertical_icon_alignment = VERTICAL_ALIGNMENT_TOP
		btn.expand_icon = true
		var chosen_mv := mv
		btn.pressed.connect(func():
			_promo_overlay.visible = false
			promotion_chosen.emit(chosen_mv)
		)
		_promo_box.add_child(btn)
	_promo_overlay.visible = true

func update_match_hud(side_to_move: int, tension: int, last_san: String, status_text: String = "", material_diff: int = 0) -> void:
	var is_white := side_to_move == ChessTypes.ColorSide.WHITE
	_turn_label.text = GameSettings.pick_text(
		"WHITE TURN" if is_white else "BLACK TURN",
		"白の番" if is_white else "黒の番"
	)
	if _material_label != null:
		if material_diff > 0:
			_material_label.text = "W +%d" % material_diff
		elif material_diff < 0:
			_material_label.text = "B +%d" % absi(material_diff)
		else:
			_material_label.text = "EVEN"
	if _eval_bar != null:
		var eval_pct := clampf(50.0 + float(material_diff) * 4.5, 5.0, 95.0)
		var tw := create_tween()
		tw.tween_property(_eval_bar, "value", eval_pct, 0.25)
	_tension_bar.value = float(tension)
	_tension_label.text = GameSettings.pick_text("TENSION %d%%" % tension, "テンション %d%%" % tension)
	if not status_text.is_empty():
		_status_banner.text = status_text
	elif not last_san.is_empty():
		_status_banner.text = GameSettings.pick_text("Last Move: %s" % last_san, "直前の手: %s" % last_san)
	else:
		_status_banner.text = ""

func show_match_end(title_en: String, title_jp: String, sub_en: String, sub_jp: String) -> void:
	_end_title.text = GameSettings.pick_text(title_en, title_jp)
	_end_subtitle.text = GameSettings.pick_text(sub_en, sub_jp)
	_end_overlay.visible = true

func show_unlock_toast(play_id: String) -> void:
	var entry := GambitBook.get_entry(play_id)
	if entry.is_empty():
		return
	var title := GameSettings.pick_text(str(entry["name_en"]), str(entry["name_jp"]))
	_unlock_toast_label.text = GameSettings.pick_text("★ SECRET PLAY UNLOCKED: %s" % title, "★ 秘伝演出 解放: %s" % title)
	_unlock_toast.visible = true
	_unlock_toast.modulate = Color(1, 1, 1, 1)
	var tw := create_tween()
	tw.tween_interval(3.0)
	tw.tween_property(_unlock_toast, "modulate:a", 0.0, 0.4)
	tw.tween_callback(func(): _unlock_toast.visible = false)

func _apply_responsive_layout() -> void:
	var sz := get_viewport().get_visible_rect().size
	var is_mobile := sz.x < 760.0 or sz.y > sz.x
	if _hud_bar != null:
		_hud_bar.anchor_bottom = 0.145 if is_mobile else 0.125
	if _status_banner != null:
		_status_banner.anchor_left = 0.05 if is_mobile else 0.25
		_status_banner.anchor_right = 0.95 if is_mobile else 0.75
		_status_banner.anchor_top = 0.155 if is_mobile else 0.135
		_status_banner.anchor_bottom = 0.205 if is_mobile else 0.185
	if _unlock_toast != null:
		_unlock_toast.anchor_left = 0.05 if is_mobile else 0.28
		_unlock_toast.anchor_right = 0.95 if is_mobile else 0.72
		_unlock_toast.anchor_top = 0.21 if is_mobile else 0.185
		_unlock_toast.anchor_bottom = 0.28 if is_mobile else 0.25
	if _title_card != null:
		var w := minf(sz.x - 32.0, 540.0)
		_title_card.custom_minimum_size = Vector2(maxf(w, 300.0), 420.0)
	if _end_panel != null:
		var ew := minf(sz.x - 32.0, 460.0)
		_end_panel.custom_minimum_size = Vector2(maxf(ew, 280.0), 250.0)

func _refresh_all_labels() -> void:
	_lang_btn.text = "JP / 日本語" if GameSettings.language == "jp" else "EN / English"
	_pacing_btn.text = GameSettings.pick_text(
		"DRAMA" if GameSettings.pacing == GameSettings.Pacing.FULL_DRAMA else "SNAPPY",
		"演出フル" if GameSettings.pacing == GameSettings.Pacing.FULL_DRAMA else "高速演出"
	)
	_narrator_btn.text = GameSettings.pick_text(
		"NARR: ON" if GameSettings.narrator_enabled else "NARR: OFF",
		"語り: ON" if GameSettings.narrator_enabled else "語り: OFF"
	)
	_mute_btn.text = GameSettings.pick_text("MUTED" if GameSettings.muted else "SFX ON", "消音" if GameSettings.muted else "音ON")
	_undo_btn.text = GameSettings.pick_text("UNDO", "戻す")
	_book_btn.text = GameSettings.pick_text("PLAYBOOK", "秘伝書")
	_menu_btn.text = GameSettings.pick_text("MENU", "メニュー")

	var side_en := "Side: WHITE (First)" if GameSettings.player_color == 0 else "Side: BLACK (Second)"
	var side_jp := "手番: 白（先手）" if GameSettings.player_color == 0 else "手番: 黒（後手）"
	_side_btn.text = GameSettings.pick_text(side_en, side_jp)

	var diff_en: String = ["AI: Casual", "AI: Tactical", "AI: Shonen Master"][GameSettings.ai_difficulty]
	var diff_jp: String = ["CPU: カジュアル", "CPU: タクティカル", "CPU: 少年マスター"][GameSettings.ai_difficulty]
	_diff_btn.text = GameSettings.pick_text(diff_en, diff_jp)

	_title_lang_btn.text = _lang_btn.text
	_title_pacing_btn.text = _pacing_btn.text
	_title_narrator_btn.text = _narrator_btn.text
	_start_btn.text = GameSettings.pick_text("START BATTLE", "対局開始")
	_title_book_btn.text = GameSettings.pick_text("PLAYBOOK", "秘伝書")
	_replay_op_btn.text = GameSettings.pick_text("REPLAY OP", "OP再生")
	_play_again_btn.text = GameSettings.pick_text("REMATCH", "再戦")
	_end_menu_btn.text = GameSettings.pick_text("TITLE MENU", "タイトルへ")
