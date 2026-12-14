# Chess 2 — Ready-to-Send Confirmation Checklist

Use this checklist before sharing, demoing, or deploying a build to **Desktop**, **Web (HTML5)**, or your **Touchscreen Microcontroller**.

---

## 1. FIDE Chess Rules & Stability
- [ ] All 6 piece movement rules verified with zero illegal moves allowed
- [ ] Kings cannot move into check; pinned pieces cannot expose the King
- [ ] Kingside & Queenside castling blocked when King/Rook moved, in check, or crossing attacked squares
- [ ] En Passant works only on the immediately following turn and removes the correct pawn
- [ ] Pawn promotion triggers reliably for both Player and CPU (Queen, Rook, Bishop, Knight)
- [ ] Checkmate, Stalemate, 50-Move Rule, Threefold Repetition, and Insufficient Material end the game cleanly
- [ ] CPU AI never hangs, never makes an illegal move, and responds within acceptable time (< 1.5s) on all difficulty levels
- [ ] Full match playable from opening to checkmate/draw and cleanly restartable with zero leftover visual/state artifacts

## 2. Animations, Cinematics & Deceptive Calm
- [ ] Neutral board looks clean, readable, and clutter-free ("Deceptive Calm")
- [ ] Every piece transitions smoothly from classic chess silhouette → anime warrior form during combat and returns cleanly afterward
- [ ] All 6 piece archetypes play their unique movement and capture animations
- [ ] Special interactions trigger and resolve cleanly:
  - [ ] Castling (The Great Wall)
  - [ ] En Passant (Katana Slash)
  - [ ] Check (*危* kanji flash + chromatic aberration)
  - [ ] Pawn Promotion (Ascension + piece choice UI)
  - [ ] Checkmate (Reality Shatter + victory screen)
- [ ] Hit-stops (80–120ms), monochrome impact frames, and screen shake feel punchy without locking input
- [ ] Tension Gauge charges accurately and resets cleanly on new match

## 3. JJK Narrator, Monologues & Bilingual Support
- [ ] JJK Narrator triggers on key tactical moments without repeating awkwardly on consecutive turns
- [ ] Piece monologues match the acting piece's personality and situation
- [ ] Bottom captions are legible across all screen sizes and never overlap the board or controls
- [ ] **EN / JP bilingual toggle** switches all UI labels, narrator lines, and piece monologues cleanly (zero missing keys or tofu/missing Japanese font glyphs)
- [ ] **Skip / Fast-Forward button** (and tap-to-skip) immediately finishes any active cutscene/narrator sequence without breaking board state or skipping the actual chess move

## 4. Audio & SFX
- [ ] Calm wood/marble move sounds play cleanly with zero clipping
- [ ] Combat SFX (bass drops, sword draws, impacts, katana *shing*, check heartbeat) sync tightly with hit-stop frames
- [ ] Character voice-blips and narrator cadence are distinct and pleasant (not harsh or repetitive)
- [ ] Volume sliders and Mute toggle work across all buses (`Master`, `BGM`, `SFX`, `Narrator`, `Voice`)
- [ ] Web (HTML5) audio unlocks properly on first user click/tap (no silent browser autoplay issue)

## 5. Controls & Platform Ergonomics
- [ ] **Tap/Click-to-Move** works reliably with large, forgiving touch hitboxes
- [ ] **Drag-and-Drop** works smoothly with both mouse and touch input (and cancels cleanly if dropped on an illegal square)
- [ ] Zero accidental double-inputs when tapping Skip or UI buttons
- [ ] Runs smoothly on **Desktop (Windows)** at target aspect ratio (16:9) and resizes cleanly
- [ ] Exports and runs cleanly on **Web (HTML5)** in Chrome/Edge/Firefox with `gl_compatibility` shaders intact (no black screens or shader compile errors)
- [ ] Tested on **Touchscreen / low-power target**: readable UI at target resolution, responsive touch targets, stable frame rate

## 6. Final Release Sign-Off
- [ ] No debug overlays, console spam, or placeholder "TODO" strings visible to players
- [ ] Game title, icon, and window metadata set to **Chess 2**
- [ ] Clean build packaged and smoke-tested from a fresh launch
- [ ] Ready to send out!
