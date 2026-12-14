import * as THREE from 'three';
import type { Move, Square } from 'chess.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { settingsStore } from '../state/settings';
import { audioManager } from '../audio/AudioManager';
import type { ColorSide, PieceSkin, PieceVisualRef, QualityPreset } from '../types/chess';
import {
  applyPieceSkin,
  createPiece3D,
  refreshPieceAura,
  setPieceWarriorForm,
  type Piece3DHandle,
} from './PieceFactory';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

const ScreenFXShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uImpactFlash: { value: 0 },
    uInvertImpact: { value: 0 },
    uChromatic: { value: 0 },
    uSpeedLines: { value: 0 },
    uVignette: { value: 0 },
    uBlackout: { value: 0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uImpactFlash;
    uniform float uInvertImpact;
    uniform float uChromatic;
    uniform float uSpeedLines;
    uniform float uVignette;
    uniform float uBlackout;
    varying vec2 vUv;

    void main() {
      vec2 centered = vUv - vec2(0.5);
      float dist = length(centered);

      vec2 offset = centered * uChromatic * 0.032;
      float r = texture2D(tDiffuse, vUv + offset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - offset).b;
      vec3 col = vec3(r, g, b);

      if (uImpactFlash > 0.001) {
        float luma = dot(col, vec3(0.299, 0.587, 0.114));
        float ink = step(0.36, luma);
        if (uInvertImpact > 0.5) ink = 1.0 - ink;
        col = mix(col, vec3(ink), uImpactFlash);
      }

      if (uSpeedLines > 0.001) {
        float angle = atan(centered.y, centered.x);
        float rays = sin(angle * 48.0 + uTime * 26.0) * 0.5 + 0.5;
        float sharp = smoothstep(0.76, 0.96, rays);
        float mask = smoothstep(0.20, 0.62, dist);
        col = mix(col, vec3(1.0), sharp * mask * uSpeedLines * 0.72);
      }

      float vig = smoothstep(0.30, 0.85, dist);
      col = mix(col, col * 0.15, vig * uVignette);
      col = mix(col, vec3(0.0), clamp(uBlackout, 0.0, 1.0));
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

export interface BoardCallbacks {
  getLegalMovesFrom: (sq: Square) => Move[];
  getPieceAt: (sq: Square) => PieceVisualRef | null;
  onMoveSelected: (move: Move) => void;
  onPromotionRequested: (matchingMoves: Move[]) => void;
}

export class BoardScene {
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly renderer: THREE.WebGLRenderer;
  public readonly vfxGroup = new THREE.Group();
  public readonly marksGroup = new THREE.Group();

  private readonly composer: EffectComposer;
  private readonly bloomPass: UnrealBloomPass;
  private readonly screenFxPass: ShaderPass;
  private readonly piecesGroup = new THREE.Group();
  private readonly highlightsGroup = new THREE.Group();
  private readonly raycaster = new THREE.Raycaster();
  private readonly boardPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

  private pieceMap = new Map<number, Piece3DHandle>();
  private keyLight!: THREE.DirectionalLight;

  // Camera rig targets
  public cameraTargetPos = new THREE.Vector3(0, 7.6, 8.6);
  public cameraTargetLook = new THREE.Vector3(0, 0, 0.2);
  public cameraTargetFov = 38;
  public cameraTargetRoll = 0;
  public cameraLerpSpeed = 7.5;
  private currentLook = new THREE.Vector3(0, 0, 0.2);
  private currentRoll = 0;
  private shakeTime = 0;
  private shakeDur = 0.01;
  private shakeIntensity = 0;

  // Input state
  public inputEnabled = false;
  public playerColor: ColorSide = 'w';
  private selectedSq: Square | null = null;
  private legalForSelected: Move[] = [];
  private hoveredSq: Square | null = null;
  private dragging = false;
  private dragPiece: Piece3DHandle | null = null;
  private dragStartClient = new THREE.Vector2();
  private dragMoved = false;

  private lastFromSq: Square | null = null;
  private lastToSq: Square | null = null;
  private checkKingSq: Square | null = null;
  private currentSkin: PieceSkin = settingsStore.get().pieceSkin;
  private callbacks: BoardCallbacks;
  private animTime = 0;
  private lastFrameMs = performance.now();

  constructor(canvas: HTMLCanvasElement, callbacks: BoardCallbacks) {
    this.callbacks = callbacks;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000000); // Pure black void

    this.camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 100);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.55,
      0.35,
      0.82,
    );
    this.composer.addPass(this.bloomPass);
    this.screenFxPass = new ShaderPass(ScreenFXShader);
    this.composer.addPass(this.screenFxPass);
    this.composer.addPass(new OutputPass());

    this.setupLights();
    this.buildBoardGeometry();

    this.scene.add(this.piecesGroup);
    this.scene.add(this.highlightsGroup);
    this.scene.add(this.marksGroup);
    this.scene.add(this.vfxGroup);

    this.applyQualityPreset(settingsStore.get().qualityPreset);
    this.setOrientation('w', true);
    this.bindInput(canvas);

    window.addEventListener('resize', () => this.onResize());
    settingsStore.subscribe((st) => {
      this.applyQualityPreset(st.qualityPreset);
      if (st.pieceSkin !== this.currentSkin) {
        this.currentSkin = st.pieceSkin;
        for (const h of this.pieceMap.values()) {
          applyPieceSkin(h, this.currentSkin);
          refreshPieceAura(h);
        }
      }
    });

    this.onResize();
    this.startLoop();
  }

  private setupLights(): void {
    const hemi = new THREE.HemisphereLight(0xdce6ff, 0x262c3d, 1.25);
    this.scene.add(hemi);

    this.keyLight = new THREE.DirectionalLight(0xfff5e6, 2.0);
    this.keyLight.position.set(5.5, 11.0, 6.5);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    this.keyLight.shadow.camera.near = 1;
    this.keyLight.shadow.camera.far = 30;
    const d = 5.2;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.scene.add(this.keyLight);

    const rim = new THREE.DirectionalLight(0x88ccff, 1.45);
    rim.position.set(-4.0, 6.5, -8.5);
    this.scene.add(rim);

    const frontFill = new THREE.DirectionalLight(0xffe9cc, 0.55);
    frontFill.position.set(0.0, 5.0, 9.0);
    this.scene.add(frontFill);
  }

  private buildBoardGeometry(): void {
    // Handcrafted walnut frame
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(8.85, 0.36, 8.85),
      new THREE.MeshStandardMaterial({ color: 0x2c2018, roughness: 0.58, metalness: 0.12 }),
    );
    frame.position.y = -0.22;
    frame.receiveShadow = true;
    this.scene.add(frame);

    // Engraved Coordinate Labels around the rim (a-h, 1-8)
    const coordPlane = this.createCoordinateRimMesh();
    coordPlane.position.y = -0.036;
    this.scene.add(coordPlane);

    // Gold inner trim
    const rim = new THREE.Mesh(
      new THREE.BoxGeometry(8.22, 0.38, 8.22),
      new THREE.MeshStandardMaterial({ color: 0xc79f4a, roughness: 0.28, metalness: 0.72 }),
    );
    rim.position.y = -0.21;
    this.scene.add(rim);

    const lightMat = new THREE.MeshStandardMaterial({ color: 0xd8cfbc, roughness: 0.48 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x363d4a, roughness: 0.44 });
    const tileGeo = new THREE.BoxGeometry(0.985, 0.12, 0.985);

    for (let x = 0; x < 8; x++) {
      for (let y = 0; y < 8; y++) {
        const sq = `${FILES[x]}${y + 1}` as Square;
        const pos = this.squareToWorld(sq);
        const tile = new THREE.Mesh(tileGeo, (x + y) % 2 === 1 ? lightMat : darkMat);
        tile.position.set(pos.x, -0.06, pos.z);
        tile.receiveShadow = true;
        this.scene.add(tile);
      }
    }
  }

  private createCoordinateRimMesh(): THREE.Mesh {
    const cvs = document.createElement('canvas');
    cvs.width = 1024;
    cvs.height = 1024;
    const ctx = cvs.getContext('2d')!;
    ctx.clearRect(0, 0, 1024, 1024);
    ctx.fillStyle = '#d4b362';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const margin = 44;
    const span = 1024 - margin * 2;
    const step = span / 8;
    for (let i = 0; i < 8; i++) {
      const px = margin + step * (i + 0.5);
      const py = 1024 - margin - step * (i + 0.5);
      ctx.fillText(FILES[i].toUpperCase(), px, 1024 - 18);
      ctx.fillText(FILES[i].toUpperCase(), px, 18);
      ctx.fillText(String(i + 1), 18, py);
      ctx.fillText(String(i + 1), 1024 - 18, py);
    }

    const tex = new THREE.CanvasTexture(cvs);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.9 });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 8.8), mat);
    plane.rotation.x = -Math.PI * 0.5;
    return plane;
  }

  public applyQualityPreset(preset: QualityPreset): void {
    const baseDpr = window.devicePixelRatio || 1;
    if (preset === 'low') {
      this.renderer.setPixelRatio(Math.min(baseDpr, 1.0));
      this.renderer.shadowMap.enabled = false;
      this.keyLight.castShadow = false;
      this.bloomPass.enabled = false;
    } else if (preset === 'balanced') {
      this.renderer.setPixelRatio(Math.min(baseDpr, 1.35));
      this.renderer.shadowMap.enabled = true;
      this.keyLight.castShadow = true;
      this.bloomPass.enabled = true;
      this.bloomPass.strength = 0.38;
    } else {
      // High (Default — graphics-first!)
      this.renderer.setPixelRatio(Math.min(baseDpr, 1.85));
      this.renderer.shadowMap.enabled = true;
      this.keyLight.castShadow = true;
      this.bloomPass.enabled = true;
      this.bloomPass.strength = 0.56;
    }
    this.onResize();
  }

  public onResize(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setSize(w, h);
    this.setOrientation(this.playerColor, false);
  }

  public squareToWorld(sq: Square): THREE.Vector3 {
    const x = FILES.indexOf(sq[0]);
    const y = Number(sq[1]) - 1;
    return new THREE.Vector3(x - 3.5, 0, 3.5 - y);
  }

  public worldToSquare(pos: THREE.Vector3): Square | null {
    const x = Math.floor(pos.x + 4);
    const y = Math.floor(4 - pos.z);
    if (x < 0 || x >= 8 || y < 0 || y >= 8) return null;
    return `${FILES[x]}${y + 1}` as Square;
  }

  public setOrientation(playerColor: ColorSide, snap = false): void {
    this.playerColor = playerColor;
    const isPortrait = window.innerHeight > window.innerWidth;
    const zSign = playerColor === 'w' ? 1 : -1;
    if (isPortrait) {
      this.cameraTargetPos.set(0, 12.2, 10.6 * zSign);
      this.cameraTargetLook.set(0, 0, 0.2 * zSign);
      this.cameraTargetFov = 44;
    } else {
      this.cameraTargetPos.set(0, 7.6, 8.6 * zSign);
      this.cameraTargetLook.set(0, 0, 0.22 * zSign);
      this.cameraTargetFov = 38;
    }
    this.cameraTargetRoll = 0;
    this.cameraLerpSpeed = 7.5;
    if (snap) {
      this.camera.position.copy(this.cameraTargetPos);
      this.currentLook.copy(this.cameraTargetLook);
      this.camera.lookAt(this.currentLook);
      this.camera.fov = this.cameraTargetFov;
      this.camera.updateProjectionMatrix();
    }
  }

  public resetCameraToNeutral(speed = 7.5): void {
    this.setOrientation(this.playerColor, false);
    this.cameraLerpSpeed = speed;
  }

  public whipPanTo(target: THREE.Vector3, dist = 3.2, height = 1.7, dutchDeg = 10, fov = 34, speed = 10): void {
    const zSign = this.playerColor === 'w' ? 1 : -1;
    const side = dutchDeg >= 0 ? 1.15 : -1.15;
    this.cameraLerpSpeed = speed;
    this.cameraTargetLook.set(target.x, 0.58, target.z);
    this.cameraTargetPos.set(target.x + side, height, target.z + dist * zSign);
    this.cameraTargetRoll = THREE.MathUtils.degToRad(dutchDeg);
    this.cameraTargetFov = fov;
  }

  public dialogueCloseup(speakerWorld: THREE.Vector3, isWhiteSpeaker: boolean): void {
    const zSign = this.playerColor === 'w' ? 1 : -1;
    const side = isWhiteSpeaker ? 0.65 : -0.65;
    this.cameraLerpSpeed = 10.5;
    this.cameraTargetLook.set(speakerWorld.x, 0.62, speakerWorld.z);
    this.cameraTargetPos.set(speakerWorld.x + side, 1.15, speakerWorld.z + 2.05 * zSign);
    this.cameraTargetRoll = THREE.MathUtils.degToRad(isWhiteSpeaker ? 6 : -6);
    this.cameraTargetFov = 28;
  }

  public panAlongAction(startW: THREE.Vector3, endW: THREE.Vector3, sideSign = 1, dutchDeg = 10): void {
    const dir = new THREE.Vector3().subVectors(endW, startW);
    dir.y = 0;
    if (dir.lengthSq() < 0.01) dir.set(0, 0, -1);
    dir.normalize();
    const perp = new THREE.Vector3(-dir.z, 0, dir.x).multiplyScalar(sideSign);
    const mid = new THREE.Vector3().lerpVectors(startW, endW, 0.55);
    this.cameraLerpSpeed = 7.0;
    this.cameraTargetLook.set(mid.x, 0.58, mid.z);
    this.cameraTargetPos
      .copy(mid)
      .addScaledVector(perp, 3.1)
      .addScaledVector(dir, -1.4);
    this.cameraTargetPos.y = 1.9;
    this.cameraTargetRoll = THREE.MathUtils.degToRad(dutchDeg);
    this.cameraTargetFov = 35;
  }

  public orbitShowcase(angleRad: number, radius = 6.5, height = 2.4, dutchDeg = 6, fov = 36): void {
    this.cameraLerpSpeed = 6.5;
    this.cameraTargetLook.set(0, 0.45, 0);
    this.cameraTargetPos.set(Math.sin(angleRad) * radius, height, Math.cos(angleRad) * radius);
    this.cameraTargetRoll = THREE.MathUtils.degToRad(dutchDeg);
    this.cameraTargetFov = fov;
  }

  public shake(intensity = 0.24, duration = 0.25): void {
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    this.shakeDur = Math.max(duration, 0.01);
    this.shakeTime = this.shakeDur;
  }

  // Screen FX helpers
  public triggerImpactFrame(dur = 0.1, invert = false): void {
    this.screenFxPass.uniforms.uInvertImpact.value = invert ? 1 : 0;
    this.screenFxPass.uniforms.uImpactFlash.value = 1;
    window.setTimeout(() => {
      this.screenFxPass.uniforms.uImpactFlash.value = 0;
    }, dur * 1000);
  }

  public setChromatic(val: number): void {
    this.screenFxPass.uniforms.uChromatic.value = val;
  }

  public setSpeedLines(val: number): void {
    this.screenFxPass.uniforms.uSpeedLines.value = val;
  }

  public setVignette(val: number): void {
    this.screenFxPass.uniforms.uVignette.value = val;
  }

  public setBlackout(val: number): void {
    this.screenFxPass.uniforms.uBlackout.value = val;
  }

  public async fadeToBlack(dur = 0.16): Promise<void> {
    const start = this.screenFxPass.uniforms.uBlackout.value as number;
    await this.animateScalar(start, 1, dur, (v) => {
      this.screenFxPass.uniforms.uBlackout.value = v;
    });
  }

  public async fadeFromBlack(dur = 0.18): Promise<void> {
    const start = this.screenFxPass.uniforms.uBlackout.value as number;
    await this.animateScalar(start, 0, dur, (v) => {
      this.screenFxPass.uniforms.uBlackout.value = v;
    });
  }

  public clearScreenFx(): void {
    this.screenFxPass.uniforms.uImpactFlash.value = 0;
    this.screenFxPass.uniforms.uChromatic.value = 0;
    this.screenFxPass.uniforms.uSpeedLines.value = 0;
    this.screenFxPass.uniforms.uVignette.value = 0;
    this.screenFxPass.uniforms.uBlackout.value = 0;
  }

  private animateScalar(from: number, to: number, dur: number, setter: (v: number) => void): Promise<void> {
    return new Promise((resolve) => {
      const startTime = performance.now();
      const step = () => {
        const t = Math.min(1, (performance.now() - startTime) / Math.max(dur * 1000, 10));
        setter(from + (to - from) * t);
        if (t < 1) requestAnimationFrame(step);
        else resolve();
      };
      requestAnimationFrame(step);
    });
  }

  public syncFromPieces(pieces: PieceVisualRef[], tension: number, wDesperate: boolean, bDesperate: boolean, clearMarks = false): void {
    this.clearSelection();
    if (clearMarks) {
      this.marksGroup.clear();
      this.lastFromSq = null;
      this.lastToSq = null;
      this.checkKingSq = null;
    }

    this.piecesGroup.clear();
    this.pieceMap.clear();

    for (const p of pieces) {
      const handle = createPiece3D(p.id, p.type, p.color, p.square, this.currentSkin);
      handle.root.position.copy(this.squareToWorld(p.square));
      handle.isDesperate = p.color === 'w' ? wDesperate : bDesperate;
      refreshPieceAura(handle, tension);
      this.piecesGroup.add(handle.root);
      this.pieceMap.set(p.id, handle);
    }
    this.rebuildHighlights();
  }

  public getPieceById(id: number): Piece3DHandle | undefined {
    return this.pieceMap.get(id);
  }

  public getPieceAtSquare(sq: Square): Piece3DHandle | undefined {
    for (const h of this.pieceMap.values()) {
      if (h.square === sq) return h;
    }
    return undefined;
  }

  public removePieceById(id: number): void {
    const h = this.pieceMap.get(id);
    if (!h) return;
    this.pieceMap.delete(id);
    this.piecesGroup.remove(h.root);
  }

  public replacePieceModel(id: number, newType: PieceVisualRef['type'], square: Square, tension: number): Piece3DHandle {
    const old = this.pieceMap.get(id);
    const color = old?.color ?? 'w';
    const desp = old?.isDesperate ?? false;
    if (old) {
      this.piecesGroup.remove(old.root);
      this.pieceMap.delete(id);
    }
    const fresh = createPiece3D(id, newType, color, square, this.currentSkin);
    fresh.root.position.copy(this.squareToWorld(square));
    fresh.isDesperate = desp;
    setPieceWarriorForm(fresh, true, this.currentSkin);
    refreshPieceAura(fresh, tension);
    this.piecesGroup.add(fresh.root);
    this.pieceMap.set(id, fresh);
    return fresh;
  }

  public setRankWarriorMode(rankNumber: number, warrior: boolean): void {
    for (const h of this.pieceMap.values()) {
      if (Number(h.square[1]) === rankNumber) {
        setPieceWarriorForm(h, warrior, this.currentSkin);
      }
    }
  }

  public resetAllToClassic(): void {
    for (const h of this.pieceMap.values()) {
      setPieceWarriorForm(h, false, this.currentSkin);
    }
  }

  public refreshAllStates(tension: number, wDesperate: boolean, bDesperate: boolean): void {
    for (const h of this.pieceMap.values()) {
      h.isDesperate = h.color === 'w' ? wDesperate : bDesperate;
      refreshPieceAura(h, tension);
    }
  }

  public setLastMoveSquares(fromSq: Square | null, toSq: Square | null, checkKingSq: Square | null): void {
    this.lastFromSq = fromSq;
    this.lastToSq = toSq;
    this.checkKingSq = checkKingSq;
    this.rebuildHighlights();
  }

  public addBoardMark(sq: Square, colorHex: number, isSlash = false): void {
    const geo = isSlash ? new THREE.PlaneGeometry(0.92, 0.14) : new THREE.PlaneGeometry(0.84, 0.84);
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: isSlash ? 0.85 : 0.45,
      side: THREE.DoubleSide,
    });
    const m = new THREE.Mesh(geo, mat);
    const wp = this.squareToWorld(sq);
    m.position.set(wp.x, 0.012, wp.z);
    m.rotation.x = -Math.PI * 0.5;
    if (isSlash) m.rotation.z = 0.42;
    this.marksGroup.add(m);
  }

  public clearSelection(): void {
    if (this.selectedSq) {
      const prev = this.getPieceAtSquare(this.selectedSq);
      if (prev) {
        prev.isSelected = false;
        refreshPieceAura(prev);
      }
    }
    this.selectedSq = null;
    this.legalForSelected = [];
    this.dragging = false;
    this.dragPiece = null;
    this.rebuildHighlights();
  }

  private bindInput(canvas: HTMLCanvasElement): void {
    canvas.addEventListener('pointerdown', (ev) => {
      audioManager.unlock();
      if (!this.inputEnabled) return;
      const hit = this.raycastBoard(ev.clientX, ev.clientY);
      if (!hit.sq) {
        this.clearSelection();
        return;
      }

      if (this.selectedSq) {
        const matches = this.legalForSelected.filter((m) => m.to === hit.sq);
        if (matches.length > 0) {
          this.commitMatches(matches);
          return;
        }
      }

      const piece = this.callbacks.getPieceAt(hit.sq);
      if (piece && piece.color === this.playerColor) {
        this.selectSquare(hit.sq);
        this.dragging = true;
        this.dragPiece = this.getPieceAtSquare(hit.sq) ?? null;
        this.dragStartClient.set(ev.clientX, ev.clientY);
        this.dragMoved = false;
        audioManager.playSfx('marble_select');
      } else {
        this.clearSelection();
      }
    });

    window.addEventListener('pointermove', (ev) => {
      if (!this.inputEnabled) return;
      const hit = this.raycastBoard(ev.clientX, ev.clientY);
      if (this.dragging && this.dragPiece) {
        const dist = Math.hypot(ev.clientX - this.dragStartClient.x, ev.clientY - this.dragStartClient.y);
        if (dist > 8) this.dragMoved = true;
        if (this.dragMoved && hit.world) {
          this.dragPiece.root.position.set(
            THREE.MathUtils.clamp(hit.world.x, -4, 4),
            0.38,
            THREE.MathUtils.clamp(hit.world.z, -4, 4),
          );
        }
        return;
      }

      const newHover = hit.sq;
      if (newHover !== this.hoveredSq) {
        if (this.hoveredSq) {
          const oldH = this.getPieceAtSquare(this.hoveredSq);
          if (oldH) {
            oldH.isHovered = false;
            refreshPieceAura(oldH);
          }
        }
        this.hoveredSq = newHover;
        if (this.hoveredSq) {
          const p = this.callbacks.getPieceAt(this.hoveredSq);
          if (p && p.color === this.playerColor) {
            const h = this.getPieceAtSquare(this.hoveredSq);
            if (h) {
              h.isHovered = true;
              refreshPieceAura(h);
            }
          }
        }
      }
    });

    window.addEventListener('pointerup', (ev) => {
      if (!this.dragging) return;
      const dragged = this.dragPiece;
      const wasDragged = this.dragMoved;
      const selSq = this.selectedSq;
      this.dragging = false;
      this.dragPiece = null;
      this.dragMoved = false;

      if (!wasDragged) return;

      const hit = this.raycastBoard(ev.clientX, ev.clientY);
      if (hit.sq) {
        const matches = this.legalForSelected.filter((m) => m.to === hit.sq);
        if (matches.length > 0) {
          if (dragged && selSq) dragged.root.position.copy(this.squareToWorld(selSq));
          this.commitMatches(matches);
          return;
        }
      }
      if (dragged && selSq) {
        dragged.root.position.copy(this.squareToWorld(selSq));
      }
    });
  }

  private raycastBoard(clientX: number, clientY: number): { sq: Square | null; world: THREE.Vector3 | null } {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1,
    );
    this.raycaster.setFromCamera(ndc, this.camera);
    const pt = new THREE.Vector3();
    if (!this.raycaster.ray.intersectPlane(this.boardPlane, pt)) {
      return { sq: null, world: null };
    }
    return { sq: this.worldToSquare(pt), world: pt };
  }

  private selectSquare(sq: Square): void {
    if (this.selectedSq) {
      const prev = this.getPieceAtSquare(this.selectedSq);
      if (prev) {
        prev.isSelected = false;
        refreshPieceAura(prev);
      }
    }
    this.selectedSq = sq;
    this.legalForSelected = this.callbacks.getLegalMovesFrom(sq);
    const node = this.getPieceAtSquare(sq);
    if (node) {
      node.isSelected = true;
      refreshPieceAura(node);
    }
    this.rebuildHighlights();
  }

  private commitMatches(matches: Move[]): void {
    this.clearSelection();
    if (matches.length > 1 && matches[0].isPromotion()) {
      this.callbacks.onPromotionRequested(matches);
    } else {
      this.callbacks.onMoveSelected(matches[0]);
    }
  }

  private rebuildHighlights(): void {
    this.highlightsGroup.clear();
    if (this.lastFromSq) this.addOverlay(this.lastFromSq, 0xf2cc40, 0.28, 0.94);
    if (this.lastToSq) this.addOverlay(this.lastToSq, 0xf2cc40, 0.42, 0.94);
    if (this.checkKingSq) this.addOverlay(this.checkKingSq, 0xf21e2e, 0.65, 0.96);
    if (this.selectedSq) this.addOverlay(this.selectedSq, 0x40d1ff, 0.48, 0.94);

    const seen = new Set<Square>();
    for (const mv of this.legalForSelected) {
      if (seen.has(mv.to)) continue;
      seen.add(mv.to);
      if (mv.isCapture()) {
        this.addOverlay(mv.to, 0xf5384d, 0.60, 0.86);
      } else {
        this.addOverlay(mv.to, 0x48e0ff, 0.56, 0.34);
      }
    }
  }

  private addOverlay(sq: Square, colorHex: number, opacity: number, size: number): void {
    const wp = this.squareToWorld(sq);
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(size, size),
      new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity, side: THREE.DoubleSide }),
    );
    m.rotation.x = -Math.PI * 0.5;
    m.position.set(wp.x, 0.018, wp.z);
    this.highlightsGroup.add(m);
  }

  private startLoop(): void {
    const tick = () => {
      requestAnimationFrame(tick);
      const now = performance.now();
      const rawDt = (now - this.lastFrameMs) / 1000;
      this.lastFrameMs = now;
      // Clamp delta to <= 50ms so hit-stops and death dissolves are never skipped!
      const dt = Math.min(rawDt, 0.05);
      this.animTime += dt;
      this.screenFxPass.uniforms.uTime.value = this.animTime;

      // Smooth 60 FPS camera tracking
      const w = Math.min(1, dt * this.cameraLerpSpeed);
      this.camera.position.lerp(this.cameraTargetPos, w);
      this.currentLook.lerp(this.cameraTargetLook, w);
      this.currentRoll = THREE.MathUtils.lerp(this.currentRoll, this.cameraTargetRoll, w);
      if (Math.abs(this.camera.fov - this.cameraTargetFov) > 0.05) {
        this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, this.cameraTargetFov, w);
        this.camera.updateProjectionMatrix();
      }

      let shakeOffset = new THREE.Vector3();
      if (this.shakeTime > 0) {
        this.shakeTime = Math.max(0, this.shakeTime - dt);
        const decay = this.shakeTime / this.shakeDur;
        shakeOffset.set(
          (Math.random() * 2 - 1) * this.shakeIntensity * decay,
          (Math.random() * 2 - 1) * this.shakeIntensity * decay,
          (Math.random() - 0.5) * this.shakeIntensity * decay,
        );
        if (this.shakeTime <= 0) this.shakeIntensity = 0;
      }

      const savedPos = this.camera.position.clone();
      this.camera.position.add(shakeOffset);
      this.camera.lookAt(this.currentLook.clone().addScaledVector(shakeOffset, 0.3));
      if (Math.abs(this.currentRoll) > 0.001) {
        this.camera.rotateZ(this.currentRoll);
      }

      // Living idle animations on pieces (orbiting prisms, rotating gravity rings, hover bob!)
      for (const h of this.pieceMap.values()) {
        for (let i = 0; i < h.animatedParts.length; i++) {
          const part = h.animatedParts[i];
          part.rotation.y += dt * (i % 2 === 0 ? 1.8 : -1.4);
          if (h.type === 'p') {
            part.rotation.x = Math.sin(this.animTime * 6 + h.id) * 0.12;
          }
        }
        if (h.isSelected) {
          h.bodyGroup.position.y = Math.max(h.bodyGroup.position.y, 0.14 + Math.sin(this.animTime * 5) * 0.04);
        } else if (!h.isWarrior && h !== this.dragPiece) {
          h.bodyGroup.position.y = THREE.MathUtils.lerp(h.bodyGroup.position.y, 0, Math.min(1, dt * 10));
        }
      }

      this.composer.render();
      this.camera.position.copy(savedPos);
    };
    requestAnimationFrame(tick);
  }
}
