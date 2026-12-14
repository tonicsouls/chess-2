class_name ChessPiece3D
extends Node3D

const AURA_SHADER := preload("res://shaders/piece_aura.gdshader")

var piece_id: int = -1
var piece_type: int = ChessTypes.PieceType.PAWN
var piece_color: int = ChessTypes.ColorSide.WHITE
var board_sq: Vector2i = Vector2i.ZERO
var current_form: int = PieceSpriteFactory.VisualForm.CLASSIC

var _mesh_instance: MeshInstance3D
var _shader_mat: ShaderMaterial
var _base_scale := Vector3.ONE
var _idle_time: float = 0.0
var _is_hovered: bool = false
var _is_selected: bool = false
var _is_animating: bool = false
var _tension_aura: float = 0.0
var _desperate: bool = false

func setup(p_data: ChessTypes.PieceData, sq: Vector2i) -> void:
	piece_id = p_data.id
	piece_type = p_data.type
	piece_color = p_data.color
	board_sq = sq
	_idle_time = randf() * TAU

	_mesh_instance = MeshInstance3D.new()
	var quad := QuadMesh.new()
	quad.size = Vector2(0.95, 0.95)
	_mesh_instance.mesh = quad
	_mesh_instance.position = Vector3(0.0, 0.50, 0.0)

	_shader_mat = ShaderMaterial.new()
	_shader_mat.shader = AURA_SHADER
	_shader_mat.set_shader_parameter("aura_color", get_signature_color())
	_mesh_instance.material_override = _shader_mat
	add_child(_mesh_instance)

	set_form(PieceSpriteFactory.VisualForm.CLASSIC)

func get_signature_color() -> Color:
	match piece_type:
		ChessTypes.PieceType.BISHOP:
			# Light-Square Bishop = Solar Gold; Dark-Square Bishop = Deep Violet Void!
			var is_light_sq := ((board_sq.x + board_sq.y) % 2) == 1
			return Color(1.0, 0.86, 0.28, 1.0) if is_light_sq else Color(0.68, 0.24, 1.0, 1.0)
		ChessTypes.PieceType.ROOK:
			return Color(1.0, 0.48, 0.16, 1.0)
		ChessTypes.PieceType.QUEEN:
			return Color(0.76, 0.32, 1.0, 1.0) if piece_color == ChessTypes.ColorSide.WHITE else Color(0.98, 0.18, 0.42, 1.0)
		ChessTypes.PieceType.KING:
			return Color(0.98, 0.84, 0.30, 1.0)
		_:
			return Color(0.28, 0.84, 1.0, 1.0) if piece_color == ChessTypes.ColorSide.WHITE else Color(0.98, 0.24, 0.36, 1.0)

func get_pawn_rank_aura() -> float:
	if piece_type != ChessTypes.PieceType.PAWN:
		return 0.0
	var progress := (board_sq.y - 1) if piece_color == ChessTypes.ColorSide.WHITE else (6 - board_sq.y)
	if progress <= 0:
		return 0.0
	# Evolution by Rank: ignites runic aura every rank, crackling at Rank 6-7!
	return clampf(float(progress) * 0.24, 0.0, 1.45)

func _process(delta: float) -> void:
	_idle_time += delta * 2.8
	if _is_animating or _mesh_instance == null:
		return
	# Subtle 30-frame style idle breathing + hover anticipation crouch
	var breath := sin(_idle_time) * 0.018
	var target_scale := Vector3(1.0 + breath * 0.5, 1.0 + breath, 1.0)
	var target_y := 0.50
	if _is_hovered:
		target_scale = Vector3(1.08, 0.92, 1.0)
		target_y = 0.46
	if _is_selected:
		target_scale = Vector3(1.12, 1.12, 1.0)
		target_y = 0.62
	_mesh_instance.scale = _mesh_instance.scale.lerp(target_scale * _base_scale, minf(delta * 14.0, 1.0))
	_mesh_instance.position.y = lerpf(_mesh_instance.position.y, target_y, minf(delta * 14.0, 1.0))

func set_form(form: int) -> void:
	current_form = form
	var tex := PieceSpriteFactory.get_texture(piece_type, piece_color, form)
	if _shader_mat != null:
		_shader_mat.set_shader_parameter("albedo_tex", tex)
	if form == PieceSpriteFactory.VisualForm.WARRIOR:
		_base_scale = Vector3(1.22, 1.28, 1.0)
		set_aura(1.35)
	else:
		_base_scale = Vector3.ONE
		_refresh_aura()

func set_piece_type(new_type: int) -> void:
	piece_type = new_type
	set_form(current_form)

func set_hovered(hovered: bool) -> void:
	_is_hovered = hovered
	_refresh_aura()

func set_selected(selected: bool) -> void:
	_is_selected = selected
	_refresh_aura()

func set_animating(animating: bool) -> void:
	_is_animating = animating
	if not animating and _mesh_instance != null:
		_mesh_instance.scale = _base_scale
		_mesh_instance.position.y = 0.50

func set_tension_level(tension: int) -> void:
	if tension >= 100:
		_tension_aura = 0.85
	elif tension >= 50:
		_tension_aura = 0.40
	else:
		_tension_aura = 0.0
	_refresh_aura()

func set_desperate(is_desp: bool) -> void:
	_desperate = is_desp
	if _shader_mat != null:
		_shader_mat.set_shader_parameter("desperate_flare", 1.0 if _desperate else 0.0)

func set_aura(intensity: float) -> void:
	if _shader_mat != null:
		_shader_mat.set_shader_parameter("aura_intensity", intensity)

func set_hit_flash(val: float) -> void:
	if _shader_mat != null:
		_shader_mat.set_shader_parameter("flash_white", val)

func set_alpha(val: float) -> void:
	if _shader_mat != null:
		_shader_mat.set_shader_parameter("alpha_scale", val)

func set_dissolve(val: float, edge_col: Color = Color(1.0, 0.55, 0.18, 1.0)) -> void:
	if _shader_mat != null:
		_shader_mat.set_shader_parameter("dissolve_amount", clampf(val, 0.0, 1.0))
		_shader_mat.set_shader_parameter("dissolve_edge_color", edge_col)

func _refresh_aura() -> void:
	if _shader_mat == null:
		return
	_shader_mat.set_shader_parameter("aura_color", get_signature_color())
	var a := maxf(_tension_aura, get_pawn_rank_aura())
	if piece_type == ChessTypes.PieceType.KING:
		a = maxf(a, 0.32)
	if _is_hovered:
		a = maxf(a, 0.60)
	if _is_selected:
		a = maxf(a, 1.20)
	if current_form == PieceSpriteFactory.VisualForm.WARRIOR:
		a = maxf(a, 1.45)
	_shader_mat.set_shader_parameter("aura_intensity", a)

func spawn_afterimage(parent_node: Node3D, fade_time: float = 0.28) -> void:
	var ghost := MeshInstance3D.new()
	var quad := QuadMesh.new()
	quad.size = Vector2(0.95, 0.95)
	ghost.mesh = quad
	var mat := ShaderMaterial.new()
	mat.shader = AURA_SHADER
	mat.set_shader_parameter("albedo_tex", PieceSpriteFactory.get_texture(piece_type, piece_color, PieceSpriteFactory.VisualForm.WARRIOR))
	mat.set_shader_parameter("aura_color", Color(0.25, 0.85, 1.0, 1.0) if piece_color == ChessTypes.ColorSide.WHITE else Color(0.95, 0.2, 0.35, 1.0))
	mat.set_shader_parameter("aura_intensity", 1.4)
	mat.set_shader_parameter("alpha_scale", 0.55)
	ghost.material_override = mat
	parent_node.add_child(ghost)
	ghost.global_position = global_position + Vector3(0.0, 0.55, 0.0)
	ghost.scale = Vector3(1.18, 1.24, 1.0)
	var tw := parent_node.create_tween()
	tw.tween_method(func(v: float): mat.set_shader_parameter("alpha_scale", v), 0.55, 0.0, fade_time)
	tw.tween_callback(ghost.queue_free)
