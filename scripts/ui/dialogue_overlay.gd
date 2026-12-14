class_name DialogueOverlay
extends CanvasLayer

signal skip_pressed

var _root: Control
var _narrator_kanji: Label
var _cutin_panel: PanelContainer
var _portrait_rect: TextureRect
var _speaker_name: Label
var _speaker_title: Label
var _caption_panel: PanelContainer
var _caption_label: RichTextLabel
var _skip_btn: Button
var _flashback_overlay: ColorRect
var _fb_portrait: TextureRect
var _fb_header: Label
var _fb_caption: Label

var _skipped: bool = false

func _ready() -> void:
	layer = 12
	_build_ui()
	hide_all()
	if GameSettings.instance != null:
		GameSettings.instance.language_changed.connect(_on_lang_changed)
	get_viewport().size_changed.connect(_apply_responsive_layout)
	_apply_responsive_layout()

func _apply_responsive_layout() -> void:
	var sz := get_viewport().get_visible_rect().size
	var is_mobile := sz.x < 760.0 or sz.y > sz.x
	if is_mobile:
		_cutin_panel.anchor_left = 0.04
		_cutin_panel.anchor_right = 0.96
		_cutin_panel.anchor_top = 0.56
		_cutin_panel.anchor_bottom = 0.71
		_caption_panel.anchor_left = 0.04
		_caption_panel.anchor_right = 0.96
		_caption_panel.anchor_top = 0.73
		_caption_panel.anchor_bottom = 0.89
		_skip_btn.anchor_left = 0.60
		_skip_btn.anchor_right = 0.96
		_skip_btn.anchor_top = 0.905
		_skip_btn.anchor_bottom = 0.98
		_caption_label.add_theme_font_size_override("normal_font_size", 18)
	else:
		_cutin_panel.anchor_left = 0.04
		_cutin_panel.anchor_right = 0.42
		_cutin_panel.anchor_top = 0.60
		_cutin_panel.anchor_bottom = 0.77
		_caption_panel.anchor_left = 0.06
		_caption_panel.anchor_right = 0.82
		_caption_panel.anchor_top = 0.79
		_caption_panel.anchor_bottom = 0.95
		_skip_btn.anchor_left = 0.84
		_skip_btn.anchor_right = 0.97
		_skip_btn.anchor_top = 0.82
		_skip_btn.anchor_bottom = 0.93
		_caption_label.add_theme_font_size_override("normal_font_size", 22)

func _build_ui() -> void:
	_root = Control.new()
	_root.set_anchors_preset(Control.PRESET_FULL_RECT)
	_root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(_root)

	# JJK Narrator Top-Center Kanji Stamp
	_narrator_kanji = Label.new()
	_narrator_kanji.set_anchors_preset(Control.PRESET_CENTER_TOP)
	_narrator_kanji.position = Vector2(-220, 68)
	_narrator_kanji.custom_minimum_size = Vector2(440, 68)
	_narrator_kanji.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_narrator_kanji.add_theme_font_size_override("font_size", 42)
	_narrator_kanji.add_theme_color_override("font_color", Color(0.96, 0.90, 0.68))
	_narrator_kanji.add_theme_color_override("font_outline_color", Color(0.02, 0.02, 0.04))
	_narrator_kanji.add_theme_constant_override("outline_size", 8)
	_narrator_kanji.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_root.add_child(_narrator_kanji)

	# Piece Monologue Cut-In Card (Left-Lower above captions)
	_cutin_panel = PanelContainer.new()
	_cutin_panel.anchor_left = 0.04
	_cutin_panel.anchor_right = 0.42
	_cutin_panel.anchor_top = 0.60
	_cutin_panel.anchor_bottom = 0.77
	_cutin_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var cutin_style := StyleBoxFlat.new()
	cutin_style.bg_color = Color(0.06, 0.07, 0.11, 0.92)
	cutin_style.border_color = Color(0.95, 0.78, 0.30, 0.95)
	cutin_style.set_border_width_all(3)
	cutin_style.set_corner_radius_all(6)
	cutin_style.content_margin_left = 12
	cutin_style.content_margin_right = 12
	cutin_style.content_margin_top = 8
	cutin_style.content_margin_bottom = 8
	_cutin_panel.add_theme_stylebox_override("panel", cutin_style)
	_root.add_child(_cutin_panel)

	var hbox := HBoxContainer.new()
	hbox.add_theme_constant_override("separation", 12)
	_cutin_panel.add_child(hbox)

	_portrait_rect = TextureRect.new()
	_portrait_rect.custom_minimum_size = Vector2(100, 100)
	_portrait_rect.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	_portrait_rect.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	hbox.add_child(_portrait_rect)

	var vbox := VBoxContainer.new()
	vbox.alignment = BoxContainer.ALIGNMENT_CENTER
	hbox.add_child(vbox)

	_speaker_name = Label.new()
	_speaker_name.add_theme_font_size_override("font_size", 24)
	_speaker_name.add_theme_color_override("font_color", Color(1.0, 0.96, 0.85))
	vbox.add_child(_speaker_name)

	_speaker_title = Label.new()
	_speaker_title.add_theme_font_size_override("font_size", 14)
	_speaker_title.add_theme_color_override("font_color", Color(0.55, 0.85, 1.0))
	vbox.add_child(_speaker_title)

	# Bottom Caption Box (Shared by JJK Narrator & Piece Monologues)
	_caption_panel = PanelContainer.new()
	_caption_panel.anchor_left = 0.06
	_caption_panel.anchor_right = 0.82
	_caption_panel.anchor_top = 0.79
	_caption_panel.anchor_bottom = 0.95
	_caption_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var cap_style := StyleBoxFlat.new()
	cap_style.bg_color = Color(0.03, 0.04, 0.06, 0.92)
	cap_style.border_color = Color(0.82, 0.74, 0.52, 0.85)
	cap_style.set_border_width_all(2)
	cap_style.set_corner_radius_all(8)
	cap_style.content_margin_left = 20
	cap_style.content_margin_right = 20
	cap_style.content_margin_top = 12
	cap_style.content_margin_bottom = 12
	_caption_panel.add_theme_stylebox_override("panel", cap_style)
	_root.add_child(_caption_panel)

	_caption_label = RichTextLabel.new()
	_caption_label.bbcode_enabled = true
	_caption_label.fit_content = false
	_caption_label.scroll_active = false
	_caption_label.add_theme_font_size_override("normal_font_size", 22)
	_caption_label.add_theme_color_override("default_color", Color(0.96, 0.96, 0.98))
	_caption_label.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_caption_panel.add_child(_caption_label)

	# Tap-on-caption to skip shortcut (mobile friendly!)
	_caption_panel.mouse_filter = Control.MOUSE_FILTER_STOP
	_caption_panel.gui_input.connect(func(ev: InputEvent):
		if ev is InputEventMouseButton and ev.pressed:
			skip_current()
			skip_pressed.emit()
	)

	# Rare Sepia Anime Flashback Memory Overlay
	_flashback_overlay = ColorRect.new()
	_flashback_overlay.set_anchors_preset(Control.PRESET_FULL_RECT)
	_flashback_overlay.color = Color(0.14, 0.11, 0.07, 0.86)
	_flashback_overlay.visible = false
	_flashback_overlay.gui_input.connect(func(ev: InputEvent):
		if ev is InputEventMouseButton and ev.pressed:
			skip_current()
			skip_pressed.emit()
	)
	_root.add_child(_flashback_overlay)

	var fb_center := CenterContainer.new()
	fb_center.set_anchors_preset(Control.PRESET_FULL_RECT)
	fb_center.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_flashback_overlay.add_child(fb_center)

	var fb_vbox := VBoxContainer.new()
	fb_vbox.alignment = BoxContainer.ALIGNMENT_CENTER
	fb_vbox.add_theme_constant_override("separation", 12)
	fb_vbox.mouse_filter = Control.MOUSE_FILTER_IGNORE
	fb_center.add_child(fb_vbox)

	_fb_header = Label.new()
	_fb_header.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_fb_header.add_theme_font_size_override("font_size", 22)
	_fb_header.add_theme_color_override("font_color", Color(0.95, 0.84, 0.60))
	fb_vbox.add_child(_fb_header)

	_fb_portrait = TextureRect.new()
	_fb_portrait.custom_minimum_size = Vector2(210, 210)
	_fb_portrait.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	_fb_portrait.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	_fb_portrait.modulate = Color(1.0, 0.88, 0.68, 0.88)
	fb_vbox.add_child(_fb_portrait)

	_fb_caption = Label.new()
	_fb_caption.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_fb_caption.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	_fb_caption.custom_minimum_size = Vector2(560, 64)
	_fb_caption.add_theme_font_size_override("font_size", 24)
	_fb_caption.add_theme_color_override("font_color", Color(0.98, 0.94, 0.84))
	fb_vbox.add_child(_fb_caption)

	# Large Touch-Friendly Skip / Fast-Forward Button
	_skip_btn = Button.new()
	_skip_btn.anchor_left = 0.84
	_skip_btn.anchor_right = 0.97
	_skip_btn.anchor_top = 0.82
	_skip_btn.anchor_bottom = 0.93
	_skip_btn.add_theme_font_size_override("font_size", 20)
	_skip_btn.pressed.connect(func():
		skip_current()
		skip_pressed.emit()
	)
	_update_skip_label()
	_root.add_child(_skip_btn)

func _on_lang_changed(_lang: String) -> void:
	_update_skip_label()

func _update_skip_label() -> void:
	if _skip_btn != null:
		_skip_btn.text = GameSettings.pick_text("SKIP >>", "スキップ >>")

func set_skip_visible(vis: bool) -> void:
	if _skip_btn != null:
		_skip_btn.visible = vis

func skip_current() -> void:
	_skipped = true

func hide_all() -> void:
	_narrator_kanji.visible = false
	_cutin_panel.visible = false
	_caption_panel.visible = false
	_flashback_overlay.visible = false
	_skip_btn.visible = false

func show_flashback(ally_type: int, ally_color: int, text_en: String, text_jp: String, hold_duration: float = 1.25) -> void:
	_skipped = false
	_flashback_overlay.visible = true
	_skip_btn.visible = true
	_fb_header.text = GameSettings.pick_text("MEMORY  //  追憶", "追憶  //  MEMORY")
	_fb_portrait.texture = PieceSpriteFactory.get_texture(ally_type, ally_color, PieceSpriteFactory.VisualForm.WARRIOR)
	_fb_caption.text = GameSettings.pick_text(text_en, text_jp)
	_flashback_overlay.modulate = Color(1, 1, 1, 0)
	var tw := create_tween()
	tw.tween_property(_flashback_overlay, "modulate:a", 1.0, 0.16)
	var elapsed := 0.0
	while elapsed < hold_duration and not _skipped:
		await get_tree().process_frame
		elapsed += get_process_delta_time()
	_flashback_overlay.visible = false

func show_narrator(entry: Dictionary, hold_duration: float) -> void:
	_skipped = false
	_cutin_panel.visible = false
	_narrator_kanji.text = str(entry.get("kanji", ""))
	_narrator_kanji.visible = not _narrator_kanji.text.is_empty()
	_caption_panel.visible = true
	_skip_btn.visible = true

	var prefix := GameSettings.pick_text("[color=#e8cf7a][b]NARRATOR[/b][/color]  ", "[color=#e8cf7a][b]ナレーション[/b][/color]  ")
	var body := GameSettings.pick_text(str(entry.get("en", "")), str(entry.get("jp", "")))
	await _typewrite_caption(prefix, body, ChessTypes.PieceType.NONE, true, hold_duration)

	_narrator_kanji.visible = false
	_caption_panel.visible = false

func show_monologue(ptype: int, pcolor: int, entry: Dictionary, hold_duration: float) -> void:
	_skipped = false
	_narrator_kanji.visible = false
	_cutin_panel.visible = true
	_caption_panel.visible = true
	_skip_btn.visible = true

	var style := _cutin_panel.get_theme_stylebox("panel") as StyleBoxFlat
	if style != null:
		style.border_color = Color(0.35, 0.88, 1.0, 0.98) if pcolor == ChessTypes.ColorSide.WHITE else Color(1.0, 0.28, 0.42, 0.98)

	# Punchy anime cut-in pop animation
	_cutin_panel.scale = Vector2(0.86, 0.86)
	_cutin_panel.modulate = Color(1, 1, 1, 0.0)
	var tw := create_tween().set_parallel(true)
	tw.tween_property(_cutin_panel, "scale", Vector2.ONE, 0.14).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	tw.tween_property(_cutin_panel, "modulate:a", 1.0, 0.10)

	_portrait_rect.texture = PieceSpriteFactory.get_texture(ptype, pcolor, PieceSpriteFactory.VisualForm.WARRIOR)
	_speaker_name.text = GameSettings.pick_text(str(entry.get("name_en", "")), str(entry.get("name_jp", "")))
	_speaker_title.text = GameSettings.pick_text(str(entry.get("title_en", "")), str(entry.get("title_jp", "")))

	var col_hex := "#5cd4ff" if pcolor == ChessTypes.ColorSide.WHITE else "#ff4d6a"
	var prefix := "[color=%s][b]%s:[/b][/color]  " % [col_hex, _speaker_name.text]
	var body := GameSettings.pick_text(str(entry.get("en", "")), str(entry.get("jp", "")))
	await _typewrite_caption(prefix, body, ptype, false, hold_duration)

	_cutin_panel.visible = false
	_caption_panel.visible = false

func _typewrite_caption(prefix: String, body: String, ptype: int, is_narrator: bool, hold_duration: float) -> void:
	var full_text := prefix + body
	var total_chars := body.length()
	var char_delay := 0.022 if is_narrator else 0.018
	var blip_counter := 0

	for i in range(1, total_chars + 1):
		if _skipped:
			break
		_caption_label.text = prefix + body.substr(0, i)
		blip_counter += 1
		if blip_counter >= 3:
			blip_counter = 0
			AudioManager.play_voice_blip(ptype, is_narrator)
		var t := 0.0
		while t < char_delay and not _skipped:
			await get_tree().process_frame
			t += get_process_delta_time()

	_caption_label.text = full_text
	var wait := 0.0
	while wait < hold_duration and not _skipped:
		await get_tree().process_frame
		wait += get_process_delta_time()
