class_name AudioManager
extends Node

const SAMPLE_RATE := 22050
const CUSTOM_AUDIO_DIR := "res://assets/audio/"

static var instance: AudioManager = null

var _sfx_cache: Dictionary = {}
var _sfx_players: Array[AudioStreamPlayer] = []
var _narrator_player: AudioStreamPlayer
var _voice_player: AudioStreamPlayer
var _bgm_player: AudioStreamPlayer
var _current_bgm_name: String = ""
var _bgm_base_db: float = -4.0
var _bgm_tween: Tween = null

func _enter_tree() -> void:
	instance = self

func _ready() -> void:
	for i in range(8):
		var p := AudioStreamPlayer.new()
		p.bus = "SFX"
		add_child(p)
		_sfx_players.append(p)

	_narrator_player = AudioStreamPlayer.new()
	_narrator_player.bus = "Narrator"
	add_child(_narrator_player)

	_voice_player = AudioStreamPlayer.new()
	_voice_player.bus = "Voice"
	add_child(_voice_player)

	_bgm_player = AudioStreamPlayer.new()
	_bgm_player.bus = "BGM"
	add_child(_bgm_player)

	_build_procedural_sfx()

static func play_sfx(sfx_name: String, volume_db: float = 0.0, pitch_scale: float = 1.0) -> void:
	if instance != null:
		instance._play_sfx_inst(sfx_name, volume_db, pitch_scale)

func _play_sfx_inst(sfx_name: String, volume_db: float = 0.0, pitch_scale: float = 1.0) -> void:
	var stream := _get_stream(sfx_name)
	if stream == null:
		return
	for p in _sfx_players:
		if not p.playing:
			p.stream = stream
			p.volume_db = volume_db
			p.pitch_scale = pitch_scale
			p.play()
			return
	var first := _sfx_players[0]
	first.stream = stream
	first.volume_db = volume_db
	first.pitch_scale = pitch_scale
	first.play()

static func play_narrator_cue(clip_name: String = "narrator_gong", volume_db: float = -2.0) -> void:
	if instance != null:
		instance._play_narrator_cue_inst(clip_name, volume_db)

func _play_narrator_cue_inst(clip_name: String = "narrator_gong", volume_db: float = -2.0) -> void:
	var stream := _get_stream(clip_name)
	if stream == null and clip_name != "narrator_gong":
		stream = _get_stream("narrator_gong")
	if stream == null:
		return
	_narrator_player.stream = stream
	_narrator_player.volume_db = volume_db
	_narrator_player.pitch_scale = 1.0
	_narrator_player.play()

static func play_voice_blip(piece_type: int, is_narrator: bool = false) -> void:
	if instance != null:
		instance._play_voice_blip_inst(piece_type, is_narrator)

func _play_voice_blip_inst(piece_type: int, is_narrator: bool = false) -> void:
	var player := _narrator_player if is_narrator else _voice_player
	var key := "blip_narrator" if is_narrator else "blip_piece"
	var stream := _get_stream(key)
	if stream == null:
		return
	var base_pitch := 0.72 if is_narrator else _pitch_for_piece(piece_type)
	player.stream = stream
	player.volume_db = -10.0 if is_narrator else -9.0
	player.pitch_scale = base_pitch * randf_range(0.95, 1.06)
	player.play()

func _pitch_for_piece(ptype: int) -> float:
	match ptype:
		ChessTypes.PieceType.PAWN: return 1.18
		ChessTypes.PieceType.KNIGHT: return 1.05
		ChessTypes.PieceType.BISHOP: return 0.96
		ChessTypes.PieceType.ROOK: return 0.68
		ChessTypes.PieceType.QUEEN: return 1.12
		ChessTypes.PieceType.KING: return 0.78
		_: return 1.0

func _get_stream(sfx_name: String) -> AudioStream:
	# Allow drop-in custom .mp3 / .ogg / .wav files in res://assets/audio/
	for ext in [".mp3", ".ogg", ".wav"]:
		var path: String = CUSTOM_AUDIO_DIR + sfx_name + str(ext)
		if ResourceLoader.exists(path):
			return load(path) as AudioStream
		if ext == ".mp3" and FileAccess.file_exists(path):
			var mp3 := AudioStreamMP3.new()
			mp3.data = FileAccess.get_file_as_bytes(path)
			return mp3
	return _sfx_cache.get(sfx_name, null)

static func play_bgm(track_name: String, volume_db: float = -4.0, loop: bool = true, restart_if_same: bool = false) -> void:
	if instance != null:
		instance._play_bgm_inst(track_name, volume_db, loop, restart_if_same)

func _play_bgm_inst(track_name: String, volume_db: float = -4.0, loop: bool = true, restart_if_same: bool = false) -> void:
	if _current_bgm_name == track_name and _bgm_player.playing and not restart_if_same:
		_set_bgm_ducked_inst(false, 0.35)
		return
	var stream := _get_stream(track_name)
	if stream == null:
		return
	if stream is AudioStreamMP3:
		(stream as AudioStreamMP3).loop = loop
	elif stream is AudioStreamOggVorbis:
		(stream as AudioStreamOggVorbis).loop = loop
	_current_bgm_name = track_name
	_bgm_base_db = volume_db
	if _bgm_tween != null and _bgm_tween.is_running():
		_bgm_tween.kill()
	_bgm_player.stream = stream
	_bgm_player.volume_db = volume_db
	_bgm_player.play()

static func set_bgm_ducked(ducked: bool, fade_time: float = 0.35) -> void:
	if instance != null:
		instance._set_bgm_ducked_inst(ducked, fade_time)

func _set_bgm_ducked_inst(ducked: bool, fade_time: float = 0.35) -> void:
	if _bgm_player == null or not _bgm_player.playing:
		return
	if _bgm_tween != null and _bgm_tween.is_running():
		_bgm_tween.kill()
	var target_db := (_bgm_base_db - 10.0) if ducked else _bgm_base_db
	_bgm_tween = create_tween()
	_bgm_tween.tween_property(_bgm_player, "volume_db", target_db, fade_time)

static func stop_bgm(fade_time: float = 0.6) -> void:
	if instance != null:
		instance._stop_bgm_inst(fade_time)

func _stop_bgm_inst(fade_time: float = 0.6) -> void:
	if _bgm_player == null or not _bgm_player.playing:
		return
	if _bgm_tween != null and _bgm_tween.is_running():
		_bgm_tween.kill()
	_bgm_tween = create_tween()
	_bgm_tween.tween_property(_bgm_player, "volume_db", -60.0, fade_time)
	_bgm_tween.tween_callback(func():
		_bgm_player.stop()
		_current_bgm_name = ""
	)

func _build_procedural_sfx() -> void:
	_sfx_cache["wood_tap"] = _gen_wood_tap()
	_sfx_cache["marble_select"] = _gen_marble_select()
	_sfx_cache["sub_bass_drop"] = _gen_sub_bass_drop()
	_sfx_cache["sword_draw"] = _gen_sword_draw()
	_sfx_cache["katana_shing"] = _gen_katana_shing()
	_sfx_cache["impact_boom"] = _gen_impact_boom()
	_sfx_cache["check_heartbeat"] = _gen_heartbeat()
	_sfx_cache["glass_shatter"] = _gen_glass_shatter()
	_sfx_cache["stone_rumble"] = _gen_stone_rumble()
	_sfx_cache["lightning_surge"] = _gen_lightning_surge()
	_sfx_cache["narrator_gong"] = _gen_narrator_gong()
	_sfx_cache["blip_piece"] = _gen_blip(420.0, 0.045)
	_sfx_cache["blip_narrator"] = _gen_blip(165.0, 0.055)

func _make_wav(samples: PackedFloat32Array) -> AudioStreamWAV:
	var bytes := PackedByteArray()
	bytes.resize(samples.size() * 2)
	for i in range(samples.size()):
		var s := clampf(samples[i], -1.0, 1.0)
		var v := int(round(s * 32767.0))
		bytes[i * 2] = v & 0xFF
		bytes[i * 2 + 1] = (v >> 8) & 0xFF
	var wav := AudioStreamWAV.new()
	wav.format = AudioStreamWAV.FORMAT_16_BITS
	wav.mix_rate = SAMPLE_RATE
	wav.stereo = false
	wav.data = bytes
	return wav

func _gen_wood_tap() -> AudioStreamWAV:
	var n := int(SAMPLE_RATE * 0.09)
	var out := PackedFloat32Array()
	out.resize(n)
	for i in range(n):
		var t := float(i) / SAMPLE_RATE
		var env := exp(-t * 58.0)
		var tone := sin(TAU * 240.0 * t) * 0.55 + sin(TAU * 680.0 * t) * 0.30
		var click := randf_range(-1.0, 1.0) * exp(-t * 140.0) * 0.35
		out[i] = (tone + click) * env * 0.75
	return _make_wav(out)

func _gen_marble_select() -> AudioStreamWAV:
	var n := int(SAMPLE_RATE * 0.07)
	var out := PackedFloat32Array()
	out.resize(n)
	for i in range(n):
		var t := float(i) / SAMPLE_RATE
		var env := exp(-t * 65.0)
		out[i] = (sin(TAU * 520.0 * t) * 0.5 + sin(TAU * 1240.0 * t) * 0.25) * env * 0.55
	return _make_wav(out)

func _gen_sub_bass_drop() -> AudioStreamWAV:
	var n := int(SAMPLE_RATE * 0.48)
	var out := PackedFloat32Array()
	out.resize(n)
	var phase := 0.0
	for i in range(n):
		var t := float(i) / SAMPLE_RATE
		var freq := lerpf(115.0, 36.0, clampf(t / 0.38, 0.0, 1.0))
		phase += TAU * freq / SAMPLE_RATE
		var env := minf(t / 0.015, 1.0) * exp(-t * 4.8)
		out[i] = tanh(sin(phase) * 1.8) * env * 0.85
	return _make_wav(out)

func _gen_sword_draw() -> AudioStreamWAV:
	var n := int(SAMPLE_RATE * 0.32)
	var out := PackedFloat32Array()
	out.resize(n)
	for i in range(n):
		var t := float(i) / SAMPLE_RATE
		var env := sin(PI * clampf(t / 0.32, 0.0, 1.0)) * exp(-t * 3.0)
		var metal := sin(TAU * (1800.0 + t * 2400.0) * t) * 0.35 + sin(TAU * 3150.0 * t) * 0.25
		var scrape := randf_range(-1.0, 1.0) * 0.28
		out[i] = (metal + scrape) * env * 0.65
	return _make_wav(out)

func _gen_katana_shing() -> AudioStreamWAV:
	var n := int(SAMPLE_RATE * 0.55)
	var out := PackedFloat32Array()
	out.resize(n)
	for i in range(n):
		var t := float(i) / SAMPLE_RATE
		var env := minf(t / 0.008, 1.0) * exp(-t * 5.2)
		var s := sin(TAU * 2650.0 * t) * 0.42 + sin(TAU * 4120.0 * t) * 0.32 + sin(TAU * 6280.0 * t) * 0.18
		var slash := randf_range(-1.0, 1.0) * exp(-t * 38.0) * 0.35
		out[i] = (s + slash) * env * 0.72
	return _make_wav(out)

func _gen_impact_boom() -> AudioStreamWAV:
	var n := int(SAMPLE_RATE * 0.42)
	var out := PackedFloat32Array()
	out.resize(n)
	var phase := 0.0
	for i in range(n):
		var t := float(i) / SAMPLE_RATE
		var freq := lerpf(160.0, 42.0, clampf(t / 0.18, 0.0, 1.0))
		phase += TAU * freq / SAMPLE_RATE
		var punch := tanh(sin(phase) * 2.2) * exp(-t * 8.5)
		var crack := randf_range(-1.0, 1.0) * exp(-t * 28.0) * 0.65
		out[i] = clampf((punch * 0.8 + crack * 0.55), -1.0, 1.0) * 0.9
	return _make_wav(out)

func _gen_heartbeat() -> AudioStreamWAV:
	var n := int(SAMPLE_RATE * 0.62)
	var out := PackedFloat32Array()
	out.resize(n)
	for i in range(n):
		var t := float(i) / SAMPLE_RATE
		var thump1 := sin(TAU * 58.0 * t) * exp(-t * 18.0)
		var t2 := maxf(t - 0.22, 0.0)
		var thump2 := (sin(TAU * 52.0 * t2) * exp(-t2 * 15.0)) if t >= 0.22 else 0.0
		out[i] = tanh((thump1 + thump2 * 0.85) * 1.9) * 0.85
	return _make_wav(out)

func _gen_glass_shatter() -> AudioStreamWAV:
	var n := int(SAMPLE_RATE * 0.65)
	var out := PackedFloat32Array()
	out.resize(n)
	for i in range(n):
		var t := float(i) / SAMPLE_RATE
		var env := exp(-t * 4.5)
		var chime := sin(TAU * 3200.0 * t) * 0.28 + sin(TAU * 4780.0 * t) * 0.22 + sin(TAU * 5910.0 * t) * 0.16
		var shards := randf_range(-1.0, 1.0) * exp(-t * 10.0) * 0.55
		out[i] = (chime + shards) * env * 0.72
	return _make_wav(out)

func _gen_stone_rumble() -> AudioStreamWAV:
	var n := int(SAMPLE_RATE * 0.55)
	var out := PackedFloat32Array()
	out.resize(n)
	var lp := 0.0
	for i in range(n):
		var t := float(i) / SAMPLE_RATE
		var env := minf(t / 0.04, 1.0) * exp(-t * 3.8)
		var raw := randf_range(-1.0, 1.0)
		lp = lerpf(lp, raw, 0.12)
		var sub := sin(TAU * 62.0 * t) * 0.45
		out[i] = tanh((lp * 1.4 + sub) * env) * 0.8
	return _make_wav(out)

func _gen_lightning_surge() -> AudioStreamWAV:
	var n := int(SAMPLE_RATE * 0.5)
	var out := PackedFloat32Array()
	out.resize(n)
	for i in range(n):
		var t := float(i) / SAMPLE_RATE
		var env := minf(t / 0.02, 1.0) * exp(-t * 4.2)
		var buzz: float = sign(sin(TAU * (180.0 + sin(TAU * 35.0 * t) * 90.0) * t)) * 0.3
		var crackle := randf_range(-1.0, 1.0) * (0.7 if (i % 17) < 5 else 0.15)
		out[i] = (buzz + crackle * 0.5) * env * 0.72
	return _make_wav(out)

func _gen_narrator_gong() -> AudioStreamWAV:
	var n := int(SAMPLE_RATE * 0.85)
	var out := PackedFloat32Array()
	out.resize(n)
	for i in range(n):
		var t := float(i) / SAMPLE_RATE
		var env := minf(t / 0.02, 1.0) * exp(-t * 2.8)
		var s := sin(TAU * 110.0 * t) * 0.5 + sin(TAU * 165.0 * t) * 0.3 + sin(TAU * 221.0 * t) * 0.2
		out[i] = tanh(s * 1.4) * env * 0.78
	return _make_wav(out)

func _gen_blip(freq: float, duration: float) -> AudioStreamWAV:
	var n := int(SAMPLE_RATE * duration)
	var out := PackedFloat32Array()
	out.resize(n)
	for i in range(n):
		var t := float(i) / SAMPLE_RATE
		var env := minf(t / 0.004, 1.0) * exp(-t * 42.0)
		out[i] = (sin(TAU * freq * t) * 0.7 + sin(TAU * freq * 2.0 * t) * 0.25) * env * 0.55
	return _make_wav(out)
