# Chess 2 (Anime Battle Chess) — System Audit & Three.js Implementation Plan

---

## Part 1: What We Have Constructed So Far (Complete Audit)

### Purpose of the Game
**Chess 2 (Anime Battle Chess)** combines **100% strict, FIDE-accurate chess** with the **"Deceptive Calm"** battle-anime aesthetic from your GDD: a serene, museum-grade walnut & slate board set in a pure black void that abruptly erupts into high-octane shonen combat choreography, hit-stops, monochrome manga impact frames, JJK-style narration, character monologues, and unlockable secret gambits—designed to be effortless to play by tapping or dragging on **PC, Mobile, Web, and touchscreen microcontrollers**.

### How the Current Version Is Built
* **Engine & Language:** Built in **Godot 4.7** using **GDScript** (not HTML/JS and not Rust).
* **Graphics Pipeline:** `GL Compatibility` (OpenGL ES 3 / WebGL 2).
  * **3D World:** Procedural 3D walnut/slate board (`BoxMesh`), 3D lighting, 3D VFX beams/slashes/shockwaves (`CylinderMesh`, `BoxMesh`, `TorusMesh`), and a dynamic `Camera3D` rig.
  * **Pieces (2.5D):** Procedural 2D RGBA textures (`PieceSpriteFactory`) rendered on camera-facing 3D quads (`ChessPiece3D`) with a custom `.gdshader` supporting auras, desperate red-eye flares, hit-flashes, and ember-dissolve deaths.
  * **Screen Post-FX:** Full-screen `screen_fx.gdshader` for monochrome manga impact frames, radial anime speed lines, chromatic aberration, dramatic vignette, and blackout fades.
* **Audio Pipeline:** Procedural 16-bit PCM WAV synthesizer in `AudioManager` (13 sound effects + per-piece/narrator voice blips) plus your imported `opening_theme.mp3` (6.19 MB) with smooth ducking and drop-in voiceover slots.
* **Total Files Constructed (27 files):**
  * **Chess Core & AI (3):** `chess_types.gd`, `chess_engine.gd`, `chess_ai.gd` (+ `tests/test_chess_engine.gd`)
  * **2.5D Board & Visuals (4):** `board_3d.gd`, `camera_rig.gd`, `chess_piece_3d.gd`, `piece_sprite_factory.gd`
  * **Cinematics & Shaders (3):** `choreography_runner.gd`, `screen_fx.gdshader`, `piece_aura.gdshader`
  * **Dialogue, Playbook & UI (6):** `dialogue_db.gd`, `gambit_book_db.gd`, `dialogue_overlay.gd`, `gambit_book_modal.gd`, `game_hud.gd`, `opening_intro.gd`, `screen_fx_controller.gd`
  * **Core, Audio & Config (5):** `main.gd`, `main.tscn`, `game_settings.gd`, `audio_manager.gd`, `default_bus_layout.tres`, `project.godot`
  * **Assets & Docs (4):** `opening_theme.mp3`, `Game Design Document_ Anime Battle Chess.md`, `Development Plan_ Chess 2.md`, `Ready to Send Checklist_ Chess 2.md`

### Animations Inventory (21 Unique Animations)
Every animation below is uniquely scripted (unique camera path, VFX, SFX, and dialogue):
1. **6 Unique Piece Archetype Combat Animations:**
   * **Pawn:** Dust dash + rising uppercut + twin blade slash arcs (+ rank-up runic aura).
   * **Knight:** Sonic smoke burst + inverted 180° apex flip + shadow clone afterimages + meteor slam shockwave.
   * **Bishop:** Levitation + dual-layer **Solar Gold** (light-square) or **Deep Violet Void** (dark-square) railgun laser.
   * **Rook:** Accelerating thruster freight-train + molten magma sparks + ground shockwave.
   * **Queen:** Spatial rift dissolve + flash-step teleport + reality-cleaving X-slash.
   * **King:** Stoic royal broadsword cleave + golden shockwave (+ calm check-evasion posture).
2. **6 Special Interaction Cutscenes:**
   * **Giant Slayer Underdog Comeback** (3-act scene: knocked back by stronger piece → *限界突破* golden awakening → fatal counter-kill)
   * **Castling: The Great Wall** (erupting 3D stone fortress gate between King & Rook)
   * **Google En Passant** (katana flash-dash + blazing horizontal slice mark)
   * **Pawn Promotion: The Ascension** (golden lightning pillar + transformation)
   * **Check Declaration** (red *危* kanji flash + chromatic aberration + unbroken laser sight)
   * **Checkmate: Reality Shatter** (ultimate charge + double monochrome impact freeze + 44 crystal shards)
3. **3 Move Quality & Gambit Events:**
   * **Brilliant (`!!`)** cyan rune & glass shatter, **Excellent (`!`)** emerald flash, **Blunder (`??`)** crimson glitch, plus **5 Opening Gambit Callouts** (Queen's Gambit, King's Gambit, Sicilian, Bongcloud, Fried Liver).
4. **3 Archetype Death Dissolve Animations + Last Words:**
   * **Knight** ink-smoke dissolve, **Rook** stone/magma armor shatter, **Queen/Bishop/Pawn** glowing ember dissolve.
5. **2 Rare Sepia Flashbacks + 1 Opening Sequence:**
   * **Vengeance Flashback** (only when killing the exact enemy who killed your ally), **Promotion Flashback**, and **3D Army Awakening Opening**.

---

## Part 2: Implementation Plan — Moving Chess 2 to Three.js (`3d.js`)

### Why Switch to Three.js (100% Standalone HTML5 + JS/TS + WebGL2 — No Godot Needed)
* **No Godot Required:** This is a completely standalone HTML5/WebGL2 app. You do not need Godot, GDScript, or export templates—just open the link in Chrome/Safari/Edge on **PC, iPhone, Android, or a touchscreen microcontroller**.
* **Instant Sharing:** Send **one URL** (GitHub Pages, Netlify, Vercel, or itch.io) and anyone plays immediately with zero downloads.
* **True 3D Piece Models:** Every piece is a **real 3D sculpted mesh** (procedural Three.js `LatheGeometry` + articulated warrior armor/weapons, or `.glb`/`.gltf` 3D models) with real 3D lighting, shadows, and camera orbits.

### Anti-Lag, $0 Cost & 60 FPS Fast-Render Standards (Solving Lag & Stagnant Animations)
* **100% Free Stack ($0):** `three`, `chess.js`, `gsap`, `stockfish` / JS Web Worker AI, Vite, and GitHub Pages / itch.io hosting are all **completely free and open-source** — zero paid APIs, zero paid 3D assets, zero server costs.
* **Graphics-First Smooth Render Pipeline (No Visual Sacrifices by Default):**
  * **Default to Rich Quality (Smooth 30–60 FPS):** Crisp sculpted 3D meshes, full Three.js **UnrealBloomPass**, dynamic rim/key lighting, real shadows, glowing GPU particles, and rich shader death dissolves—zero visual compromises by default.
  * **Optional Quality Preset in Settings (`High` Default / `Balanced` / `Low`):** Players on older phones or microcontrollers can dial down shadows/bloom only if they want to.
  * **Pooled / GPU-Prebuilt Meshes:** Geometries and shaders are compiled once at startup with zero slow CPU pixel loops.
  * **Web Worker CPU Thread:** All AI thinking runs off the main thread (`ai.worker.ts`) so dropping a piece or watching a cutscene **never** stutters.
  * **Frame-Delta Clamping (`max 50ms`):** Animation timers are clamped so no hit-stop or death dissolve can ever be skipped in a single frame.
* **Eliminating Stagnant Animations (Always Alive & Kinetic):**
  * **Living Idle Arena:** Subtle continuous 60 FPS motion—orbiting Bishop prisms, rotating Queen gravity rings, fluttering Pawn headbands, rising tension embers, and subtle hovering weapons.
  * **Motion-First Cutscenes:** Camera smoothly tracks the attacker through the arc of the strike (instead of freezing on a static angle while text types), with dialogue overlapping the wind-up/follow-through rather than stalling the action.
  * **42 Dual-Variant Animations (A/B):** Every piece, interaction, and death alternates between 2 distinct choreographies so battles never feel stiff or repetitive.

### CPU Intelligence Factor (`5 yo` → `99 yo` Smooth Scaling Slider)
Instead of rigid Easy/Medium/Hard buttons, players pick a continuous **CPU Intelligence Age (`5` to `99`)** that smoothly blends human-like mistakes into the underlying engine up to its full apex:
* **`5 yo – 12 yo` (Beginner / Kid):** High mistake rate (`40%–70%` suboptimal/random moves), shallow depth, occasionally leaves pieces hanging — fun and winnable for kids & new players.
* **`13 yo – 25 yo` (Casual / Club):** Moderate mistake rate (`15%–35%`), spots basic captures and mates-in-1, occasional tactical slips.
* **`26 yo – 55 yo` (Tactical / Strong):** Low mistake rate (`5%–15%`), solid opening principles, punishes obvious blunders.
* **`56 yo – 85 yo` (Master / Veteran):** Rare mistakes (`1%–4%`), deeper search, sets up forks, pins, and sacrifices.
* **`86 yo – 99 yo` (99 yo Grandmaster Sage — Engine Apex):** `0%` intentional mistakes, full engine maximum depth/strength — ruthless anime final-boss level.

### Tech Stack & Battle-Tested Packages
* **3D Engine & Animations:** **`three`** (WebGL2) + **`gsap`** (GreenSock Animation Platform for buttery-smooth 60 FPS camera pans, hit-stop timelines, and non-stagnant easing) bundled with **Vite + TypeScript**.
* **Chess Rules Engine:** **`chess.js`** (industry-standard TypeScript FIDE rules, move validation, SAN/FEN/PGN, `< 0.1ms` move gen — zero rule bugs!).
* **Zero-Lag AI Engine:** **`stockfish`** (or lightweight minimax) running inside a dedicated **Web Worker** (`ai.worker.ts`) — gives instant responses, zero frame drops, and accurate **Brilliant (`!!`) / Excellent (`!`) / Blunder (`??`)** evaluation!
* **3D Piece Models (Optional Designs):** Pre-built procedural `LatheGeometry` + warrior armor meshes, plus optional free open-source glTF models (e.g., Khronos Group's *"A Beautiful Game"* chess set) swappable live in Settings!
* **Audio:** **Web Audio API** (zero-latency procedural SFX + your `opening_theme.mp3` + drop-in narrator `.mp3` clips) with **independent Music ON/OFF, SFX ON/OFF, and Narrator ON/OFF** toggles.

---

### Phased Build Plan (Three.js)

#### Phase 1: Project Scaffold, Pure Black 3D Arena & True 3D Pieces
- [x] Create `chess-2-web/` Vite + Three.js project (`index.html`, `src/main.ts`, `src/style.css`).
- [x] Build pure black void `THREE.Scene` with dramatic key + rim spotlights, shadows, and handcrafted 3D walnut & slate board with engraved `a–h` / `1–8` coordinates.
- [x] Build **True 3D Dual-Form Piece Models** (`src/board/PieceFactory.ts`):
  - [x] **Classic Form:** Lathe-sculpted museum-grade 3D chess pieces with ivory/gold and obsidian/crimson PBR materials.
  - [x] **Warrior Form:** Articulated 3D anime warrior silhouettes/armor overlays (glowing eyes, flowing capes/headbands, weapons — especially a regal high-detail **Queen** with floating crown, gravity ring, and crystal blade!).
- [x] Implement raycasted **Touch & Mouse Controls** (tap-to-move + smooth drag-and-drop) + responsive Portrait/Landscape 3D camera.

#### Phase 2: FIDE Chess Engine, Tactical Detector & Zero-Lag Web Worker AI
- [x] Port FIDE engine + tactical triggers (underdog, revenge killer-ID tracking, forks, pins, sacrifices, bait, castling, en passant, promotion, checkmate, desperation, opening gambits).
- [x] Run **CPU AI inside a Web Worker (`src/ai/ai.worker.ts`)** so UI and 3D animations stay fluid with zero lag when placing pieces.
- [x] Add instant O(1) **Brilliant (`!!`) / Excellent (`!`) / Blunder (`??`)** evaluator + Undo stack.

#### Phase 3: Three.js Post-Processing, 42 Dual-Variant Animations & Full Death Shaders
- [x] Set up `EffectComposer` with **UnrealBloomPass** + custom **ScreenFX ShaderPass** (monochrome manga impact frames, radial speed lines, chromatic aberration, blackout fades).
- [x] Build **3D Particle & Slash System** (sparks, 3D glowing sword slash meshes, expanding shockwave rings, Bishop Solar Gold / Violet Void railgun beams, Rook magma trails).
- [x] Expand all **21 animation slots to 2 unique variants each (42 total unique animations)** — alternating Variant A / Variant B:
  - [x] **6 Piece Combat Archetypes (12 animations)**
  - [x] **6 Special Interactions (12 animations)**
  - [x] **3 Move Quality & Gambit Sets (6 animations)**
  - [x] **3 Archetype Death Dissolves (6 animations)** + Last Words
  - [x] **2 Rare Flashbacks + 1 Opening (6 animations)**

#### Phase 4: Anime UI, Settings Menu, Dialogue Zoom-Ins, Rare Flashbacks & Playbook
- [x] Build crisp HTML/CSS anime HUD overlay (Tension Gauge, Eval Bar, Material Advantage, Undo, EN/JP toggle, Drama/Snappy pacing, Mobile-first layout).
- [x] Build **Settings Menu** (accessible from Title Screen & In-Match HUD):
  - [x] **CPU Intelligence Slider (`5 yo – 99 yo`)** smoothly scaling mistake probability & engine depth up to full apex.
  - [x] **Graphics Quality Preset (`High` Default / `Balanced` / `Low`)** controlling pixel ratio, shadows, and bloom.
  - [x] **Optional Piece Design / Skin Switcher** (live swap between *Dual-Form*, *Manga Ink*, *Cursed Crystal*, and *Classic*).
  - [x] **Independent Audio Controls:** **Music ON/OFF** toggle, **SFX ON/OFF** toggle, **Narrator ON/OFF** toggle.
- [x] Build **Tight Camera Dialogue Zoom-Ins** + animated anime cut-in banners + **Rare Sepia Flashbacks** (Vengeance & Promotion).
- [x] Build **Secret Cutscenes & Gambit Playbook** modal with `localStorage` persistent unlocks + gold unlock toasts.

#### Phase 5: Web Deploy, Android `.apk` Packaging & Google Drive Save
- [x] Run `npm run build` to produce a standalone static `dist/` folder ready for **itch.io**, **Netlify**, **Vercel**, or **GitHub Pages** (one-link sharing).
- [ ] Wrap `dist/` with **Capacitor (`@capacitor/android`)** to package a standalone offline **Android `.apk`** (via GitHub Actions Android CI or local Android SDK/Gradle).
- [ ] Upload the packaged build (`.zip` web bundle + `.apk`) directly to your connected **Google Drive** (`darryl.erby@gmail.com`) via the `gdrive` plugin.
