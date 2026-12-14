class_name PieceSpriteFactory
extends RefCounted

enum VisualForm {
	CLASSIC = 0,
	WARRIOR = 1,
}

const TEX_SIZE := 256
static var _cache: Dictionary = {}

static func get_texture(ptype: int, pcolor: int, form: int = VisualForm.CLASSIC) -> ImageTexture:
	var key := "%d_%d_%d" % [ptype, pcolor, form]
	if _cache.has(key):
		return _cache[key]

	var img := Image.create(TEX_SIZE, TEX_SIZE, false, Image.FORMAT_RGBA8)
	img.fill(Color(0, 0, 0, 0))

	var body_col := Color(0.96, 0.94, 0.89, 1.0) if pcolor == ChessTypes.ColorSide.WHITE else Color(0.13, 0.14, 0.19, 1.0)
	var rim_col := Color(0.16, 0.13, 0.10, 1.0) if pcolor == ChessTypes.ColorSide.WHITE else Color(0.90, 0.78, 0.48, 1.0)
	var accent_col := Color(0.30, 0.82, 1.0, 1.0) if pcolor == ChessTypes.ColorSide.WHITE else Color(0.98, 0.24, 0.36, 1.0)

	# Grounded contact shadow so pieces sit firmly on the 3D board
	_draw_ellipse(img, 128, 236, 78, 15, Color(0.0, 0.0, 0.0, 0.42))

	if form == VisualForm.CLASSIC:
		_draw_classic_piece(img, ptype, body_col, rim_col, accent_col)
		_apply_sculpted_shading(img, pcolor == ChessTypes.ColorSide.WHITE)
	else:
		_draw_warrior_piece(img, ptype, body_col, rim_col, accent_col)
		_apply_sculpted_shading(img, pcolor == ChessTypes.ColorSide.WHITE)

	var tex := ImageTexture.create_from_image(img)
	_cache[key] = tex
	return tex

static func _draw_classic_piece(img: Image, ptype: int, fill: Color, rim: Color, accent: Color) -> void:
	# Multi-tier sculpted museum pedestal with subtle metallic band
	_draw_rect(img, 54, 214, 202, 238, rim)
	_draw_rect(img, 60, 218, 196, 233, fill)
	_draw_rect(img, 68, 204, 188, 216, rim)
	_draw_rect(img, 74, 207, 182, 213, accent)
	_draw_rect(img, 78, 192, 178, 206, rim)
	_draw_rect(img, 84, 195, 172, 203, fill)

	match ptype:
		ChessTypes.PieceType.PAWN:
			_draw_trapezoid(img, 92, 164, 108, 148, 126, 194, rim)
			_draw_trapezoid(img, 98, 158, 113, 143, 130, 190, fill)
			# Collar ring
			_draw_ellipse(img, 128, 130, 30, 8, rim)
			_draw_ellipse(img, 128, 130, 24, 4, fill)
			_draw_circle(img, 128, 98, 34, rim)
			_draw_circle(img, 128, 98, 28, fill)
			_draw_circle(img, 118, 88, 8, Color(1, 1, 1, 0.25))
		ChessTypes.PieceType.KNIGHT:
			_draw_trapezoid(img, 82, 174, 96, 160, 118, 194, rim)
			_draw_trapezoid(img, 88, 168, 102, 154, 122, 190, fill)
			# Sculpted horse head + sharp ear & mane
			_draw_polygon(img, PackedVector2Array([
				Vector2(92, 154), Vector2(82, 92), Vector2(104, 52), Vector2(124, 44),
				Vector2(132, 58), Vector2(162, 66), Vector2(186, 100), Vector2(170, 122),
				Vector2(138, 114), Vector2(160, 156)
			]), rim)
			_draw_polygon(img, PackedVector2Array([
				Vector2(98, 148), Vector2(90, 95), Vector2(108, 60), Vector2(122, 54),
				Vector2(130, 64), Vector2(156, 72), Vector2(176, 100), Vector2(164, 114),
				Vector2(132, 106), Vector2(152, 150)
			]), fill)
			_draw_thick_line(img, Vector2(96, 94), Vector2(106, 136), 5, accent)
			_draw_circle(img, 144, 86, 5, accent)
		ChessTypes.PieceType.BISHOP:
			_draw_trapezoid(img, 88, 168, 104, 152, 124, 194, rim)
			_draw_trapezoid(img, 94, 162, 108, 148, 128, 190, fill)
			_draw_ellipse(img, 128, 128, 30, 8, rim)
			_draw_ellipse(img, 128, 94, 34, 44, rim)
			_draw_ellipse(img, 128, 94, 28, 38, fill)
			_draw_circle(img, 128, 44, 13, rim)
			_draw_circle(img, 128, 44, 8, accent)
			_draw_thick_line(img, Vector2(122, 92), Vector2(154, 64), 7, rim)
			_draw_rect(img, 124, 78, 132, 108, accent)
			_draw_rect(img, 116, 88, 140, 96, accent)
		ChessTypes.PieceType.ROOK:
			_draw_rect(img, 86, 102, 170, 194, rim)
			_draw_rect(img, 92, 108, 164, 188, fill)
			# Vertical armor/masonry slits
			_draw_rect(img, 123, 122, 133, 176, rim)
			_draw_rect(img, 125, 126, 131, 172, accent)
			_draw_rect(img, 74, 62, 182, 106, rim)
			_draw_rect(img, 80, 68, 176, 100, fill)
			# Crisp battlements
			_draw_rect(img, 100, 60, 116, 84, Color(0, 0, 0, 0))
			_draw_rect(img, 140, 60, 156, 84, Color(0, 0, 0, 0))
		ChessTypes.PieceType.QUEEN:
			_draw_trapezoid(img, 82, 174, 98, 158, 112, 194, rim)
			_draw_trapezoid(img, 88, 168, 103, 153, 116, 190, fill)
			_draw_ellipse(img, 128, 118, 36, 9, rim)
			_draw_ellipse(img, 128, 118, 30, 5, accent)
			_draw_polygon(img, PackedVector2Array([
				Vector2(84, 116), Vector2(64, 58), Vector2(104, 92), Vector2(128, 42),
				Vector2(152, 92), Vector2(192, 58), Vector2(172, 116)
			]), rim)
			_draw_polygon(img, PackedVector2Array([
				Vector2(90, 112), Vector2(74, 70), Vector2(106, 98), Vector2(128, 54),
				Vector2(150, 98), Vector2(182, 70), Vector2(166, 112)
			]), fill)
			for pt in [Vector2(64, 54), Vector2(128, 38), Vector2(192, 54)]:
				_draw_circle(img, int(pt.x), int(pt.y), 9, rim)
				_draw_circle(img, int(pt.x), int(pt.y), 5, accent)
		ChessTypes.PieceType.KING:
			_draw_trapezoid(img, 80, 176, 96, 160, 112, 194, rim)
			_draw_trapezoid(img, 86, 170, 102, 154, 116, 190, fill)
			_draw_ellipse(img, 128, 104, 44, 28, rim)
			_draw_ellipse(img, 128, 104, 38, 22, fill)
			_draw_rect(img, 122, 86, 134, 188, accent)
			# Imperial cross
			_draw_rect(img, 119, 28, 137, 84, rim)
			_draw_rect(img, 98, 44, 158, 62, rim)
			_draw_rect(img, 123, 32, 133, 80, Color(0.98, 0.84, 0.30, 1.0))
			_draw_rect(img, 102, 48, 154, 58, Color(0.98, 0.84, 0.30, 1.0))

static func _apply_sculpted_shading(img: Image, is_white: bool) -> void:
	# Subtle left-to-right cylindrical highlight & bottom-edge depth gradient
	for y in range(TEX_SIZE):
		var v_grad := lerpf(1.08, 0.84, float(y) / float(TEX_SIZE))
		for x in range(TEX_SIZE):
			var c := img.get_pixel(x, y)
			if c.a < 0.08:
				continue
			var h_grad := lerpf(1.10, 0.86, float(x) / float(TEX_SIZE))
			var mult := h_grad * v_grad
			if not is_white:
				mult = lerpf(1.18, 0.82, float(x) / float(TEX_SIZE)) * lerpf(1.12, 0.88, float(y) / float(TEX_SIZE))
			img.set_pixel(x, y, Color(clampf(c.r * mult, 0.0, 1.0), clampf(c.g * mult, 0.0, 1.0), clampf(c.b * mult, 0.0, 1.0), c.a))

static func _draw_warrior_piece(img: Image, ptype: int, fill: Color, rim: Color, accent: Color) -> void:
	# Multi-layered anime aura glow behind warrior silhouette
	_draw_circle(img, 128, 128, 96, Color(accent.r, accent.g, accent.b, 0.12))
	_draw_circle(img, 128, 128, 72, Color(accent.r, accent.g, accent.b, 0.22))
	var bright := Color(1.0, 0.98, 0.92, 1.0)
	var gold := Color(0.98, 0.82, 0.28, 1.0)

	match ptype:
		ChessTypes.PieceType.PAWN:
			# Determined Rookie Brawler: compact stance, martial hand-wraps, fluttering headband, short blade/bokken, glowing runic seals
			_draw_polygon(img, PackedVector2Array([Vector2(86, 232), Vector2(110, 166), Vector2(130, 170), Vector2(108, 232)]), rim)
			_draw_polygon(img, PackedVector2Array([Vector2(142, 232), Vector2(132, 166), Vector2(154, 164), Vector2(176, 232)]), rim)
			# Tunic torso + martial belt
			_draw_trapezoid(img, 98, 158, 94, 162, 100, 172, rim)
			_draw_trapezoid(img, 104, 152, 100, 156, 106, 168, fill)
			_draw_rect(img, 96, 152, 160, 162, accent)
			# Wrapped forearms with glowing runic bands
			_draw_thick_line(img, Vector2(98, 124), Vector2(72, 146), 14, fill)
			_draw_thick_line(img, Vector2(156, 124), Vector2(182, 134), 14, fill)
			_draw_thick_line(img, Vector2(78, 140), Vector2(88, 132), 5, accent)
			_draw_thick_line(img, Vector2(166, 128), Vector2(176, 132), 5, accent)
			# Spiky anime hair + head + fluttering martial headband
			_draw_polygon(img, PackedVector2Array([
				Vector2(102, 74), Vector2(106, 46), Vector2(120, 56), Vector2(132, 38),
				Vector2(142, 54), Vector2(156, 48), Vector2(152, 76)
			]), rim)
			_draw_circle(img, 128, 78, 23, rim)
			_draw_circle(img, 128, 78, 18, fill)
			_draw_rect(img, 107, 62, 149, 71, accent)
			_draw_thick_line(img, Vector2(108, 66), Vector2(46, 86), 8, accent)
			_draw_thick_line(img, Vector2(108, 70), Vector2(58, 106), 5, accent)
			# Fierce glowing eyes + rising short blade with energy edge
			_draw_rect(img, 120, 74, 142, 81, bright)
			_draw_rect(img, 122, 75, 140, 80, accent)
			_draw_thick_line(img, Vector2(174, 134), Vector2(226, 62), 11, rim)
			_draw_thick_line(img, Vector2(176, 132), Vector2(224, 64), 5, accent)
			_draw_thick_line(img, Vector2(180, 126), Vector2(222, 66), 2, bright)

		ChessTypes.PieceType.KNIGHT:
			# Trickster Assassin: sleek masked shinobi, tattered shadow-cloak, crescent eyes, dual curved daggers
			_draw_polygon(img, PackedVector2Array([
				Vector2(56, 228), Vector2(98, 140), Vector2(158, 140), Vector2(204, 228),
				Vector2(172, 228), Vector2(144, 184), Vector2(128, 212), Vector2(112, 184), Vector2(84, 228)
			]), rim)
			_draw_polygon(img, PackedVector2Array([
				Vector2(88, 152), Vector2(104, 92), Vector2(152, 92), Vector2(168, 152)
			]), fill)
			# Shinobi mask hood & tattered scarf ribbons
			_draw_polygon(img, PackedVector2Array([Vector2(102, 98), Vector2(128, 42), Vector2(156, 98)]), rim)
			_draw_thick_line(img, Vector2(110, 96), Vector2(36, 124), 12, rim)
			_draw_thick_line(img, Vector2(112, 96), Vector2(40, 122), 6, accent)
			_draw_thick_line(img, Vector2(114, 104), Vector2(46, 154), 7, accent)
			# Glowing crescent eyes
			_draw_rect(img, 116, 74, 126, 80, accent)
			_draw_rect(img, 134, 74, 144, 80, accent)
			# Dual curved assassin daggers with energy trails
			_draw_thick_line(img, Vector2(160, 128), Vector2(228, 96), 9, rim)
			_draw_thick_line(img, Vector2(162, 128), Vector2(226, 98), 4, accent)
			_draw_thick_line(img, Vector2(96, 136), Vector2(32, 178), 9, rim)
			_draw_thick_line(img, Vector2(94, 136), Vector2(34, 176), 4, accent)

		ChessTypes.PieceType.BISHOP:
			# Arcane Sniper: tall levitating mystic, sharp geometric mitre, orbiting light prisms, railgun-staff
			_draw_polygon(img, PackedVector2Array([
				Vector2(92, 222), Vector2(110, 88), Vector2(146, 88), Vector2(164, 222)
			]), rim)
			_draw_polygon(img, PackedVector2Array([
				Vector2(100, 216), Vector2(115, 96), Vector2(141, 96), Vector2(156, 216)
			]), fill)
			# Central arcane stole & runes
			_draw_rect(img, 123, 102, 133, 214, accent)
			# Sharp geometric mitre hood
			_draw_polygon(img, PackedVector2Array([Vector2(104, 94), Vector2(128, 28), Vector2(152, 94)]), rim)
			_draw_polygon(img, PackedVector2Array([Vector2(112, 90), Vector2(128, 42), Vector2(144, 90)]), fill)
			_draw_circle(img, 128, 76, 9, accent)
			_draw_circle(img, 128, 76, 4, bright)
			# Orbiting geometric light prisms
			for pt in [Vector2(68, 92), Vector2(190, 118), Vector2(74, 154)]:
				_draw_polygon(img, PackedVector2Array([
					pt + Vector2(0, -14), pt + Vector2(10, 0), pt + Vector2(0, 14), pt + Vector2(-10, 0)
				]), accent)
				_draw_circle(img, int(pt.x), int(pt.y), 4, bright)
			# Sleek diagonal railgun-staff
			_draw_thick_line(img, Vector2(58, 206), Vector2(212, 42), 10, rim)
			_draw_thick_line(img, Vector2(62, 202), Vector2(208, 46), 4, accent)
			_draw_circle(img, 206, 48, 16, accent)
			_draw_circle(img, 206, 48, 8, bright)

		ChessTypes.PieceType.ROOK:
			# Unstoppable Juggernaut: colossal interlocking stone-and-iron tower armor, shoulder steam vents, warhammer/tower shield
			_draw_rect(img, 74, 168, 114, 232, rim)
			_draw_rect(img, 142, 168, 182, 232, rim)
			_draw_rect(img, 80, 174, 108, 226, fill)
			_draw_rect(img, 148, 174, 176, 226, fill)
			# Massive armored chestplate
			_draw_rect(img, 58, 84, 198, 178, rim)
			_draw_rect(img, 66, 92, 190, 170, fill)
			# Interlocking magma core slits
			_draw_rect(img, 122, 100, 134, 162, accent)
			_draw_rect(img, 84, 124, 172, 134, accent)
			# Colossal battlement pauldrons + glowing steam vents
			_draw_rect(img, 36, 66, 90, 134, rim)
			_draw_rect(img, 166, 66, 220, 134, rim)
			_draw_rect(img, 42, 74, 84, 126, fill)
			_draw_rect(img, 172, 74, 214, 126, fill)
			_draw_rect(img, 48, 82, 78, 94, accent)
			_draw_rect(img, 178, 82, 208, 94, accent)
			# Tower helm + glowing visor
			_draw_rect(img, 98, 42, 158, 92, rim)
			_draw_rect(img, 104, 48, 152, 86, fill)
			_draw_rect(img, 108, 64, 148, 76, accent)
			_draw_rect(img, 114, 68, 142, 72, bright)

		ChessTypes.PieceType.QUEEN:
			# Sovereign Calamity: high-fashion anime monarch, star-lined flowing cape, floating crown, gravity ring & dark-matter blade
			# Localized gravity distortion ring
			_draw_ellipse(img, 128, 198, 86, 18, Color(accent.r, accent.g, accent.b, 0.45))
			# Flowing royal cape
			_draw_polygon(img, PackedVector2Array([
				Vector2(44, 232), Vector2(92, 92), Vector2(164, 92), Vector2(212, 232)
			]), rim)
			_draw_polygon(img, PackedVector2Array([
				Vector2(66, 226), Vector2(102, 102), Vector2(154, 102), Vector2(190, 226)
			]), fill)
			# Starlight speckles inside cape
			for sp in [Vector2(86, 188), Vector2(114, 156), Vector2(148, 196), Vector2(164, 162), Vector2(102, 210)]:
				_draw_circle(img, int(sp.x), int(sp.y), 3, bright)
			# Head & floating 5-point sovereign crown
			_draw_circle(img, 128, 74, 22, rim)
			_draw_circle(img, 128, 74, 17, fill)
			_draw_polygon(img, PackedVector2Array([
				Vector2(100, 52), Vector2(90, 22), Vector2(116, 42), Vector2(128, 14),
				Vector2(140, 42), Vector2(166, 22), Vector2(156, 52)
			]), gold)
			_draw_rect(img, 116, 70, 140, 77, accent)
			# Reality-cleaving energy blade arc
			_draw_thick_line(img, Vector2(160, 142), Vector2(236, 36), 12, accent)
			_draw_thick_line(img, Vector2(162, 140), Vector2(234, 38), 5, bright)

		ChessTypes.PieceType.KING:
			# Supreme Commander: tall gold-trimmed emperor in battle robes, heavy broadsword planted like a pillar, golden command halo
			_draw_circle(img, 128, 72, 48, Color(0.98, 0.82, 0.28, 0.28))
			_draw_polygon(img, PackedVector2Array([
				Vector2(60, 232), Vector2(90, 92), Vector2(166, 92), Vector2(196, 232)
			]), rim)
			_draw_polygon(img, PackedVector2Array([
				Vector2(76, 226), Vector2(100, 100), Vector2(156, 100), Vector2(180, 226)
			]), fill)
			# Imperial gold trim & shoulder mantle
			_draw_rect(img, 121, 100, 135, 226, gold)
			_draw_rect(img, 86, 94, 170, 112, gold)
			# Head & Imperial Cross Crown
			_draw_circle(img, 128, 72, 23, rim)
			_draw_circle(img, 128, 72, 18, fill)
			_draw_rect(img, 122, 18, 134, 54, gold)
			_draw_rect(img, 106, 30, 150, 42, gold)
			_draw_rect(img, 116, 68, 140, 75, accent)
			# Heavy royal broadsword planted vertically into the board like a pillar
			_draw_thick_line(img, Vector2(198, 56), Vector2(198, 228), 12, rim)
			_draw_thick_line(img, Vector2(198, 60), Vector2(198, 224), 5, gold)
			_draw_thick_line(img, Vector2(198, 64), Vector2(198, 220), 2, bright)
			_draw_rect(img, 172, 92, 224, 104, gold)

# --- Fast pixel raster helpers ---
static func _blend_pixel(img: Image, x: int, y: int, col: Color) -> void:
	if x < 0 or x >= TEX_SIZE or y < 0 or y >= TEX_SIZE:
		return
	if col.a >= 0.999 or col.a <= 0.001:
		img.set_pixel(x, y, col)
	else:
		var dst := img.get_pixel(x, y)
		img.set_pixel(x, y, dst.blend(col))

static func _draw_rect(img: Image, x0: int, y0: int, x1: int, y1: int, col: Color) -> void:
	var min_x := clampi(mini(x0, x1), 0, TEX_SIZE - 1)
	var max_x := clampi(maxi(x0, x1), 0, TEX_SIZE - 1)
	var min_y := clampi(mini(y0, y1), 0, TEX_SIZE - 1)
	var max_y := clampi(maxi(y0, y1), 0, TEX_SIZE - 1)
	for y in range(min_y, max_y + 1):
		for x in range(min_x, max_x + 1):
			_blend_pixel(img, x, y, col)

static func _draw_circle(img: Image, cx: int, cy: int, r: int, col: Color) -> void:
	var r2 := r * r
	for y in range(maxi(0, cy - r), mini(TEX_SIZE - 1, cy + r) + 1):
		var dy := y - cy
		for x in range(maxi(0, cx - r), mini(TEX_SIZE - 1, cx + r) + 1):
			var dx := x - cx
			if dx * dx + dy * dy <= r2:
				_blend_pixel(img, x, y, col)

static func _draw_ellipse(img: Image, cx: int, cy: int, rx: int, ry: int, col: Color) -> void:
	var rx2 := float(rx * rx)
	var ry2 := float(ry * ry)
	for y in range(maxi(0, cy - ry), mini(TEX_SIZE - 1, cy + ry) + 1):
		var dy := float(y - cy)
		for x in range(maxi(0, cx - rx), mini(TEX_SIZE - 1, cx + rx) + 1):
			var dx := float(x - cx)
			if (dx * dx) / rx2 + (dy * dy) / ry2 <= 1.0:
				_blend_pixel(img, x, y, col)

static func _draw_trapezoid(img: Image, bx0: int, bx1: int, tx0: int, tx1: int, top_y: int, bot_y: int, col: Color) -> void:
	if bot_y <= top_y:
		return
	for y in range(maxi(0, top_y), mini(TEX_SIZE - 1, bot_y) + 1):
		var t := float(y - top_y) / float(bot_y - top_y)
		var x0 := int(round(lerpf(float(tx0), float(bx0), t)))
		var x1 := int(round(lerpf(float(tx1), float(bx1), t)))
		for x in range(maxi(0, mini(x0, x1)), mini(TEX_SIZE - 1, maxi(x0, x1)) + 1):
			_blend_pixel(img, x, y, col)

static func _draw_thick_line(img: Image, a: Vector2, b: Vector2, thickness: int, col: Color) -> void:
	var steps := maxi(int(a.distance_to(b)), 1)
	var r := maxi(floori(float(thickness) * 0.5), 1)
	for i in range(steps + 1):
		var p := a.lerp(b, float(i) / float(steps))
		_draw_circle(img, int(p.x), int(p.y), r, col)

static func _draw_polygon(img: Image, pts: PackedVector2Array, col: Color) -> void:
	if pts.size() < 3:
		return
	var min_y := TEX_SIZE
	var max_y := 0
	for p in pts:
		min_y = mini(min_y, int(p.y))
		max_y = maxi(max_y, int(p.y))
	min_y = clampi(min_y, 0, TEX_SIZE - 1)
	max_y = clampi(max_y, 0, TEX_SIZE - 1)

	for y in range(min_y, max_y + 1):
		var nodes: Array[float] = []
		var j := pts.size() - 1
		for i in range(pts.size()):
			var pi := pts[i]
			var pj := pts[j]
			if (pi.y < float(y) and pj.y >= float(y)) or (pj.y < float(y) and pi.y >= float(y)):
				var x := pi.x + (float(y) - pi.y) / (pj.y - pi.y) * (pj.x - pi.x)
				nodes.append(x)
			j = i
		nodes.sort()
		var idx := 0
		while idx + 1 < nodes.size():
			var x0 := clampi(int(nodes[idx]), 0, TEX_SIZE - 1)
			var x1 := clampi(int(nodes[idx + 1]), 0, TEX_SIZE - 1)
			for x in range(x0, x1 + 1):
				_blend_pixel(img, x, y, col)
			idx += 2
