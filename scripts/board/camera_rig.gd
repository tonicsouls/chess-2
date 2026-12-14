class_name CameraRig
extends Node3D

var camera: Camera3D
var _neutral_pos := Vector3(0.0, 7.4, 8.4)
var _neutral_look := Vector3(0.0, 0.0, 0.25)
var _neutral_fov := 38.0

var _target_pos := Vector3(0.0, 7.4, 8.4)
var _target_look := Vector3(0.0, 0.0, 0.25)
var _target_roll_deg: float = 0.0
var _target_fov: float = 38.0

var _current_look := Vector3(0.0, 0.0, 0.3)
var _current_roll_deg: float = 0.0
var _lerp_speed: float = 7.5

var _shake_time: float = 0.0
var _shake_duration: float = 0.01
var _shake_intensity: float = 0.0
var _player_is_white: bool = true

func _ready() -> void:
	camera = Camera3D.new()
	camera.fov = _neutral_fov
	camera.near = 0.1
	camera.far = 100.0
	add_child(camera)
	get_viewport().size_changed.connect(_on_viewport_resized)
	set_orientation(true, true)

func _on_viewport_resized() -> void:
	set_orientation(_player_is_white, false)

func _is_portrait() -> bool:
	var sz := get_viewport().get_visible_rect().size
	return sz.y > sz.x

func set_orientation(player_is_white: bool, snap: bool = false) -> void:
	_player_is_white = player_is_white
	var portrait := _is_portrait()
	var z_sign := 1.0 if player_is_white else -1.0
	if portrait:
		# Pull back cleanly so the entire 8x8 board fits edge-to-edge on vertical phone screens
		_neutral_pos = Vector3(0.0, 12.2, 10.6 * z_sign)
		_neutral_look = Vector3(0.0, 0.0, 0.2 * z_sign)
		_neutral_fov = 44.0
	else:
		_neutral_pos = Vector3(0.0, 7.4, 8.4 * z_sign)
		_neutral_look = Vector3(0.0, 0.0, 0.25 * z_sign)
		_neutral_fov = 38.0

	_target_pos = _neutral_pos
	_target_look = _neutral_look
	_target_roll_deg = 0.0
	_target_fov = _neutral_fov

	if snap and camera != null:
		camera.global_position = _neutral_pos
		_current_look = _neutral_look
		camera.look_at(_current_look, Vector3.UP)
		camera.fov = _neutral_fov

func reset_to_neutral(speed: float = 7.5) -> void:
	_lerp_speed = speed
	_target_pos = _neutral_pos
	_target_look = _neutral_look
	_target_roll_deg = 0.0
	_target_fov = _neutral_fov

func whip_pan_to(target_world: Vector3, distance: float = 3.2, height: float = 1.65, dutch_deg: float = 12.0, fov: float = 36.0, speed: float = 14.0) -> void:
	_lerp_speed = speed
	var z_sign := 1.0 if _player_is_white else -1.0
	var side_offset := 1.15 if dutch_deg >= 0.0 else -1.15
	_target_look = target_world + Vector3(0.0, 0.55, 0.0)
	_target_pos = target_world + Vector3(side_offset, height, distance * z_sign)
	_target_roll_deg = dutch_deg
	_target_fov = fov

func dramatic_closeup(target_world: Vector3, dutch_deg: float = -16.0) -> void:
	whip_pan_to(target_world, 2.5, 1.35, dutch_deg, 32.0, 9.5)

func dialogue_closeup(speaker_world: Vector3, is_white_speaker: bool = true) -> void:
	var dutch := 7.0 if is_white_speaker else -7.0
	var z_sign := 1.0 if _player_is_white else -1.0
	var side := 0.55 if is_white_speaker else -0.55
	_lerp_speed = 11.0
	_target_look = speaker_world + Vector3(0.0, 0.58, 0.0)
	_target_pos = speaker_world + Vector3(side, 1.05, 1.85 * z_sign)
	_target_roll_deg = dutch
	_target_fov = 26.0

func pan_along_action(start_w: Vector3, end_w: Vector3, side_sign: float = 1.0, dutch_deg: float = 10.0) -> void:
	var dir := end_w - start_w
	dir.y = 0.0
	if dir.length() < 0.05:
		dir = Vector3(0.0, 0.0, -1.0)
	dir = dir.normalized()
	var perp := Vector3(-dir.z, 0.0, dir.x) * side_sign
	var mid := start_w.lerp(end_w, 0.55)
	_lerp_speed = 6.5
	_target_look = mid + Vector3(0.0, 0.55, 0.0)
	_target_pos = mid + perp * 3.1 - dir * 1.4 + Vector3(0.0, 1.85, 0.0)
	_target_roll_deg = dutch_deg
	_target_fov = 35.0

func orbit_showcase(angle_rad: float, radius: float = 7.6, height: float = 3.2, dutch_deg: float = 6.0, fov: float = 38.0) -> void:
	_lerp_speed = 6.5
	_target_look = Vector3(0.0, 0.45, 0.0)
	_target_pos = Vector3(sin(angle_rad) * radius, height, cos(angle_rad) * radius)
	_target_roll_deg = dutch_deg
	_target_fov = fov

func shake(intensity: float = 0.22, duration: float = 0.24) -> void:
	_shake_intensity = maxf(_shake_intensity, intensity)
	_shake_duration = maxf(duration, 0.01)
	_shake_time = _shake_duration

func _process(delta: float) -> void:
	if camera == null:
		return
	var w := minf(delta * _lerp_speed, 1.0)
	camera.global_position = camera.global_position.lerp(_target_pos, w)
	_current_look = _current_look.lerp(_target_look, w)
	_current_roll_deg = lerpf(_current_roll_deg, _target_roll_deg, w)
	camera.fov = lerpf(camera.fov, _target_fov, w)

	var shake_offset := Vector3.ZERO
	if _shake_time > 0.0:
		_shake_time = maxf(_shake_time - delta, 0.0)
		var decay := _shake_time / _shake_duration
		shake_offset = Vector3(
			randf_range(-1.0, 1.0),
			randf_range(-1.0, 1.0),
			randf_range(-0.5, 0.5)
		) * _shake_intensity * decay
		if _shake_time <= 0.0:
			_shake_intensity = 0.0

	var base_pos := camera.global_position
	camera.global_position = base_pos + shake_offset
	camera.look_at(_current_look + shake_offset * 0.3, Vector3.UP)
	if absf(_current_roll_deg) > 0.05:
		camera.rotate_object_local(Vector3.FORWARD, deg_to_rad(_current_roll_deg))
	camera.global_position = base_pos
