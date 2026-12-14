# Chess 2 (Anime Battle Chess) — Development Plan

This checklist tracks every system and milestone for building **Chess 2** in Godot 4.7 (`2.5D`, `gl_compatibility`, Desktop + Web + Touchscreen).

---

## Phase 1: Core Game, Unique Animations, JJK Narrator & Audio

### 1. Project Architecture & Data Foundations
- [x] Set up folder structure (`scenes/`, `scripts/chess/`, `scripts/ai/`, `scripts/board/`, `scripts/cinematics/`, `scripts/dialogue/`, `scripts/audio/`, `shaders/`, `assets/`)
- [x] Configure Godot audio buses (`Master`, `BGM`, `SFX`, `Narrator`, `Voice`)
- [x] Create global game state & settings autoload (language `EN`/`JP`, cutscene pacing, audio volumes, difficulty)
- [x] Define `MoveEvent` & `TacticalContext` data structures (captures, underdog captures, revenge captures, forks, checks, castling, en passant, promotion, desperation, checkmate)

### 2. FIDE Chess Engine & CPU AI
- [x] Implement deterministic board representation (8×8 state, turn, castling rights, en passant target, halfmove/fullmove clocks, position history)
- [x] Implement 100% FIDE-legal move generation for all 6 pieces (including pins, check evasion, castling through/out of check, en passant legality)
- [x] Implement end-of-game detection (checkmate, stalemate, 50-move rule, threefold repetition, insufficient material)
- [x] Implement **Tactical Pattern Detector** (underdog capture, equal sovereign duel, revenge capture, knight fork, check, desperation ≥ 5 material deficit)
- [x] Build **Built-in GDScript CPU AI** (minimax with alpha-beta pruning, piece-square tables, move ordering, and selectable difficulty levels)
- [x] Add automated unit tests verifying FIDE rules (castling, en passant, promotion, checkmate, stalemate, perft/edge cases)

### 3. 2.5D Board, Camera Rig & Touch/Mouse Controls
- [x] Build 3D minimalist walnut/slate board in `MainScene` with clean neutral lighting ("Deceptive Calm")
- [x] Build `CameraRig` (`Camera3D`) supporting neutral top-down/isometric view, whip-pans, ground-level dutch angles, focal zooms, and directional screen shake
- [x] Implement **Dual-Form Piece Nodes (`Sprite3D`)**:
  - [x] Neutral state: crisp minimalist classic chess piece icons with subtle idle breathing/auras
  - [x] Combat state: stylized anime warrior silhouettes/bodies that emerge during moves, captures, clashes, and cut-ins
- [x] Implement **Touch & Mouse Input** (raycasted board selection):
  - [x] Tap/click piece to select → highlight legal target seals → tap/click destination to move
  - [x] Drag-and-drop piece smoothly with hover anticipation and snap-to-tile
- [x] Add **Tension Gauge (0–100%)** UI framing the board rim with passive/aggressive charge spikes and aura threshold at 50% / 100%

### 4. Cinematic Combat Engine & All 6 Unique Piece Animations
- [x] Build modular `ChoreographyRunner` (async timeline supporting camera keyframes, hit-stop micro-freezes 80–120ms, shader flashes, particle bursts, audio cues, and Skip/Fast-Forward)
- [x] Build core anime shaders:
  - [x] Monochrome high-contrast manga impact frame shader (2–4 frames)
  - [x] Speed-lines & radial focus vignette shader
  - [x] Chromatic aberration wave shader (Check / high impact)
  - [x] Piece aura & desperation red-eye flare shader
- [x] Implement unique movement & capture choreography for all 6 archetypes:
  - [x] **Pawn (The Underdog Protagonist):** Grounded brawler dash, rising uppercut/blade strike, intensifying rank-up eye glow, *Giant Slayer* cut-in on major captures
  - [x] **Knight (The Trickster Assassin):** Smoke dissolve, vertical shadow-leap off-screen, meteor slam, *Fork Execution* multi-afterimage lock
  - [x] **Bishop (The Arcane Sniper):** Levitation charge, diagonal prism sigils, full-board kinetic laser snipe
  - [x] **Rook (The Unstoppable Juggernaut):** Linear jet-charge with steam/sparks, ground trench trail, full-body tackle shatter
  - [x] **Queen (The Sovereign / Calamity):** Instant spatial warp/flash-step, dark-matter lightning, reality-cleaving arc, *Queen vs. Queen* split-screen clash
  - [x] **King (The Supreme Commander):** Stoic cape-deflection/micro-parry when evading checks, heavy royal claymore counter-strike

### 5. Special Interaction Animations
- [x] **Castling (The Great Wall):** Lateral King step + Rook inward charge, erupting stone fortress gate between them, back-to-back warrior salute cut-in
- [x] **Google En Passant:** Katana flash-dash behind bypassed pawn, freeze frame, blade sheathe, clean split into glowing dust + blazing horizontal tile slice
- [x] **Check Declaration:** Chromatic aberration wave, red *危 (Peril)* kanji flash, heartbeat thud, unbroken laser sight on enemy King
- [x] **Pawn Promotion (The Ascension):** Clock freeze, twilight dim, lightning surge, transformation into chosen piece with Promotion Selector UI (touch-friendly)
- [x] **Desperate Stand (Awakened Zone):** Persistent red eye-flare/static when down ≥ 5 material + gritty recapture cut-ins
- [x] **Checkmate (Reality Shatter):** UI strip-away, fatal finisher blow, monochrome inked manga victory frame, King crystal shatter, return to calm board

### 6. JJK-Style Narrator & Piece Monologue System
- [x] Build **JJK Narrator Overlay**: dramatic slow-mo/vignette freeze, high-contrast anime typography explaining tactics/techniques, bottom caption bar, and **Skip / Fast-Forward button**
- [x] Build **Piece Monologue Cut-In Banner**: diagonal anime portrait/warrior silhouette + character name + personality-driven battle dialogue in bottom captions
- [x] Create bilingual dialogue database (`EN` + `JP` text) covering all 6 piece personalities and narrator explanations for checks, forks, underdogs, revenge, castling, en passant, promotion, desperation, and checkmate
- [x] Wire live **EN / JP Language Toggle** and **Pacing Mode** (Full Drama / Snappy) in HUD/Settings

### 7. Procedural SFX & Audio Pipeline
- [x] Generate & wire procedural `.wav` SFX assets:
  - [x] Calm state: dry wood-on-felt clicks, marble taps, subtle room/clock ticks
  - [x] Combat state: sub-bass 40Hz drop, sword draw, katana *shing*, hit-stop boom, glass/crystal shatter, heartbeat thud, lightning crackle
  - [x] Character & Narrator voice-blips (distinct pitch/timbre per piece archetype + deep solemn narrator cadence)
- [x] Structure audio manager with plug-and-play slots for custom `.ogg`/`.wav` BGM stems and recorded/TTS JP & EN voiceovers

### 8. Match UI, Opening Sequence & Core Flow
- [x] Anime Opening Sequence (`OpeningIntro` — 3D board orbit, blackout fades, 6-archetype warrior roll call, Queen vs. Queen split-screen clash, title slam, Skip OP & Replay OP)
- [x] Opening Theme BGM imported (`assets/audio/opening_theme.mp3`) with looping and smooth ducking during gameplay
- [x] Pure black void arena backdrop + full camera-facing spherical piece billboarding + upgraded sculpted Classic/Warrior piece art
- [x] **Giant Slayer Underdog Comeback Cutscene** (Pawn/underdog knocked back & nearly defeated by stronger piece like Queen → awakens with *限界突破* → fatal counter-kill)
- [x] **Gambit & Secret Cutscene Playbook** (`GambitBookModal` + persistent unlock tracking & unlock toasts for 12 secret plays/gambits)
- [x] Title / Mode Select screen (P1 vs CPU, side selection White/Black, AI difficulty, EN/JP toggle, Pacing toggle, Playbook, Replay OP)
- [x] In-match HUD (Tension Gauge, Playbook button, Skip Cutscene button, EN/JP toggle, Pacing & Mute toggles, Menu)
- [x] Post-match Victory / Defeat / Draw screen with Play Again & Title Menu options

---

## Phase 2: Signature Gambits, Domain Expansions & Future Modes

### 9. Opening & Gambit Pattern Engine + All 9 Signature Plays
- [ ] **"AND HE SACRIFICES... THE ROOK!"** (manga freeze, *SACRIFICE* slam, pillar of light, permanent cinder crater)
- [ ] **"Oh No, My Queen!"** (sweat-drop cut-in, ninja decoy log substitution, red tactical threads)
- [ ] **"Brilliant Move !!"** (cyan meteor impact, exploding eval bar shards, permanent celestial rune)
- [ ] **Queen's Gambit Domain** (`1. d4 d5 2. c4` — royal crimson/gold parliament arena transform)
- [ ] **King's Gambit Domain** (`1. e4 e5 2. f4` — volcanic caldera arena + fiery pawn footprints)
- [ ] **Sicilian Defense (Open)** (`1. e4 c5 2. Nf3 ... 3. d4` — shattering c-file crystal wall + stormy cliffside)
- [ ] **The Bongcloud** (`1. e4 e5 2. Ke2` — pitch-black menacing ゴゴゴ kanji + floating King water ripples)
- [ ] **Fried Liver Attack** (`... 6. Nxf7` — red targeting reticle lock on f7 + dual blue-flame daggers)
- [ ] **Google En Passant** (expanded full gambit polish + optional *"Holy Hell"* whisper)

### 10. Extended Game Modes & Polish
- [ ] **Arcade Clash Mode** (Timing-Ring Strike & Directional Parry QTEs on high-stakes captures)
- [ ] **Local 2-Player (Pass & Play)** mode with optional board flip
- [ ] **Story Mode** (boss encounters with scripted monologues & domains)
- [ ] **Online Ranked Multiplayer** + Stockfish / high-level engine integration
- [ ] Swap procedural placeholders for final illustrated anime sprites, BGM stems, and recorded JP/EN voiceovers
