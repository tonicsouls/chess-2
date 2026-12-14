class_name ScreenFXController
extends CanvasLayer

const SCREEN_SHADER := preload("res://shaders/screen_fx.gdshader")

var _fx_rect: ColorRect
var _mat: ShaderMaterial
var _fade_rect: ColorRect
var _kanji_label: Label

func _ready() -> void:
	layer = 5

	_fx_rect = ColorRect.new()
	_fx_rect.set_anchors_preset(Control.PRESET_FULL_RECT)
	_fx_rect.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_mat = ShaderMaterial.new()
	_mat.shader = SCREEN_SHADER
	_fx_rect.material = _mat
	add_child(_fx_rect)

	_fade_rect = ColorRect.new()
	_fade_rect.set_anchors_preset(Control.PRESET_FULL_RECT)
	_fade_rect.color = Color(0.0, 0.0, 0.0, 0.0)
	_fade_rect.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(_fade_rect)

	_kanji_label = Label.new()
	_kanji_label.set_anchors_preset(Control.PRESET_CENTER)
	_kanji_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_kanji_label.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	_kanji_label.add_theme_font_size_override("font_size", 148)
	_kanji_label.add_theme_color_override("font_outline_color", Color(0.02, 0.02, 0.02, 1.0))
	_kanji_label.add_theme_constant_override("outline_size", 14)
	_kanji_label.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_kanji_label.visible = false
	add_child(_kanji_label)

func trigger_impact_frame(duration: float = 0.095, invert: bool = false) -> void:
	if _mat == null:
		return
	_mat.set_shader_parameter("invert_impact", 1.0 if invert else 0.0)
	_mat.set_shader_parameter("impact_flash", 1.0)
	var tw := create_tween()
	tw.tween_interval(duration)
	tw.tween_callback(func(): _mat.set_shader_parameter("impact_flash", 0.0))

func set_chromatic(val: float) -> void:
	if _mat != null:
		_mat.set_shader_parameter("chromatic_strength", clampf(val, 0.0, 1.0))

func set_speed_lines(val: float) -> void:
	if _mat != null:
		_mat.set_shader_parameter("speed_lines", clampf(val, 0.0, 1.0))

func set_vignette(val: float) -> void:
	if _mat != null:
		_mat.set_shader_parameter("vignette_strength", clampf(val, 0.0, 1.0))

func flash_kanji(kanji_text: String, col: Color, duration: float = 0.45) -> void:
	_kanji_label.text = kanji_text
	_kanji_label.add_theme_color_override("font_color", col)
	_kanji_label.visible = true
	_kanji_label.modulate = Color(1, 1, 1, 1)
	_kanji_label.scale = Vector2(1.45, 1.45)
	_kanji_label.pivot_offset = _kanji_label.size * 0.5
	var tw := create_tween()
	tw.tween_property(_kanji_label, "scale", Vector2(1.0, 1.0), 0.10).set_trans(Tween.TRANS_BACK)
	tw.tween_interval(maxf(duration - 0.18, 0.05))
	tw.tween_property(_kanji_label, "modulate:a", 0.0, 0.12)
	tw.tween_callback(func(): _kanji_label.visible = false)

func fade_to_black(duration: float = 0.20) -> void:
	if _fade_rect == null:
		return
	var tw := create_tween()
	tw.tween_property(_fade_rect, "color:a", 1.0, maxf(duration, 0.02))
	await tw.finished

func fade_from_black(duration: float = 0.24) -> void:
	if _fade_rect == null:
		return
	var tw := create_tween()
	tw.tween_property(_fade_rect, "color:a", 0.0, maxf(duration, 0.02))
	await tw.finished

func set_blackout_alpha(val: float) -> void:
	if _fade_rect != null:
		_fade_rect.color.a = clampf(val, 0.0, 1.0)

func clear_all() -> void:
	if _mat != null:
		_mat.set_shader_parameter("impact_flash", 0.0)
		_mat.set_shader_parameter("chromatic_strength", 0.0)
		_mat.set_shader_parameter("speed_lines", 0.0)
		_mat.set_shader_parameter("vignette_strength", 0.0)
	if _fade_rect != null:
		_fade_rect.color.a = 0.0
	if _kanji_label != null:
		_kanji_label.visible = false
