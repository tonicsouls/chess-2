class_name GambitBookModal
extends CanvasLayer

const GambitBook := preload("res://scripts/dialogue/gambit_book_db.gd")

signal closed

var _backdrop: ColorRect
var _margin: MarginContainer
var _title_lbl: Label
var _progress_lbl: Label
var _list_box: VBoxContainer
var _close_btn: Button

func _ready() -> void:
	layer = 20
	_build_ui()
	visible = false
	if GameSettings.instance != null:
		GameSettings.instance.language_changed.connect(func(_l): _rebuild_entries())
	get_viewport().size_changed.connect(_apply_responsive_layout)
	_apply_responsive_layout()

func _apply_responsive_layout() -> void:
	if _margin == null:
		return
	var sz := get_viewport().get_visible_rect().size
	var is_mobile := sz.x < 760.0 or sz.y > sz.x
	var pad := 14 if is_mobile else 64
	var vpad := 18 if is_mobile else 40
	_margin.add_theme_constant_override("margin_left", pad)
	_margin.add_theme_constant_override("margin_right", pad)
	_margin.add_theme_constant_override("margin_top", vpad)
	_margin.add_theme_constant_override("margin_bottom", vpad)
	_title_lbl.add_theme_font_size_override("font_size", 22 if is_mobile else 32)

func _build_ui() -> void:
	_backdrop = ColorRect.new()
	_backdrop.set_anchors_preset(Control.PRESET_FULL_RECT)
	_backdrop.color = Color(0.0, 0.0, 0.0, 0.88)
	add_child(_backdrop)

	_margin = MarginContainer.new()
	_margin.set_anchors_preset(Control.PRESET_FULL_RECT)
	_margin.add_theme_constant_override("margin_left", 64)
	_margin.add_theme_constant_override("margin_right", 64)
	_margin.add_theme_constant_override("margin_top", 40)
	_margin.add_theme_constant_override("margin_bottom", 40)
	_backdrop.add_child(_margin)

	var panel := PanelContainer.new()
	var st := StyleBoxFlat.new()
	st.bg_color = Color(0.06, 0.06, 0.09, 0.98)
	st.border_color = Color(0.92, 0.76, 0.34, 0.95)
	st.set_border_width_all(3)
	st.set_corner_radius_all(12)
	st.content_margin_left = 24
	st.content_margin_right = 24
	st.content_margin_top = 20
	st.content_margin_bottom = 20
	panel.add_theme_stylebox_override("panel", st)
	_margin.add_child(panel)

	var vbox := VBoxContainer.new()
	vbox.add_theme_constant_override("separation", 14)
	panel.add_child(vbox)

	var header := HBoxContainer.new()
	header.add_theme_constant_override("separation", 16)
	vbox.add_child(header)

	_title_lbl = Label.new()
	_title_lbl.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_title_lbl.add_theme_font_size_override("font_size", 32)
	_title_lbl.add_theme_color_override("font_color", Color(0.98, 0.92, 0.72))
	header.add_child(_title_lbl)

	_progress_lbl = Label.new()
	_progress_lbl.add_theme_font_size_override("font_size", 20)
	_progress_lbl.add_theme_color_override("font_color", Color(0.45, 0.88, 1.0))
	header.add_child(_progress_lbl)

	_close_btn = Button.new()
	_close_btn.custom_minimum_size = Vector2(110, 44)
	_close_btn.add_theme_font_size_override("font_size", 18)
	_close_btn.pressed.connect(func():
		visible = false
		closed.emit()
	)
	header.add_child(_close_btn)

	var scroll := ScrollContainer.new()
	scroll.size_flags_vertical = Control.SIZE_EXPAND_FILL
	scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	vbox.add_child(scroll)

	_list_box = VBoxContainer.new()
	_list_box.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_list_box.add_theme_constant_override("separation", 10)
	scroll.add_child(_list_box)

func open_book() -> void:
	_rebuild_entries()
	visible = true

func _rebuild_entries() -> void:
	if _list_box == null:
		return
	for c in _list_box.get_children():
		c.queue_free()

	var entries := GambitBook.get_all_entries()
	var unlocked_count := 0
	for e in entries:
		if GameSettings.is_play_unlocked(str(e["id"])):
			unlocked_count += 1

	_title_lbl.text = GameSettings.pick_text("PLAYBOOK // SECRET CUTSCENES & GAMBITS", "秘伝書 // シークレット演出＆定跡")
	_progress_lbl.text = GameSettings.pick_text("UNLOCKED: %d / %d" % [unlocked_count, entries.size()], "解放済み: %d / %d" % [unlocked_count, entries.size()])
	_close_btn.text = GameSettings.pick_text("CLOSE", "閉じる")

	for e in entries:
		var play_id: String = str(e["id"])
		var is_unlocked := GameSettings.is_play_unlocked(play_id)

		var card := PanelContainer.new()
		var cst := StyleBoxFlat.new()
		cst.bg_color = Color(0.11, 0.12, 0.17, 0.95) if is_unlocked else Color(0.07, 0.07, 0.10, 0.88)
		cst.border_color = Color(0.95, 0.80, 0.32, 0.92) if is_unlocked else Color(0.32, 0.34, 0.42, 0.65)
		cst.set_border_width_all(2)
		cst.set_corner_radius_all(8)
		cst.content_margin_left = 16
		cst.content_margin_right = 16
		cst.content_margin_top = 10
		cst.content_margin_bottom = 10
		card.add_theme_stylebox_override("panel", cst)
		_list_box.add_child(card)

		var row := HBoxContainer.new()
		row.add_theme_constant_override("separation", 16)
		card.add_child(row)

		var kanji := Label.new()
		kanji.custom_minimum_size = Vector2(96, 0)
		kanji.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		kanji.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
		kanji.text = str(e["kanji"]) if is_unlocked else "？"
		kanji.add_theme_font_size_override("font_size", 28)
		kanji.add_theme_color_override("font_color", Color(1.0, 0.86, 0.32) if is_unlocked else Color(0.45, 0.47, 0.55))
		row.add_child(kanji)

		var info := VBoxContainer.new()
		info.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		info.add_theme_constant_override("separation", 4)
		row.add_child(info)

		var top_line := HBoxContainer.new()
		info.add_child(top_line)

		var name_lbl := Label.new()
		name_lbl.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		name_lbl.text = GameSettings.pick_text(str(e["name_en"]), str(e["name_jp"]))
		name_lbl.add_theme_font_size_override("font_size", 21)
		name_lbl.add_theme_color_override("font_color", Color(0.98, 0.96, 0.90) if is_unlocked else Color(0.76, 0.78, 0.85))
		top_line.add_child(name_lbl)

		var badge := Label.new()
		badge.text = GameSettings.pick_text("UNLOCKED ★" if is_unlocked else "LOCKED", "解放済み ★" if is_unlocked else "未解放")
		badge.add_theme_font_size_override("font_size", 16)
		badge.add_theme_color_override("font_color", Color(1.0, 0.86, 0.32) if is_unlocked else Color(0.55, 0.58, 0.66))
		top_line.add_child(badge)

		var how_lbl := Label.new()
		how_lbl.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		how_lbl.text = GameSettings.pick_text("How to Trigger: " + str(e["how_en"]), "発動条件: " + str(e["how_jp"]))
		how_lbl.add_theme_font_size_override("font_size", 16)
		how_lbl.add_theme_color_override("font_color", Color(0.48, 0.88, 1.0))
		info.add_child(how_lbl)

		if is_unlocked:
			var lore_lbl := Label.new()
			lore_lbl.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
			lore_lbl.text = GameSettings.pick_text(str(e["lore_en"]), str(e["lore_jp"]))
			lore_lbl.add_theme_font_size_override("font_size", 15)
			lore_lbl.add_theme_color_override("font_color", Color(0.84, 0.84, 0.88))
			info.add_child(lore_lbl)
