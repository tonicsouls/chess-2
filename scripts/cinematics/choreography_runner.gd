class_name ChoreographyRunner
extends Node

const GambitBook := preload("res://scripts/dialogue/gambit_book_db.gd")

signal sequence_started
signal sequence_finished

var board_3d: Board3D
var camera_rig: CameraRig
var fx_layer: Node # ScreenFXController
var dialogue_ui: Node # DialogueOverlay

var is_running: bool = false
var _skip_requested: bool = false
var _vengeance_flashbacks_used: int = 0
var _promotion_flashback_used: bool = false

func reset_match_counters() -> void:
	_vengeance_flashbacks_used = 0
	_promotion_flashback_used = false

func request_skip() -> void:
	if is_running:
		_skip_requested = true
		if dialogue_ui != null and dialogue_ui.has_method("skip_current"):
			dialogue_ui.skip_current()

func _wait_skippable(seconds: float) -> void:
	if _skip_requested or seconds <= 0.001:
		return
	var scaled := seconds * GameSettings.get_duration_scale()
	var elapsed := 0.0
	while elapsed < scaled and not _skip_requested:
		await get_tree().process_frame
		elapsed += get_process_delta_time()

func play_move_sequence(ctx: ChessTypes.TacticalContext, engine: ChessEngine) -> void:
	is_running = true
	_skip_requested = false
	sequence_started.emit()

	var mv := ctx.move
	var attacker := board_3d.get_piece_node_by_id(mv.piece_id)
	var defender: ChessPiece3D = board_3d.get_piece_node_by_id(mv.captured_id) if mv.is_capture() else null
	var start_pos := board_3d.square_to_world(mv.from_sq)
	var end_pos := board_3d.square_to_world(mv.to_sq)

	if attacker != null:
		attacker.set_animating(true)

	# 0. Rare Vengeance Flashback: ONLY when killing the exact enemy who killed an ally earlier!
	if mv.is_capture() and ctx.avenged_ally_type != ChessTypes.PieceType.NONE and _vengeance_flashbacks_used < 2 and not _skip_requested:
		_vengeance_flashbacks_used += 1
		var ally_en: String = str(ChessTypes.PIECE_NAMES_EN.get(ctx.avenged_ally_type, "Comrade"))
		var ally_jp: String = str(ChessTypes.PIECE_NAMES_JP.get(ctx.avenged_ally_type, "仲間"))
		AudioManager.play_sfx("check_heartbeat", 0.5, 0.9)
		if dialogue_ui != null:
			await dialogue_ui.show_flashback(
				ctx.avenged_ally_type,
				mv.piece_color,
				"\"%s... I haven't forgotten who took you down. This strike is for you!\"" % ally_en,
				"「%s……お前を討った奴は覚えてる。この一撃は、お前の分だ！」" % ally_jp,
				1.35 * GameSettings.get_duration_scale()
			)

	# 1. Special Case: Castling (The Great Wall)
	if mv.is_castling():
		await _play_castling(ctx, attacker, start_pos, end_pos)
	# 2. Special Case: Google En Passant
	elif mv.is_en_passant:
		await _play_en_passant(ctx, attacker, defender, start_pos, end_pos)
	# 3. Special Case: Giant Slayer Underdog Comeback (Pawn / underdog defeats stronger piece!)
	elif ctx.is_underdog_capture and mv.is_capture():
		await _play_giant_slayer_comeback(ctx, attacker, defender, start_pos, end_pos)
	# 4. Standard or Capture Move (Unique per Piece Archetype!)
	else:
		await _play_piece_archetype_move(ctx, attacker, defender, start_pos, end_pos)

	# 4. Special Case: Pawn Promotion (The Ascension)
	if mv.is_promotion() and attacker != null:
		await _play_promotion(ctx, attacker, end_pos)

	# 5. Special Piece Monologues (NO narrator spam — narrator is reserved for Brilliant / Excellent / Blunder / Checkmate / Gambits!)
	if not ctx.is_checkmate and not _skip_requested:
		if ctx.is_fork:
			await _play_fork_callout(ctx, end_pos)
		elif ctx.is_bishop_pin:
			var pin_mono := DialogueDB.get_piece_monologue(ChessTypes.PieceType.BISHOP, "pin")
			await _show_monologue(ChessTypes.PieceType.BISHOP, mv.piece_color, pin_mono, 1.2, end_pos)
		elif ctx.is_rook_sacrifice:
			var sac_mono := DialogueDB.get_piece_monologue(ChessTypes.PieceType.ROOK, "rook_sacrifice")
			await _show_monologue(ChessTypes.PieceType.ROOK, mv.piece_color, sac_mono, 1.3, end_pos)
		elif ctx.is_queen_bait:
			var bait_mono := DialogueDB.get_piece_monologue(ChessTypes.PieceType.QUEEN, "queen_bait")
			await _show_monologue(ChessTypes.PieceType.QUEEN, mv.piece_color, bait_mono, 1.3, end_pos)
		elif ctx.is_evading_check and mv.piece_type == ChessTypes.PieceType.KING:
			var evade_mono := DialogueDB.get_piece_monologue(ChessTypes.PieceType.KING, "evade_check")
			await _show_monologue(ChessTypes.PieceType.KING, mv.piece_color, evade_mono, 1.2, end_pos)
		elif ctx.is_opening_first_move and not mv.is_capture():
			var open_mono := DialogueDB.get_piece_monologue(mv.piece_type, "first_move")
			await _show_monologue(mv.piece_type, mv.piece_color, open_mono, 1.1, end_pos)
		elif ctx.is_protected_move:
			var prot_mono := DialogueDB.get_piece_monologue(mv.piece_type, "protected")
			await _show_monologue(mv.piece_type, mv.piece_color, prot_mono, 1.0, end_pos)

	# 6. Move Quality Narrator Showcase: ONLY Brilliant (!!), Excellent (!), and Blunder (??) get JJK Narrator commentary!
	if not ctx.is_checkmate and not ctx.move_quality.is_empty() and not _skip_requested:
		await _play_move_quality_event(ctx, end_pos)

	# 7. Special Case: Checkmate (Reality Shatter) OR Check (危 Peril)
	if ctx.is_checkmate:
		await _play_checkmate(ctx, attacker, end_pos)
	elif ctx.gives_check:
		await _play_check_event(ctx, end_pos)

	# 8. Opening Gambit Detection & Secret Cutscene Callout!
	var gambit_id := GambitBook.detect_gambit_from_san(engine.san_history)
	if not gambit_id.is_empty() and not _skip_requested:
		await _play_gambit_callout(gambit_id, end_pos)
		if gambit_id == "bongcloud":
			var bc_mono := DialogueDB.get_piece_monologue(ChessTypes.PieceType.KING, "bongcloud")
			await _show_monologue(ChessTypes.PieceType.KING, mv.piece_color, bc_mono, 1.35)

	# Record unlocked plays in the Gambit Playbook!
	_record_play_unlocks(ctx, gambit_id)

	# Clean snap & return to "Deceptive Calm"
	_finalize_visual_state(ctx, engine, mv.piece_id, mv.captured_id, end_pos)

	is_running = false
	_skip_requested = false
	sequence_finished.emit()

func _play_giant_slayer_comeback(ctx: ChessTypes.TacticalContext, attacker: ChessPiece3D, defender: ChessPiece3D, start_pos: Vector3, end_pos: Vector3) -> void:
	var mv := ctx.move
	if not _skip_requested and fx_layer != null:
		await fx_layer.fade_to_black(0.18)

	if attacker != null:
		attacker.set_form(PieceSpriteFactory.VisualForm.WARRIOR)
	if defender != null:
		defender.set_form(PieceSpriteFactory.VisualForm.WARRIOR)

	var mid_pos := start_pos.lerp(end_pos, 0.5)
	var retreat_dir := (start_pos - end_pos).normalized()
	if retreat_dir.length() < 0.01:
		retreat_dir = Vector3(0.0, 0.0, 1.0)
	var knocked_pos := start_pos + retreat_dir * 0.65

	camera_rig.dramatic_closeup(mid_pos, 14.0)
	if not _skip_requested and fx_layer != null:
		await fx_layer.fade_from_black(0.20)

	# --- ACT 1: Overwhelmed! The stronger piece nearly kills the underdog ---
	if not _skip_requested:
		AudioManager.play_sfx("sub_bass_drop", 1.0)
		if defender != null and is_instance_valid(defender):
			defender.scale = Vector3(1.35, 1.42, 1.0)
			defender.set_aura(1.9)
		_spawn_spark_burst(start_pos + Vector3(0.0, 0.55, 0.0), Color(0.98, 0.16, 0.26), 14)
		camera_rig.shake(0.28, 0.30)
		if attacker != null and is_instance_valid(attacker):
			attacker.set_hit_flash(1.0)
			var tw_kb := create_tween()
			tw_kb.tween_property(attacker, "position", knocked_pos, 0.24).set_trans(Tween.TRANS_QUAD).set_ease(Tween.EASE_OUT)
		if fx_layer != null:
			fx_layer.set_chromatic(0.70)
		await _wait_skippable(0.26)
		if attacker != null and is_instance_valid(attacker):
			attacker.set_hit_flash(0.0)
		if fx_layer != null:
			fx_layer.set_chromatic(0.0)

		var def_name_en: String = str(ChessTypes.PIECE_NAMES_EN.get(mv.captured_type, "Sovereign"))
		var def_name_jp: String = str(ChessTypes.PIECE_NAMES_JP.get(mv.captured_type, "強者"))
		var atk_name_en: String = str(ChessTypes.PIECE_NAMES_EN.get(mv.piece_type, "Pawn"))
		var atk_name_jp: String = str(ChessTypes.PIECE_NAMES_JP.get(mv.piece_type, "ポーン"))
		var taunt := {
			"name_en": def_name_en,
			"name_jp": def_name_jp,
			"title_en": str(ChessTypes.ARCHETYPE_TITLES_EN.get(mv.captured_type, "")),
			"title_jp": str(ChessTypes.ARCHETYPE_TITLES_JP.get(mv.captured_type, "")),
			"en": "A mere %s dares stand before me? Know your place—and vanish!" % atk_name_en,
			"jp": "ただの%sが我の前に立つだと？身の程を知り、消え去れ！" % atk_name_jp,
		}
		await _show_monologue(mv.captured_type, mv.captured_color, taunt, 1.4, end_pos)

	# --- ACT 2: Muster All Strength! Awakening burst ---
	if not _skip_requested:
		if fx_layer != null:
			await fx_layer.fade_to_black(0.14)
		AudioManager.play_sfx("check_heartbeat", 1.5)
		camera_rig.dramatic_closeup(knocked_pos, -16.0)
		if fx_layer != null:
			await fx_layer.fade_from_black(0.16)
			fx_layer.flash_kanji("限界突破", Color(1.0, 0.88, 0.28), 0.55)

		AudioManager.play_sfx("lightning_surge", 1.5)
		if attacker != null and is_instance_valid(attacker):
			attacker.set_desperate(true)
			attacker.set_aura(2.0)
			_spawn_spark_burst(knocked_pos + Vector3(0.0, 0.6, 0.0), Color(1.0, 0.88, 0.30), 22)
		camera_rig.shake(0.24, 0.32)
		await _wait_skippable(0.35)

		var comeback := {
			"name_en": str(ChessTypes.PIECE_NAMES_EN.get(mv.piece_type, "Pawn")),
			"name_jp": str(ChessTypes.PIECE_NAMES_JP.get(mv.piece_type, "ポーン")),
			"title_en": str(ChessTypes.ARCHETYPE_TITLES_EN.get(mv.piece_type, "")),
			"title_jp": str(ChessTypes.ARCHETYPE_TITLES_JP.get(mv.piece_type, "")),
			"en": "I won't fall here... NOT YET! If this is everything I have—TAKE ALL OF IT!",
			"jp": "ここじゃ終われねぇ……まだだ！これが俺のすべてなら——全力を受けろ！！",
		}
		await _show_monologue(mv.piece_type, mv.piece_color, comeback, 1.55, knocked_pos)

	# --- ACT 3: Fatal Counter-Strike! ---
	if not _skip_requested:
		AudioManager.play_sfx("katana_shing", 2.0, 1.1)
		if fx_layer != null:
			fx_layer.set_speed_lines(0.95)
		camera_rig.whip_pan_to(end_pos, 3.0, 1.5, 16.0, 34.0, 16.0)
		if attacker != null and is_instance_valid(attacker):
			var elapsed := 0.0
			var scaled := 0.24 * GameSettings.get_duration_scale()
			var ghost_t := 0.0
			while elapsed < scaled and not _skip_requested:
				var t := clampf(elapsed / maxf(scaled, 0.001), 0.0, 1.0)
				var pos := knocked_pos.lerp(end_pos, t * t)
				pos.y = sin(t * PI) * 0.9
				attacker.position = pos
				ghost_t += get_process_delta_time()
				if ghost_t >= 0.04:
					ghost_t = 0.0
					attacker.spawn_afterimage(board_3d.get_vfx_root(), 0.28)
				await get_tree().process_frame
				elapsed += get_process_delta_time()
			attacker.position = end_pos

	# Double monochrome manga impact + shatter!
	await _trigger_capture_impact(attacker, defender, end_pos, true)

	if not _skip_requested and fx_layer != null:
		await fx_layer.fade_to_black(0.14)
		await fx_layer.fade_from_black(0.18)

func _play_piece_archetype_move(ctx: ChessTypes.TacticalContext, attacker: ChessPiece3D, defender: ChessPiece3D, start_pos: Vector3, end_pos: Vector3) -> void:
	var mv := ctx.move
	var is_cap := mv.is_capture()
	var is_clash := ctx.is_high_stakes_clash()

	if is_cap:
		AudioManager.play_sfx("sub_bass_drop", -2.0)
		if attacker != null:
			attacker.set_form(PieceSpriteFactory.VisualForm.WARRIOR)
		if defender != null:
			defender.set_form(PieceSpriteFactory.VisualForm.WARRIOR)
		if not _skip_requested:
			var side_sign := 1.0 if mv.piece_color == ChessTypes.ColorSide.WHITE else -1.0
			camera_rig.pan_along_action(start_pos, end_pos, side_sign, 12.0 * side_sign)
			if fx_layer != null:
				fx_layer.set_speed_lines(0.68)

			# Super Attack Charge-Up Phase!
			await _play_super_charge_up(attacker, start_pos, is_clash)

			# High-stakes clash / Revenge monologue with tight dialogue zoom-in!
			if is_clash:
				var mono_trigger := "revenge" if ctx.is_revenge_capture else ("sovereign_duel" if ctx.is_sovereign_duel else "capture")
				var mono := DialogueDB.get_piece_monologue(mv.piece_type, mono_trigger)
				await _show_monologue(mv.piece_type, mv.piece_color, mono, 1.25, start_pos)
			else:
				var quick_mono := DialogueDB.get_piece_monologue(mv.piece_type, "capture")
				await _show_monologue(mv.piece_type, mv.piece_color, quick_mono, 0.95, start_pos)
			camera_rig.pan_along_action(start_pos, end_pos, side_sign, 12.0 * side_sign)
	else:
		# Quiet non-capture move still uses each piece's unique motion feel!
		AudioManager.play_sfx("wood_tap", -3.0)

	# Execute archetype-specific movement choreography
	match mv.piece_type:
		ChessTypes.PieceType.PAWN:
			await _anim_pawn(attacker, start_pos, end_pos, is_cap)
		ChessTypes.PieceType.KNIGHT:
			await _anim_knight(attacker, start_pos, end_pos, is_cap)
		ChessTypes.PieceType.BISHOP:
			await _anim_bishop(attacker, start_pos, end_pos, is_cap)
		ChessTypes.PieceType.ROOK:
			await _anim_rook(attacker, start_pos, end_pos, is_cap)
		ChessTypes.PieceType.QUEEN:
			await _anim_queen(attacker, start_pos, end_pos, is_cap)
		ChessTypes.PieceType.KING:
			await _anim_king(attacker, start_pos, end_pos, is_cap)

	# Impact, Hit-Stop (90ms), Monochrome Manga Flash & Defender Expulsion
	if is_cap:
		await _trigger_capture_impact(attacker, defender, end_pos, is_clash)

func _play_super_charge_up(attacker: ChessPiece3D, origin: Vector3, heavy: bool) -> void:
	if _skip_requested or attacker == null:
		return
	var sig_col := attacker.get_signature_color()
	AudioManager.play_sfx("lightning_surge", -3.0 if not heavy else 0.5, 1.05)
	attacker.set_aura(1.9)

	# Condensing anime super-attack energy ring around the attacker
	var ring := MeshInstance3D.new()
	var torus := TorusMesh.new()
	torus.inner_radius = 0.55
	torus.outer_radius = 0.72
	ring.mesh = torus
	var rmat := StandardMaterial3D.new()
	rmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	rmat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	rmat.albedo_color = Color(sig_col.r, sig_col.g, sig_col.b, 0.85)
	ring.material_override = rmat
	ring.position = origin + Vector3(0.0, 0.45, 0.0)
	ring.scale = Vector3(1.8, 1.8, 1.8)
	board_3d.get_vfx_root().add_child(ring)

	var charge_dur := 0.24 if heavy else 0.16
	var tw := create_tween().set_parallel(true)
	tw.tween_property(ring, "scale", Vector3(0.35, 0.35, 0.35), charge_dur).set_trans(Tween.TRANS_EXPO).set_ease(Tween.EASE_IN)
	tw.tween_property(ring, "rotation_degrees:y", 270.0, charge_dur)
	_spawn_spark_burst(origin + Vector3(0.0, 0.45, 0.0), sig_col, 10 if heavy else 6)
	await _wait_skippable(charge_dur)
	if is_instance_valid(ring):
		ring.queue_free()

func _anim_pawn(attacker: ChessPiece3D, start_pos: Vector3, end_pos: Vector3, is_cap: bool) -> void:
	if attacker == null or _skip_requested:
		return
	var dur := 0.28 if is_cap else 0.18
	var sig := attacker.get_signature_color()
	if is_cap:
		AudioManager.play_sfx("sword_draw", -1.5, 1.15)
		_spawn_spark_burst(start_pos + Vector3(0, 0.12, 0), Color(0.85, 0.80, 0.72), 8)
	var elapsed := 0.0
	var scaled := dur * GameSettings.get_duration_scale()
	var slashed := false
	while elapsed < scaled and not _skip_requested:
		var t := clampf(elapsed / maxf(scaled, 0.001), 0.0, 1.0)
		var pos := start_pos.lerp(end_pos, t)
		pos.y = sin(t * PI) * (0.78 if is_cap else 0.16)
		attacker.position = pos
		if is_cap and not slashed and t >= 0.65:
			slashed = true
			_spawn_slash_arc(end_pos + Vector3(0, 0.55, 0), sig, 38.0)
			_spawn_slash_arc(end_pos + Vector3(0, 0.65, 0), Color(1, 1, 1), -32.0)
		await get_tree().process_frame
		elapsed += get_process_delta_time()
	attacker.position = end_pos

func _anim_knight(attacker: ChessPiece3D, start_pos: Vector3, end_pos: Vector3, is_cap: bool) -> void:
	if attacker == null or _skip_requested:
		return
	# Shinobi shadow leap with sonic smoke burst, inverted apex flip & flanking shadow clones!
	attacker.set_form(PieceSpriteFactory.VisualForm.WARRIOR)
	var sig := attacker.get_signature_color()
	_spawn_spark_burst(start_pos + Vector3(0, 0.3, 0), Color(0.25, 0.25, 0.32), 10)
	if is_cap:
		AudioManager.play_sfx("katana_shing", -2.0, 1.25)
		# Spawn flanking shadow clone slashes on target square
		_spawn_slash_arc(end_pos + Vector3(-0.35, 0.55, 0.0), sig, 45.0)
		_spawn_slash_arc(end_pos + Vector3(0.35, 0.55, 0.0), sig, -45.0)
	var dur := 0.38 if is_cap else 0.28
	var scaled := dur * GameSettings.get_duration_scale()
	var elapsed := 0.0
	var ghost_timer := 0.0
	while elapsed < scaled and not _skip_requested:
		var t := clampf(elapsed / maxf(scaled, 0.001), 0.0, 1.0)
		var pos := start_pos.lerp(end_pos, t)
		pos.y = sin(t * PI) * (2.8 if is_cap else 1.45)
		attacker.position = pos
		attacker.rotation_degrees.z = sin(t * PI) * 180.0
		ghost_timer += get_process_delta_time()
		if ghost_timer >= 0.048:
			ghost_timer = 0.0
			attacker.spawn_afterimage(board_3d.get_vfx_root(), 0.30)
		await get_tree().process_frame
		elapsed += get_process_delta_time()
	attacker.rotation_degrees.z = 0.0
	attacker.position = end_pos
	if is_cap:
		_spawn_shockwave_ring(end_pos, sig, 1.8)
		camera_rig.shake(0.28, 0.24)

func _anim_bishop(attacker: ChessPiece3D, start_pos: Vector3, end_pos: Vector3, is_cap: bool) -> void:
	if attacker == null or _skip_requested:
		return
	if is_cap:
		# Arcane Sniper: levitate, spin geometric magic circle, fire dual-layer Solar Gold / Violet Void railgun beam!
		AudioManager.play_sfx("lightning_surge", 0.0, 1.2)
		attacker.position = start_pos + Vector3(0.0, 0.55, 0.0)
		var beam_col := attacker.get_signature_color()
		var outer_beam := _spawn_beam(start_pos + Vector3(0, 0.62, 0), end_pos + Vector3(0, 0.62, 0), beam_col, 0.20)
		var core_beam := _spawn_beam(start_pos + Vector3(0, 0.62, 0), end_pos + Vector3(0, 0.62, 0), Color(1, 1, 1, 0.98), 0.07)
		_spawn_shockwave_ring(end_pos, beam_col, 2.0)
		_spawn_spark_burst(end_pos + Vector3(0, 0.55, 0), beam_col, 18)
		await _wait_skippable(0.26)
		if is_instance_valid(outer_beam):
			outer_beam.queue_free()
		if is_instance_valid(core_beam):
			core_beam.queue_free()

	var dur := 0.22
	var scaled := dur * GameSettings.get_duration_scale()
	var elapsed := 0.0
	while elapsed < scaled and not _skip_requested:
		var t := clampf(elapsed / maxf(scaled, 0.001), 0.0, 1.0)
		attacker.position = start_pos.lerp(end_pos, t) + Vector3(0.0, sin(t * PI) * 0.28, 0.0)
		await get_tree().process_frame
		elapsed += get_process_delta_time()
	attacker.position = end_pos

func _anim_rook(attacker: ChessPiece3D, start_pos: Vector3, end_pos: Vector3, is_cap: bool) -> void:
	if attacker == null or _skip_requested:
		return
	# Unstoppable Juggernaut: thruster freight-train with magma friction sparks & shockwave!
	if is_cap:
		AudioManager.play_sfx("stone_rumble", 0.5, 0.92)
		camera_rig.shake(0.18, 0.28)
	var dur := 0.28 if is_cap else 0.20
	var scaled := dur * GameSettings.get_duration_scale()
	var elapsed := 0.0
	var trail_t := 0.0
	while elapsed < scaled and not _skip_requested:
		var t := clampf(elapsed / maxf(scaled, 0.001), 0.0, 1.0)
		var eased := t * t
		attacker.position = start_pos.lerp(end_pos, eased)
		trail_t += get_process_delta_time()
		if is_cap and trail_t >= 0.035:
			trail_t = 0.0
			_spawn_spark_burst(attacker.position + Vector3(0, 0.14, 0), Color(1.0, 0.45, 0.12), 6)
		await get_tree().process_frame
		elapsed += get_process_delta_time()
	attacker.position = end_pos
	if is_cap:
		_spawn_shockwave_ring(end_pos, Color(1.0, 0.48, 0.14), 2.2)

func _anim_queen(attacker: ChessPiece3D, start_pos: Vector3, end_pos: Vector3, is_cap: bool) -> void:
	if attacker == null or _skip_requested:
		return
	# Sovereign Calamity: spatial rift teleport + reality-cleaving X-slash!
	var sig := attacker.get_signature_color()
	if is_cap:
		AudioManager.play_sfx("katana_shing", 0.5, 0.88)
	attacker.spawn_afterimage(board_3d.get_vfx_root(), 0.36)
	_spawn_spark_burst(start_pos + Vector3(0, 0.5, 0), sig, 12)
	attacker.set_alpha(0.12)
	await _wait_skippable(0.11)
	attacker.position = end_pos
	attacker.set_alpha(1.0)
	_spawn_spark_burst(end_pos + Vector3(0, 0.55, 0), sig, 16)
	if is_cap:
		_spawn_slash_arc(end_pos + Vector3(0, 0.6, 0), sig, 42.0)
		_spawn_slash_arc(end_pos + Vector3(0, 0.6, 0), Color(1, 1, 1), -42.0)
		_spawn_shockwave_ring(end_pos, sig, 2.3)
		await _wait_skippable(0.10)

func _anim_king(attacker: ChessPiece3D, start_pos: Vector3, end_pos: Vector3, is_cap: bool) -> void:
	if attacker == null or _skip_requested:
		return
	if is_cap:
		AudioManager.play_sfx("sword_draw", 0.0, 0.78)
	var dur := 0.26
	var scaled := dur * GameSettings.get_duration_scale()
	var elapsed := 0.0
	while elapsed < scaled and not _skip_requested:
		var t := clampf(elapsed / maxf(scaled, 0.001), 0.0, 1.0)
		attacker.position = start_pos.lerp(end_pos, t) + Vector3(0.0, sin(t * PI) * 0.14, 0.0)
		await get_tree().process_frame
		elapsed += get_process_delta_time()
	attacker.position = end_pos
	if is_cap:
		_spawn_slash_arc(end_pos + Vector3(0, 0.65, 0), Color(1.0, 0.86, 0.28), 15.0)
		_spawn_shockwave_ring(end_pos, Color(1.0, 0.86, 0.28), 1.9)

func _trigger_capture_impact(attacker: ChessPiece3D, defender: ChessPiece3D, impact_pos: Vector3, is_clash: bool) -> void:
	AudioManager.play_sfx("impact_boom", 1.0 if is_clash else -1.0)
	camera_rig.shake(0.34 if is_clash else 0.20, 0.28)
	if defender != null:
		defender.set_hit_flash(1.0)
	if fx_layer != null and not _skip_requested:
		# Hit-stop micro-freeze (90ms) + Monochrome Manga Impact Frame!
		fx_layer.trigger_impact_frame(0.11 if is_clash else 0.085, is_clash)
		fx_layer.set_chromatic(0.75 if is_clash else 0.40)

	await _wait_skippable(0.10 if is_clash else 0.08)

	# Expel / Cinematically Dissolve Defender with Last Words for major pieces!
	var burst_col := attacker.get_signature_color() if attacker != null else Color(1.0, 0.55, 0.18)
	_spawn_spark_burst(impact_pos + Vector3(0, 0.55, 0), burst_col, 16 if is_clash else 10)
	if defender != null and is_instance_valid(defender):
		if not _skip_requested:
			# Major piece drops to knees with brief Last Words before dissolving!
			if defender.piece_type in [ChessTypes.PieceType.QUEEN, ChessTypes.PieceType.ROOK, ChessTypes.PieceType.BISHOP, ChessTypes.PieceType.KNIGHT]:
				defender.set_hit_flash(0.35)
				defender.position.y -= 0.10
				var lw := DialogueDB.get_last_words(defender.piece_type)
				await _show_monologue(defender.piece_type, defender.piece_color, lw, 0.85, impact_pos)
			# Archetype-specific shader death dissolve!
			var edge_col := burst_col
			if defender.piece_type == ChessTypes.PieceType.KNIGHT:
				edge_col = Color(0.28, 0.18, 0.48, 1.0)
				_spawn_spark_burst(impact_pos + Vector3(0, 0.45, 0), Color(0.18, 0.16, 0.24), 14)
			elif defender.piece_type == ChessTypes.PieceType.ROOK:
				edge_col = Color(1.0, 0.42, 0.12, 1.0)
				AudioManager.play_sfx("stone_rumble", -3.0, 1.2)
				_spawn_spark_burst(impact_pos + Vector3(0, 0.45, 0), Color(0.55, 0.50, 0.46), 18)
			var d_elapsed := 0.0
			var d_dur := 0.34 * GameSettings.get_duration_scale()
			while d_elapsed < d_dur and not _skip_requested and is_instance_valid(defender):
				var dt := clampf(d_elapsed / maxf(d_dur, 0.001), 0.0, 1.0)
				defender.set_dissolve(dt, edge_col)
				defender.position.y += get_process_delta_time() * 0.45
				await get_tree().process_frame
				d_elapsed += get_process_delta_time()
		board_3d.remove_piece_node(defender.piece_id)

	if fx_layer != null:
		fx_layer.set_chromatic(0.0)
		fx_layer.set_speed_lines(0.0)

func _play_castling(ctx: ChessTypes.TacticalContext, king_node: ChessPiece3D, k_start: Vector3, k_end: Vector3) -> void:
	var mv := ctx.move
	var y := mv.from_sq.y
	var rook_from := Vector2i(7, y) if mv.is_castling_kingside else Vector2i(0, y)
	var rook_to := Vector2i(5, y) if mv.is_castling_kingside else Vector2i(3, y)
	var rook_node := board_3d.get_piece_node_at(rook_from)

	AudioManager.play_sfx("stone_rumble", 0.0)
	if king_node != null:
		king_node.set_form(PieceSpriteFactory.VisualForm.WARRIOR)
	if rook_node != null:
		rook_node.set_form(PieceSpriteFactory.VisualForm.WARRIOR)
		rook_node.set_animating(true)

	var mid_pos := k_start.lerp(k_end, 0.5)
	camera_rig.whip_pan_to(mid_pos, 3.6, 1.8, 10.0, 36.0, 12.0)

	# Erupt ancient stone fortress gate between King & Rook!
	var gate := MeshInstance3D.new()
	var box := BoxMesh.new()
	box.size = Vector3(1.6, 1.5, 0.28)
	gate.mesh = box
	var gmat := StandardMaterial3D.new()
	gmat.albedo_color = Color(0.52, 0.48, 0.42)
	gmat.emission_enabled = true
	gmat.emission = Color(0.85, 0.68, 0.28)
	gmat.emission_energy_multiplier = 0.35
	gate.material_override = gmat
	gate.position = mid_pos + Vector3(0.0, -0.8, 0.0)
	board_3d.get_vfx_root().add_child(gate)

	if not _skip_requested:
		var tw := create_tween().set_parallel(true)
		tw.tween_property(gate, "position", mid_pos + Vector3(0.0, 0.72, 0.0), 0.30).set_trans(Tween.TRANS_BACK)
		if king_node != null:
			tw.tween_property(king_node, "position", k_end, 0.32)
		if rook_node != null:
			tw.tween_property(rook_node, "position", board_3d.square_to_world(rook_to), 0.32)
		camera_rig.shake(0.22, 0.30)
		await _wait_skippable(0.35)

	# Back-to-back warrior salute dialogue
	if not _skip_requested:
		var king_mono := DialogueDB.get_piece_monologue(ChessTypes.PieceType.KING, "castling")
		await _show_monologue(ChessTypes.PieceType.KING, mv.piece_color, king_mono, 1.3, k_end)

	if is_instance_valid(gate):
		gate.queue_free()
	if rook_node != null and is_instance_valid(rook_node):
		rook_node.board_sq = rook_to
		rook_node.position = board_3d.square_to_world(rook_to)
		rook_node.set_form(PieceSpriteFactory.VisualForm.CLASSIC)
		rook_node.set_animating(false)

func _play_en_passant(ctx: ChessTypes.TacticalContext, attacker: ChessPiece3D, defender: ChessPiece3D, _start_pos: Vector3, end_pos: Vector3) -> void:
	var mv := ctx.move
	if attacker != null:
		attacker.set_form(PieceSpriteFactory.VisualForm.WARRIOR)
	if defender != null:
		defender.set_form(PieceSpriteFactory.VisualForm.WARRIOR)

	var ep_pos := board_3d.square_to_world(mv.en_passant_captured_sq)
	camera_rig.dramatic_closeup(ep_pos, -15.0)
	AudioManager.play_sfx("katana_shing", 1.5)

	if fx_layer != null and not _skip_requested:
		fx_layer.set_speed_lines(0.85)
		fx_layer.trigger_impact_frame(0.11, true)

	if attacker != null:
		attacker.spawn_afterimage(board_3d.get_vfx_root(), 0.35)
		attacker.position = end_pos

	await _wait_skippable(0.18)

	# Blazing horizontal slice mark across bypassed tile
	board_3d.add_board_mark(mv.en_passant_captured_sq, Color(0.35, 0.92, 1.0, 0.72), true)
	_spawn_spark_burst(ep_pos + Vector3(0, 0.5, 0), Color(0.4, 0.95, 1.0), 18)
	if defender != null and is_instance_valid(defender):
		board_3d.remove_piece_node(defender.piece_id)

	if fx_layer != null:
		fx_layer.set_speed_lines(0.0)

	if not _skip_requested:
		var mono := DialogueDB.get_piece_monologue(ChessTypes.PieceType.PAWN, "en_passant")
		await _show_monologue(ChessTypes.PieceType.PAWN, mv.piece_color, mono, 1.3, end_pos)

func _play_promotion(ctx: ChessTypes.TacticalContext, piece_node: ChessPiece3D, pos: Vector3) -> void:
	var mv := ctx.move
	# Rare Promotion Flashback when >= 2 allies have fallen!
	if ctx.fallen_allies_count >= 2 and not _promotion_flashback_used and not _skip_requested and dialogue_ui != null:
		_promotion_flashback_used = true
		await dialogue_ui.show_flashback(
			ChessTypes.PieceType.PAWN,
			mv.piece_color,
			"\"For everyone who fell to get me to the final rank... I carry your will!\"",
			"「最奥まで俺を繋いでくれた仲間たちへ……お前たちの意志ごと背負う！」",
			1.35 * GameSettings.get_duration_scale()
		)
	camera_rig.dramatic_closeup(pos, 12.0)
	AudioManager.play_sfx("lightning_surge", 1.0)
	piece_node.set_form(PieceSpriteFactory.VisualForm.WARRIOR)

	# Golden ascension light pillar
	var pillar := MeshInstance3D.new()
	var cyl := CylinderMesh.new()
	cyl.top_radius = 0.55
	cyl.bottom_radius = 0.65
	cyl.height = 6.0
	pillar.mesh = cyl
	var pmat := StandardMaterial3D.new()
	pmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	pmat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	pmat.albedo_color = Color(1.0, 0.86, 0.32, 0.55)
	pillar.material_override = pmat
	pillar.position = pos + Vector3(0.0, 3.0, 0.0)
	board_3d.get_vfx_root().add_child(pillar)

	if fx_layer != null and not _skip_requested:
		fx_layer.trigger_impact_frame(0.12, false)
	camera_rig.shake(0.28, 0.35)
	await _wait_skippable(0.28)

	# Rebirth as promoted piece!
	piece_node.set_piece_type(mv.promotion_type)
	piece_node.set_form(PieceSpriteFactory.VisualForm.WARRIOR)
	_spawn_spark_burst(pos + Vector3(0, 0.7, 0), Color(1.0, 0.88, 0.35), 22)
	board_3d.add_board_mark(mv.to_sq, Color(1.0, 0.84, 0.25, 0.42), false)

	if not _skip_requested:
		var mono := DialogueDB.get_piece_monologue(ChessTypes.PieceType.PAWN, "promotion")
		await _show_monologue(mv.promotion_type, mv.piece_color, mono, 1.35, pos)

	if is_instance_valid(pillar):
		pillar.queue_free()

func _play_fork_callout(ctx: ChessTypes.TacticalContext, from_world: Vector3) -> void:
	var beams: Array[Node3D] = []
	for sq in ctx.forked_squares:
		var dst_w := board_3d.square_to_world(sq)
		beams.append(_spawn_beam(from_world + Vector3(0, 0.55, 0), dst_w + Vector3(0, 0.55, 0), Color(1.0, 0.35, 0.15, 0.9), 0.07))
	AudioManager.play_sfx("sword_draw", -1.0, 1.25)
	var mono := DialogueDB.get_piece_monologue(ctx.move.piece_type, "fork")
	await _show_monologue(ctx.move.piece_type, ctx.move.piece_color, mono, 1.25, from_world)
	for b in beams:
		if is_instance_valid(b):
			b.queue_free()

func _play_check_event(ctx: ChessTypes.TacticalContext, attacker_pos: Vector3) -> void:
	AudioManager.play_sfx("check_heartbeat", 1.5)
	if fx_layer != null and not _skip_requested:
		fx_layer.set_chromatic(0.85)
		fx_layer.flash_kanji("危", Color(0.98, 0.12, 0.18), 0.45)

	var king_w := board_3d.square_to_world(ctx.checking_king_sq)
	var laser := _spawn_beam(attacker_pos + Vector3(0, 0.6, 0), king_w + Vector3(0, 0.6, 0), Color(1.0, 0.12, 0.18, 0.92), 0.06)
	camera_rig.shake(0.18, 0.25)
	await _wait_skippable(0.32)

	if not _skip_requested:
		var mono := DialogueDB.get_piece_monologue(ctx.move.piece_type, "check")
		await _show_monologue(ctx.move.piece_type, ctx.move.piece_color, mono, 1.2, attacker_pos)

	if is_instance_valid(laser):
		laser.queue_free()
	if fx_layer != null:
		fx_layer.set_chromatic(0.0)

func _play_checkmate(ctx: ChessTypes.TacticalContext, attacker: ChessPiece3D, _attacker_pos: Vector3) -> void:
	var king_w := board_3d.square_to_world(ctx.checking_king_sq)
	var enemy_king := board_3d.get_piece_node_at(ctx.checking_king_sq)

	if not _skip_requested and fx_layer != null:
		await fx_layer.fade_to_black(0.18)
	if attacker != null:
		attacker.set_form(PieceSpriteFactory.VisualForm.WARRIOR)
	if enemy_king != null:
		enemy_king.set_form(PieceSpriteFactory.VisualForm.WARRIOR)

	# Dramatic slow orbit around the trapped King
	camera_rig.dramatic_closeup(king_w, -16.0)
	if not _skip_requested and fx_layer != null:
		await fx_layer.fade_from_black(0.22)

	AudioManager.play_sfx("sub_bass_drop", 2.0)
	if attacker != null and not _skip_requested:
		await _play_super_charge_up(attacker, attacker.position, true)

	if fx_layer != null and not _skip_requested:
		fx_layer.set_speed_lines(0.95)
		fx_layer.flash_kanji("詰み", Color(1.0, 0.88, 0.25), 0.90)
		fx_layer.trigger_impact_frame(0.16, false)
	await _wait_skippable(0.18)
	if fx_layer != null and not _skip_requested:
		fx_layer.trigger_impact_frame(0.14, true)

	# Reality Shatter: King explodes into 42 glowing crystal fragments!
	AudioManager.play_sfx("glass_shatter", 2.5)
	camera_rig.shake(0.50, 0.52)
	_spawn_spark_burst(king_w + Vector3(0, 0.65, 0), Color(1.0, 0.92, 0.52), 26)
	_spawn_spark_burst(king_w + Vector3(0, 0.65, 0), Color(0.65, 0.92, 1.0), 18)
	if enemy_king != null and is_instance_valid(enemy_king):
		enemy_king.set_alpha(0.0)

	await _wait_skippable(0.32)

	if not _skip_requested:
		var mono := DialogueDB.get_piece_monologue(ctx.move.piece_type, "checkmate")
		await _show_monologue(ctx.move.piece_type, ctx.move.piece_color, mono, 1.6)
		var narr := DialogueDB.get_narrator_entry("checkmate", ctx)
		await _show_narrator(narr, 1.7)
		if fx_layer != null:
			await fx_layer.fade_to_black(0.26)
			await fx_layer.fade_from_black(0.32)

	if fx_layer != null:
		fx_layer.set_speed_lines(0.0)
		fx_layer.set_chromatic(0.0)

func _play_gambit_callout(gambit_id: String, focus_pos: Vector3) -> void:
	var entry := GambitBook.get_entry(gambit_id)
	if entry.is_empty():
		return
	if fx_layer != null:
		await fx_layer.fade_to_black(0.14)
	camera_rig.dramatic_closeup(focus_pos, 10.0)
	AudioManager.play_sfx("sub_bass_drop", 1.0)
	if fx_layer != null:
		await fx_layer.fade_from_black(0.16)
		fx_layer.flash_kanji(str(entry["kanji"]), Color(1.0, 0.86, 0.30), 0.75)
		fx_layer.trigger_impact_frame(0.10, false)
	camera_rig.shake(0.24, 0.28)
	var narr := {
		"kanji": str(entry["kanji"]),
		"en": "%s! %s" % [str(entry["name_en"]), str(entry["lore_en"])],
		"jp": "『%s』——%s" % [str(entry["name_jp"]), str(entry["lore_jp"])],
	}
	await _show_narrator(narr, 2.3)

func _play_move_quality_event(ctx: ChessTypes.TacticalContext, focus_pos: Vector3) -> void:
	var q := ctx.move_quality
	var narr := DialogueDB.get_narrator_entry(q, ctx)
	match q:
		"brilliant":
			AudioManager.play_sfx("glass_shatter", 1.5)
			camera_rig.dramatic_closeup(focus_pos, 12.0)
			board_3d.add_board_mark(ctx.move.to_sq, Color(0.18, 0.92, 0.95, 0.55), false)
			_spawn_spark_burst(focus_pos + Vector3(0.0, 0.7, 0.0), Color(0.22, 0.96, 1.0), 26)
			if fx_layer != null:
				fx_layer.flash_kanji("!!", Color(0.20, 0.95, 1.0), 0.75)
				fx_layer.trigger_impact_frame(0.11, false)
			camera_rig.shake(0.32, 0.34)
			await _show_narrator(narr, 1.65)
		"excellent":
			AudioManager.play_sfx("katana_shing", 0.5, 1.2)
			_spawn_spark_burst(focus_pos + Vector3(0.0, 0.55, 0.0), Color(0.32, 0.96, 0.55), 14)
			if fx_layer != null:
				fx_layer.flash_kanji("!", Color(0.32, 0.96, 0.58), 0.55)
			await _show_narrator(narr, 1.4)
		"blunder":
			AudioManager.play_sfx("check_heartbeat", 2.0)
			camera_rig.shake(0.28, 0.30)
			if fx_layer != null:
				fx_layer.set_chromatic(0.85)
				fx_layer.flash_kanji("??", Color(1.0, 0.16, 0.24), 0.70)
			await _show_narrator(narr, 1.65)
			if fx_layer != null:
				fx_layer.set_chromatic(0.0)

func _record_play_unlocks(ctx: ChessTypes.TacticalContext, gambit_id: String) -> void:
	if ctx.is_underdog_capture:
		GameSettings.unlock_play("giant_slayer")
	if ctx.move.is_castling():
		GameSettings.unlock_play("castling")
	if ctx.move.is_en_passant:
		GameSettings.unlock_play("en_passant")
	if ctx.move.is_promotion():
		GameSettings.unlock_play("promotion")
	if ctx.is_fork:
		GameSettings.unlock_play("fork")
	if ctx.is_sovereign_duel:
		GameSettings.unlock_play("sovereign_duel")
	if ctx.move_quality == "brilliant":
		GameSettings.unlock_play("brilliant_move")
	if ctx.move_quality == "blunder":
		GameSettings.unlock_play("blunder")
	if ctx.is_checkmate:
		GameSettings.unlock_play("checkmate")
	if not gambit_id.is_empty():
		GameSettings.unlock_play(gambit_id)

func _finalize_visual_state(ctx: ChessTypes.TacticalContext, engine: ChessEngine, attacker_id: int, defender_id: int, end_pos: Vector3) -> void:
	if defender_id >= 0:
		board_3d.remove_piece_node(defender_id)
	var attacker := board_3d.get_piece_node_by_id(attacker_id)
	if attacker != null and is_instance_valid(attacker):
		attacker.board_sq = ctx.move.to_sq
		attacker.position = end_pos
		if ctx.move.is_promotion():
			attacker.set_piece_type(ctx.move.promotion_type)
		attacker.set_alpha(1.0)
		attacker.set_hit_flash(0.0)
		attacker.set_form(PieceSpriteFactory.VisualForm.CLASSIC)
		attacker.set_animating(false)

	# Ensure castling rook is finalized even if skipped
	if ctx.move.is_castling():
		var y := ctx.move.from_sq.y
		var rook_to := Vector2i(5, y) if ctx.move.is_castling_kingside else Vector2i(3, y)
		var eng_rook := engine.get_piece(rook_to)
		if eng_rook != null:
			var rnode := board_3d.get_piece_node_by_id(eng_rook.id)
			if rnode != null and is_instance_valid(rnode):
				rnode.board_sq = rook_to
				rnode.position = board_3d.square_to_world(rook_to)
				rnode.set_form(PieceSpriteFactory.VisualForm.CLASSIC)
				rnode.set_animating(false)

	board_3d.set_last_move_squares(ctx.move.from_sq, ctx.move.to_sq, ctx.checking_king_sq if ctx.gives_check else Vector2i(-1, -1))
	board_3d.refresh_piece_states()
	camera_rig.reset_to_neutral(7.5)
	if fx_layer != null:
		fx_layer.clear_all()
	if dialogue_ui != null and dialogue_ui.has_method("hide_all"):
		dialogue_ui.hide_all()

func _show_narrator(entry: Dictionary, duration: float) -> void:
	if _skip_requested or dialogue_ui == null or not GameSettings.narrator_enabled:
		return
	if fx_layer != null:
		fx_layer.set_vignette(0.88)
	var voice_clip: String = str(entry.get("voice_clip", "narrator_gong"))
	AudioManager.play_narrator_cue(voice_clip, -1.5)
	await dialogue_ui.show_narrator(entry, duration * GameSettings.get_duration_scale())
	if fx_layer != null:
		fx_layer.set_vignette(0.0)

func _show_monologue(ptype: int, pcolor: int, entry: Dictionary, duration: float, speaker_pos: Vector3 = Vector3.INF) -> void:
	if _skip_requested or dialogue_ui == null:
		return
	# Dramatic tight camera zoom onto the speaking piece!
	if speaker_pos != Vector3.INF and camera_rig != null:
		camera_rig.dialogue_closeup(speaker_pos, pcolor == ChessTypes.ColorSide.WHITE)
	await dialogue_ui.show_monologue(ptype, pcolor, entry, duration * GameSettings.get_duration_scale())

func _spawn_slash_arc(origin: Vector3, col: Color, tilt_deg: float = 35.0) -> void:
	var vfx_root := board_3d.get_vfx_root()
	var slash := MeshInstance3D.new()
	var box := BoxMesh.new()
	box.size = Vector3(1.85, 0.09, 0.06)
	slash.mesh = box
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.albedo_color = Color(col.r, col.g, col.b, 0.95)
	slash.material_override = mat
	vfx_root.add_child(slash)
	slash.global_position = origin
	slash.rotation_degrees = Vector3(0.0, randf_range(-25.0, 25.0), tilt_deg)
	slash.scale = Vector3(0.15, 1.4, 1.0)
	var tw := vfx_root.create_tween().set_parallel(true)
	tw.tween_property(slash, "scale", Vector3(1.45, 0.15, 1.0), 0.22).set_trans(Tween.TRANS_EXPO).set_ease(Tween.EASE_OUT)
	tw.tween_property(mat, "albedo_color:a", 0.0, 0.24)
	tw.chain().tween_callback(slash.queue_free)

func _spawn_shockwave_ring(origin: Vector3, col: Color, max_scale: float = 2.0) -> void:
	var vfx_root := board_3d.get_vfx_root()
	var ring := MeshInstance3D.new()
	var torus := TorusMesh.new()
	torus.inner_radius = 0.36
	torus.outer_radius = 0.48
	ring.mesh = torus
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.albedo_color = Color(col.r, col.g, col.b, 0.90)
	ring.material_override = mat
	vfx_root.add_child(ring)
	ring.global_position = origin + Vector3(0.0, 0.06, 0.0)
	ring.scale = Vector3(0.25, 0.25, 0.25)
	var tw := vfx_root.create_tween().set_parallel(true)
	tw.tween_property(ring, "scale", Vector3(max_scale, 0.35, max_scale), 0.32).set_trans(Tween.TRANS_QUAD).set_ease(Tween.EASE_OUT)
	tw.tween_property(mat, "albedo_color:a", 0.0, 0.34)
	tw.chain().tween_callback(ring.queue_free)

func _spawn_beam(a: Vector3, b: Vector3, col: Color, radius: float) -> MeshInstance3D:
	var dist := a.distance_to(b)
	if dist < 0.05:
		return MeshInstance3D.new()
	var mi := MeshInstance3D.new()
	var cyl := CylinderMesh.new()
	cyl.top_radius = radius
	cyl.bottom_radius = radius
	cyl.height = dist
	mi.mesh = cyl
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.albedo_color = col
	mi.material_override = mat
	board_3d.get_vfx_root().add_child(mi)
	mi.global_position = a.lerp(b, 0.5)
	mi.look_at(b, Vector3.UP)
	mi.rotate_object_local(Vector3.RIGHT, PI * 0.5)
	return mi

func _spawn_spark_burst(origin: Vector3, col: Color, count: int) -> void:
	var vfx_root := board_3d.get_vfx_root()
	for i in range(count):
		var spark := MeshInstance3D.new()
		var box := BoxMesh.new()
		var s := randf_range(0.06, 0.14)
		box.size = Vector3(s, s, s)
		spark.mesh = box
		var mat := StandardMaterial3D.new()
		mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		mat.albedo_color = col
		spark.material_override = mat
		vfx_root.add_child(spark)
		spark.global_position = origin
		var vel := Vector3(randf_range(-1.6, 1.6), randf_range(0.6, 2.2), randf_range(-1.6, 1.6))
		var tw := vfx_root.create_tween()
		tw.tween_property(spark, "global_position", origin + vel, randf_range(0.22, 0.42)).set_trans(Tween.TRANS_QUAD).set_ease(Tween.EASE_OUT)
		tw.parallel().tween_property(spark, "scale", Vector3.ZERO, 0.35)
		tw.tween_callback(spark.queue_free)
