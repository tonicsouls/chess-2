class_name Board3D
extends Node3D

signal move_selected(move: ChessTypes.ChessMove)
signal promotion_requested(matching_moves: Array[ChessTypes.ChessMove])

const TILE_SIZE := 1.0

var engine: ChessEngine
var camera_rig: CameraRig
var input_enabled: bool = true
var player_color: int = ChessTypes.ColorSide.WHITE

var _pieces_root: Node3D
var _highlights_root: Node3D
var _vfx_root: Node3D
var _marks_root: Node3D

var _piece_nodes_by_id: Dictionary = {} # int -> ChessPiece3D
var _tile_meshes: Array = []            # [x][y] -> MeshInstance3D

var _selected_sq: Vector2i = Vector2i(-1, -1)
var _legal_moves_for_selected: Array[ChessTypes.ChessMove] = []
var _hovered_sq: Vector2i = Vector2i(-1, -1)

# Drag & drop state (supports both Mouse and Touch via emulate_mouse_from_touch)
var _dragging: bool = false
var _drag_piece: ChessPiece3D = null
var _drag_start_screen: Vector2 = Vector2.ZERO
var _drag_moved: bool = false

var _last_from_sq: Vector2i = Vector2i(-1, -1)
var _last_to_sq: Vector2i = Vector2i(-1, -1)
var _check_king_sq: Vector2i = Vector2i(-1, -1)

func _ready() -> void:
	_build_board_geometry()
	_pieces_root = Node3D.new()
	_pieces_root.name = "Pieces"
	add_child(_pieces_root)

	_highlights_root = Node3D.new()
	_highlights_root.name = "Highlights"
	add_child(_highlights_root)

	_marks_root = Node3D.new()
	_marks_root.name = "BoardMarks"
	add_child(_marks_root)

	_vfx_root = Node3D.new()
	_vfx_root.name = "VFX"
	add_child(_vfx_root)

func get_vfx_root() -> Node3D:
	return _vfx_root

func get_marks_root() -> Node3D:
	return _marks_root

func square_to_world(sq: Vector2i) -> Vector3:
	# File a (0) -> -3.5, File h (7) -> +3.5; Rank 1 (0) -> +3.5 (closest to White), Rank 8 (7) -> -3.5
	return Vector3((float(sq.x) - 3.5) * TILE_SIZE, 0.0, (3.5 - float(sq.y)) * TILE_SIZE)

func world_to_square(world_pos: Vector3) -> Vector2i:
	var fx := int(floor(world_pos.x / TILE_SIZE + 4.0))
	var fy := int(floor(4.0 - world_pos.z / TILE_SIZE))
	return Vector2i(fx, fy)

func _build_board_geometry() -> void:
	# Handcrafted dark walnut outer frame
	var frame := MeshInstance3D.new()
	var frame_box := BoxMesh.new()
	frame_box.size = Vector3(8.7, 0.36, 8.7)
	frame.mesh = frame_box
	frame.position = Vector3(0.0, -0.22, 0.0)
	var frame_mat := StandardMaterial3D.new()
	frame_mat.albedo_color = Color(0.11, 0.09, 0.08)
	frame_mat.roughness = 0.65
	frame.material_override = frame_mat
	add_child(frame)

	# Subtle gold trim rim around the board
	var rim := MeshInstance3D.new()
	var rim_box := BoxMesh.new()
	rim_box.size = Vector3(8.22, 0.38, 8.22)
	rim.mesh = rim_box
	rim.position = Vector3(0.0, -0.21, 0.0)
	var rim_mat := StandardMaterial3D.new()
	rim_mat.albedo_color = Color(0.55, 0.44, 0.24)
	rim_mat.metallic = 0.65
	rim_mat.roughness = 0.35
	rim.material_override = rim_mat
	add_child(rim)

	var light_mat := StandardMaterial3D.new()
	light_mat.albedo_color = Color(0.76, 0.72, 0.64)
	light_mat.roughness = 0.55

	var dark_mat := StandardMaterial3D.new()
	dark_mat.albedo_color = Color(0.20, 0.22, 0.25)
	dark_mat.roughness = 0.50

	var tile_box := BoxMesh.new()
	tile_box.size = Vector3(TILE_SIZE * 0.985, 0.12, TILE_SIZE * 0.985)

	_tile_meshes.clear()
	for x in range(8):
		var col: Array = []
		for y in range(8):
			var tile := MeshInstance3D.new()
			tile.mesh = tile_box
			tile.position = square_to_world(Vector2i(x, y)) + Vector3(0.0, -0.06, 0.0)
			var is_light := ((x + y) % 2) == 1
			tile.material_override = light_mat if is_light else dark_mat
			add_child(tile)
			col.append(tile)
		_tile_meshes.append(col)

func sync_from_engine(chess_engine: ChessEngine, clear_marks: bool = false) -> void:
	engine = chess_engine
	clear_selection()
	if clear_marks:
		for c in _marks_root.get_children():
			c.queue_free()
		_last_from_sq = Vector2i(-1, -1)
		_last_to_sq = Vector2i(-1, -1)
		_check_king_sq = Vector2i(-1, -1)

	for c in _pieces_root.get_children():
		c.queue_free()
	_piece_nodes_by_id.clear()

	for x in range(8):
		for y in range(8):
			var p := engine.get_piece(Vector2i(x, y))
			if p != null:
				var node := ChessPiece3D.new()
				node.setup(p, Vector2i(x, y))
				node.position = square_to_world(Vector2i(x, y))
				_pieces_root.add_child(node)
				_piece_nodes_by_id[p.id] = node

	refresh_piece_states()
	_rebuild_highlights()

func get_piece_node_by_id(pid: int) -> ChessPiece3D:
	return _piece_nodes_by_id.get(pid, null)

func get_piece_node_at(sq: Vector2i) -> ChessPiece3D:
	for node in _piece_nodes_by_id.values():
		var cp: ChessPiece3D = node
		if is_instance_valid(cp) and cp.board_sq == sq:
			return cp
	return null

func remove_piece_node(pid: int) -> void:
	if _piece_nodes_by_id.has(pid):
		var node: ChessPiece3D = _piece_nodes_by_id[pid]
		_piece_nodes_by_id.erase(pid)
		if is_instance_valid(node):
			node.queue_free()

func set_last_move_squares(from_sq: Vector2i, to_sq: Vector2i, check_king_sq: Vector2i = Vector2i(-1, -1)) -> void:
	_last_from_sq = from_sq
	_last_to_sq = to_sq
	_check_king_sq = check_king_sq
	_rebuild_highlights()

func refresh_piece_states() -> void:
	if engine == null:
		return
	var w_desp := engine.is_desperate(ChessTypes.ColorSide.WHITE)
	var b_desp := engine.is_desperate(ChessTypes.ColorSide.BLACK)
	for node in _piece_nodes_by_id.values():
		var cp: ChessPiece3D = node
		if not is_instance_valid(cp):
			continue
		cp.set_tension_level(engine.tension)
		cp.set_desperate(w_desp if cp.piece_color == ChessTypes.ColorSide.WHITE else b_desp)

func set_rank_warrior_mode(rank_y: int, warrior: bool) -> void:
	for node in _piece_nodes_by_id.values():
		var cp: ChessPiece3D = node
		if is_instance_valid(cp) and cp.board_sq.y == rank_y:
			cp.set_form(PieceSpriteFactory.VisualForm.WARRIOR if warrior else PieceSpriteFactory.VisualForm.CLASSIC)

func reset_all_pieces_to_classic() -> void:
	for node in _piece_nodes_by_id.values():
		var cp: ChessPiece3D = node
		if is_instance_valid(cp):
			cp.set_form(PieceSpriteFactory.VisualForm.CLASSIC)

func add_board_mark(sq: Vector2i, mark_color: Color, is_slash: bool = false) -> void:
	var mesh_inst := MeshInstance3D.new()
	var quad := QuadMesh.new()
	quad.size = Vector2(0.88, 0.14) if is_slash else Vector2(0.84, 0.84)
	mesh_inst.mesh = quad
	mesh_inst.rotation_degrees = Vector3(-90.0, 22.0 if is_slash else 0.0, 0.0)
	mesh_inst.position = square_to_world(sq) + Vector3(0.0, 0.012, 0.0)
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.albedo_color = mark_color
	mesh_inst.material_override = mat
	_marks_root.add_child(mesh_inst)

func clear_selection() -> void:
	if _selected_sq.x >= 0:
		var prev := get_piece_node_at(_selected_sq)
		if prev != null:
			prev.set_selected(false)
	_selected_sq = Vector2i(-1, -1)
	_legal_moves_for_selected.clear()
	_dragging = false
	_drag_piece = null
	_rebuild_highlights()

func _unhandled_input(event: InputEvent) -> void:
	if not input_enabled or engine == null or camera_rig == null or camera_rig.camera == null:
		return
	if engine.side_to_move != player_color:
		return

	if event is InputEventMouseButton:
		var mb: InputEventMouseButton = event
		if mb.button_index == MOUSE_BUTTON_LEFT:
			if mb.pressed:
				_on_pointer_down(mb.position)
			else:
				_on_pointer_up(mb.position)
	elif event is InputEventMouseMotion:
		var mm: InputEventMouseMotion = event
		_on_pointer_move(mm.position)

func _raycast_board(screen_pos: Vector2) -> Dictionary:
	var cam := camera_rig.camera
	var origin := cam.project_ray_origin(screen_pos)
	var dir := cam.project_ray_normal(screen_pos)
	if absf(dir.y) < 0.0001:
		return {"hit": false}
	var t := -origin.y / dir.y
	if t < 0.0:
		return {"hit": false}
	var world_pos := origin + dir * t
	var sq := world_to_square(world_pos)
	return {
		"hit": ChessTypes.is_valid_square(sq),
		"world": world_pos,
		"sq": sq,
	}

func _on_pointer_down(screen_pos: Vector2) -> void:
	var res := _raycast_board(screen_pos)
	if not res.hit:
		clear_selection()
		return
	var sq: Vector2i = res.sq

	# If tapping a legal destination for already-selected piece, execute immediately!
	if _selected_sq.x >= 0:
		var matching := _find_legal_moves_to(sq)
		if not matching.is_empty():
			_commit_move_candidates(matching)
			return

	# Otherwise select own piece & begin potential drag
	var p := engine.get_piece(sq)
	if p != null and p.color == player_color:
		_select_square(sq)
		_dragging = true
		_drag_piece = get_piece_node_at(sq)
		_drag_start_screen = screen_pos
		_drag_moved = false
		AudioManager.play_sfx("marble_select", -4.0)
	else:
		clear_selection()

func _on_pointer_move(screen_pos: Vector2) -> void:
	var res := _raycast_board(screen_pos)
	if _dragging and _drag_piece != null and is_instance_valid(_drag_piece):
		if screen_pos.distance_to(_drag_start_screen) > 10.0:
			_drag_moved = true
		if _drag_moved and res.hit:
			var wp: Vector3 = res.world
			_drag_piece.position = Vector3(clampf(wp.x, -4.0, 4.0), 0.35, clampf(wp.z, -4.0, 4.0))
		return

	# Hover anticipation on own pieces
	var new_hover: Vector2i = res.sq if res.hit else Vector2i(-1, -1)
	if new_hover != _hovered_sq:
		if _hovered_sq.x >= 0:
			var old_p := get_piece_node_at(_hovered_sq)
			if old_p != null:
				old_p.set_hovered(false)
		_hovered_sq = new_hover
		if _hovered_sq.x >= 0:
			var p := engine.get_piece(_hovered_sq)
			if p != null and p.color == player_color:
				var node := get_piece_node_at(_hovered_sq)
				if node != null:
					node.set_hovered(true)

func _on_pointer_up(screen_pos: Vector2) -> void:
	if not _dragging:
		return
	var dragged_piece := _drag_piece
	var was_dragged := _drag_moved
	_dragging = false
	_drag_piece = null
	_drag_moved = false

	if not was_dragged:
		# Simple tap/click — keep piece selected so user can tap target square
		return

	var res := _raycast_board(screen_pos)
	if res.hit:
		var matching := _find_legal_moves_to(res.sq)
		if not matching.is_empty():
			if dragged_piece != null and is_instance_valid(dragged_piece):
				dragged_piece.position = square_to_world(_selected_sq)
			_commit_move_candidates(matching)
			return

	# Snap back to original square if dropped illegally
	if dragged_piece != null and is_instance_valid(dragged_piece):
		dragged_piece.position = square_to_world(_selected_sq)

func _select_square(sq: Vector2i) -> void:
	if _selected_sq.x >= 0:
		var prev := get_piece_node_at(_selected_sq)
		if prev != null:
			prev.set_selected(false)
	_selected_sq = sq
	_legal_moves_for_selected = engine.get_legal_moves_from(sq)
	var node := get_piece_node_at(sq)
	if node != null:
		node.set_selected(true)
	_rebuild_highlights()

func _find_legal_moves_to(dst: Vector2i) -> Array[ChessTypes.ChessMove]:
	var matches: Array[ChessTypes.ChessMove] = []
	for mv in _legal_moves_for_selected:
		if mv.to_sq == dst:
			matches.append(mv)
	return matches

func _commit_move_candidates(matches: Array[ChessTypes.ChessMove]) -> void:
	clear_selection()
	if matches.size() > 1 and matches[0].is_promotion():
		promotion_requested.emit(matches)
	else:
		move_selected.emit(matches[0])

func _rebuild_highlights() -> void:
	for c in _highlights_root.get_children():
		c.queue_free()

	if _last_from_sq.x >= 0:
		_add_tile_overlay(_last_from_sq, Color(0.95, 0.80, 0.25, 0.28), 0.94)
	if _last_to_sq.x >= 0:
		_add_tile_overlay(_last_to_sq, Color(0.95, 0.80, 0.25, 0.42), 0.94)
	if _check_king_sq.x >= 0:
		_add_tile_overlay(_check_king_sq, Color(0.95, 0.12, 0.18, 0.62), 0.96)
	if _selected_sq.x >= 0:
		_add_tile_overlay(_selected_sq, Color(0.25, 0.82, 1.0, 0.48), 0.94)

	var seen_targets: Dictionary = {}
	for mv in _legal_moves_for_selected:
		if seen_targets.has(mv.to_sq):
			continue
		seen_targets[mv.to_sq] = true
		if mv.is_capture():
			_add_tile_overlay(mv.to_sq, Color(0.96, 0.22, 0.30, 0.56), 0.86)
		else:
			_add_tile_overlay(mv.to_sq, Color(0.28, 0.88, 1.0, 0.52), 0.34)

func _add_tile_overlay(sq: Vector2i, col: Color, size: float) -> void:
	var mi := MeshInstance3D.new()
	var quad := QuadMesh.new()
	quad.size = Vector2(size, size)
	mi.mesh = quad
	mi.rotation_degrees.x = -90.0
	mi.position = square_to_world(sq) + Vector3(0.0, 0.018, 0.0)
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.albedo_color = col
	mi.material_override = mat
	_highlights_root.add_child(mi)
