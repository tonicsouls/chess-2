class_name ChessTypes
extends RefCounted

enum ColorSide {
	WHITE = 0,
	BLACK = 1,
}

enum PieceType {
	NONE = 0,
	PAWN = 1,
	KNIGHT = 2,
	BISHOP = 3,
	ROOK = 4,
	QUEEN = 5,
	KING = 6,
}

enum GameStatus {
	ONGOING = 0,
	CHECK = 1,
	CHECKMATE = 2,
	STALEMATE = 3,
	DRAW_50_MOVE = 4,
	DRAW_REPETITION = 5,
	DRAW_INSUFFICIENT = 6,
}

const PIECE_VALUES := {
	PieceType.NONE: 0,
	PieceType.PAWN: 1,
	PieceType.KNIGHT: 3,
	PieceType.BISHOP: 3,
	PieceType.ROOK: 5,
	PieceType.QUEEN: 9,
	PieceType.KING: 100,
}

const PIECE_NAMES_EN := {
	PieceType.PAWN: "Pawn",
	PieceType.KNIGHT: "Knight",
	PieceType.BISHOP: "Bishop",
	PieceType.ROOK: "Rook",
	PieceType.QUEEN: "Queen",
	PieceType.KING: "King",
}

const PIECE_NAMES_JP := {
	PieceType.PAWN: "ポーン",
	PieceType.KNIGHT: "ナイト",
	PieceType.BISHOP: "ビショップ",
	PieceType.ROOK: "ルーク",
	PieceType.QUEEN: "クイーン",
	PieceType.KING: "キング",
}

const ARCHETYPE_TITLES_EN := {
	PieceType.PAWN: "The Underdog Protagonist",
	PieceType.KNIGHT: "The Trickster Assassin",
	PieceType.BISHOP: "The Arcane Sniper",
	PieceType.ROOK: "The Unstoppable Juggernaut",
	PieceType.QUEEN: "The Sovereign Calamity",
	PieceType.KING: "The Supreme Commander",
}

const ARCHETYPE_TITLES_JP := {
	PieceType.PAWN: "不屈の前衛",
	PieceType.KNIGHT: "影の暗殺者",
	PieceType.BISHOP: "秘術の狙撃手",
	PieceType.ROOK: "鉄壁の重戦車",
	PieceType.QUEEN: "絶対なる災厄",
	PieceType.KING: "至高の統率者",
}

static func opposite_color(col: int) -> int:
	return ColorSide.BLACK if col == ColorSide.WHITE else ColorSide.WHITE

static func square_to_algebraic(sq: Vector2i) -> String:
	var file_char := char(97 + clampi(sq.x, 0, 7)) # 'a'..'h'
	var rank_char := str(clampi(sq.y, 0, 7) + 1)    # '1'..'8'
	return file_char + rank_char

static func algebraic_to_square(alg: String) -> Vector2i:
	if alg.length() < 2:
		return Vector2i(-1, -1)
	var x := alg.unicode_at(0) - 97
	var y := int(alg.substr(1, 1)) - 1
	return Vector2i(x, y)

static func is_valid_square(sq: Vector2i) -> bool:
	return sq.x >= 0 and sq.x < 8 and sq.y >= 0 and sq.y < 8

static func piece_letter(ptype: int) -> String:
	match ptype:
		PieceType.KNIGHT: return "N"
		PieceType.BISHOP: return "B"
		PieceType.ROOK: return "R"
		PieceType.QUEEN: return "Q"
		PieceType.KING: return "K"
		_: return ""

class PieceData extends RefCounted:
	var type: int = PieceType.NONE
	var color: int = ColorSide.WHITE
	var id: int = -1
	var has_moved: bool = false

	func _init(p_type: int = PieceType.NONE, p_color: int = ColorSide.WHITE, p_id: int = -1, p_moved: bool = false) -> void:
		type = p_type
		color = p_color
		id = p_id
		has_moved = p_moved

	func duplicate_piece() -> PieceData:
		return PieceData.new(type, color, id, has_moved)

class ChessMove extends RefCounted:
	var from_sq: Vector2i = Vector2i(-1, -1)
	var to_sq: Vector2i = Vector2i(-1, -1)
	var piece_type: int = PieceType.NONE
	var piece_color: int = ColorSide.WHITE
	var piece_id: int = -1
	var captured_type: int = PieceType.NONE
	var captured_color: int = ColorSide.WHITE
	var captured_id: int = -1
	var promotion_type: int = PieceType.NONE
	var is_castling_kingside: bool = false
	var is_castling_queenside: bool = false
	var is_en_passant: bool = false
	var en_passant_captured_sq: Vector2i = Vector2i(-1, -1)

	func is_capture() -> bool:
		return captured_type != PieceType.NONE

	func is_castling() -> bool:
		return is_castling_kingside or is_castling_queenside

	func is_promotion() -> bool:
		return promotion_type != PieceType.NONE

	func same_endpoints(other: ChessMove) -> bool:
		return from_sq == other.from_sq and to_sq == other.to_sq and promotion_type == other.promotion_type

class TacticalContext extends RefCounted:
	var move: ChessMove
	var resulting_status: int = GameStatus.ONGOING
	var gives_check: bool = false
	var is_checkmate: bool = false
	var is_stalemate: bool = false
	var is_draw: bool = false
	var is_underdog_capture: bool = false
	var is_sovereign_duel: bool = false
	var is_revenge_capture: bool = false
	var is_fork: bool = false
	var forked_squares: Array[Vector2i] = []
	var is_central_contestation: bool = false
	var is_opening_first_move: bool = false
	var is_protected_move: bool = false
	var is_evading_check: bool = false
	var is_bishop_pin: bool = false
	var is_rook_sacrifice: bool = false
	var is_queen_bait: bool = false
	var mover_desperate: bool = false
	var defender_desperate: bool = false
	var tension_delta: int = 0
	var new_tension: int = 0
	var san: String = ""
	var move_quality: String = "" # "", "brilliant", "excellent", "blunder"
	var avenged_ally_type: int = PieceType.NONE # Non-NONE ONLY when killing the exact enemy who killed an ally!
	var fallen_allies_count: int = 0
	var checking_king_sq: Vector2i = Vector2i(-1, -1)
	var pawn_rank_progress: int = 0

	func is_high_stakes_clash() -> bool:
		return move != null and move.is_capture() and (is_underdog_capture or is_sovereign_duel or is_revenge_capture)
