class_name GameSettings
extends Node

signal language_changed(lang: String)
signal pacing_changed(pacing_mode: int)
signal settings_changed
signal play_unlocked(play_id: String)

enum Pacing {
	FULL_DRAMA = 0,
	SNAPPY = 1,
}

enum Difficulty {
	CASUAL = 0,
	TACTICAL = 1,
	SHONEN_MASTER = 2,
}

const CONFIG_PATH := "user://chess2_settings.cfg"

static var instance: GameSettings = null
static var language: String = "en" # "en" or "jp"
static var pacing: int = Pacing.FULL_DRAMA
static var ai_difficulty: int = Difficulty.TACTICAL
static var player_color: int = 0 # 0 = White, 1 = Black
static var muted: bool = false
static var narrator_enabled: bool = true
static var unlocked_plays: Dictionary = {}

static var bus_volumes := {
	"Master": 0.85,
	"BGM": 0.65,
	"SFX": 0.90,
	"Narrator": 0.95,
	"Voice": 0.90,
}

func _enter_tree() -> void:
	instance = self

func _ready() -> void:
	load_settings()
	apply_audio_settings()

static func set_language(lang: String) -> void:
	var normalized := "jp" if lang.to_lower() == "jp" else "en"
	if language == normalized:
		return
	language = normalized
	save_settings()
	if instance != null:
		instance.language_changed.emit(language)
		instance.settings_changed.emit()

static func toggle_language() -> void:
	set_language("jp" if language == "en" else "en")

static func set_pacing(mode: int) -> void:
	if pacing == mode:
		return
	pacing = mode
	save_settings()
	if instance != null:
		instance.pacing_changed.emit(pacing)
		instance.settings_changed.emit()

static func toggle_pacing() -> void:
	set_pacing(Pacing.SNAPPY if pacing == Pacing.FULL_DRAMA else Pacing.FULL_DRAMA)

static func get_duration_scale() -> float:
	return 0.55 if pacing == Pacing.SNAPPY else 1.0

static func set_ai_difficulty(diff: int) -> void:
	ai_difficulty = clampi(diff, Difficulty.CASUAL, Difficulty.SHONEN_MASTER)
	save_settings()
	if instance != null:
		instance.settings_changed.emit()

static func set_player_color(col: int) -> void:
	player_color = 0 if col == 0 else 1
	save_settings()
	if instance != null:
		instance.settings_changed.emit()

static func set_muted(is_muted: bool) -> void:
	muted = is_muted
	apply_audio_settings()
	save_settings()
	if instance != null:
		instance.settings_changed.emit()

static func set_narrator_enabled(enabled: bool) -> void:
	narrator_enabled = enabled
	save_settings()
	if instance != null:
		instance.settings_changed.emit()

static func toggle_narrator() -> void:
	set_narrator_enabled(not narrator_enabled)

static func set_bus_volume(bus_name: String, linear_val: float) -> void:
	bus_volumes[bus_name] = clampf(linear_val, 0.0, 1.0)
	apply_audio_settings()
	save_settings()
	if instance != null:
		instance.settings_changed.emit()

static func apply_audio_settings() -> void:
	var master_idx := AudioServer.get_bus_index("Master")
	if master_idx >= 0:
		AudioServer.set_bus_mute(master_idx, muted)
	for bus_name in bus_volumes.keys():
		var idx := AudioServer.get_bus_index(bus_name)
		if idx >= 0:
			var lin: float = bus_volumes[bus_name]
			var db := linear_to_db(maxf(lin, 0.0001))
			if lin <= 0.001:
				db = -80.0
			AudioServer.set_bus_volume_db(idx, db)

static func pick_text(en_text: String, jp_text: String) -> String:
	return jp_text if language == "jp" else en_text

static func unlock_play(play_id: String) -> bool:
	if play_id.is_empty():
		return false
	if unlocked_plays.has(play_id):
		return false
	unlocked_plays[play_id] = true
	save_settings()
	if instance != null:
		instance.play_unlocked.emit(play_id)
	return true

static func is_play_unlocked(play_id: String) -> bool:
	return unlocked_plays.has(play_id)

static func save_settings() -> void:
	var cfg := ConfigFile.new()
	cfg.set_value("general", "language", language)
	cfg.set_value("general", "pacing", pacing)
	cfg.set_value("general", "ai_difficulty", ai_difficulty)
	cfg.set_value("general", "player_color", player_color)
	cfg.set_value("general", "narrator_enabled", narrator_enabled)
	cfg.set_value("audio", "muted", muted)
	for bus_name in bus_volumes.keys():
		cfg.set_value("audio", bus_name, bus_volumes[bus_name])
	cfg.set_value("codex", "unlocked_plays", unlocked_plays.keys())
	cfg.save(CONFIG_PATH)

static func load_settings() -> void:
	var cfg := ConfigFile.new()
	if cfg.load(CONFIG_PATH) != OK:
		return
	language = str(cfg.get_value("general", "language", "en"))
	pacing = int(cfg.get_value("general", "pacing", Pacing.FULL_DRAMA))
	ai_difficulty = int(cfg.get_value("general", "ai_difficulty", Difficulty.TACTICAL))
	player_color = int(cfg.get_value("general", "player_color", 0))
	narrator_enabled = bool(cfg.get_value("general", "narrator_enabled", true))
	muted = bool(cfg.get_value("audio", "muted", false))
	for bus_name in bus_volumes.keys():
		bus_volumes[bus_name] = float(cfg.get_value("audio", bus_name, bus_volumes[bus_name]))
	unlocked_plays.clear()
	var saved_keys: Variant = cfg.get_value("codex", "unlocked_plays", [])
	if saved_keys is Array:
		for k in saved_keys:
			unlocked_plays[str(k)] = true
