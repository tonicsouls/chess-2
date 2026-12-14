import * as THREE from 'three';
import type { Move, Square } from 'chess.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { settingsStore } from '../state/settings';
import { audioManager } from '../audio/AudioManager';
import type { ColorSide, FileChar, PieceSkin, PieceType, PieceVisualRef, QualityPreset, SpriteTier } from '../types/chess';
import { getSprite25DTexture, prewarmAllSpriteTextures, type SpriteForm } from './Sprite25DFactory';

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

export type ArenaMood = 'neutral' | 'duel' | 'vengeance' | 'sunset' | 'twilight' | 'crimson';
export type DiveMode = 'ots' | 'low_front' | 'dutch' | 'sky_tilt';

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
    uCrimsonWash: { value: 0 },
    uSepia: { value: 0 },
    uSunsetGlow: { value: 0 },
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
    uniform float uCrimsonWash;
    uniform float uSepia;
    uniform float uSunsetGlow;
    varying vec2 vUv;

    void main() {
      vec2 centered = vUv - vec2(0.5);
      float dist = length(centered);

      vec2 offset = centered * uChromatic * 0.030;
      float r = texture2D(tDiffuse, vUv + offset).r;
      float g = texture2D(tDiffuse, vUv).g;
      float b = texture2D(tDiffuse, vUv - offset).b;
      vec3 col = vec3(r, g, b);

      if (uImpactFlash > 0.001) {
        float luma = dot(col, vec3(0.299, 0.587, 0.114));
        float ink = step(0.38, luma);
        if (uInvertImpact > 0.5) ink = 1.0 - ink;
        col = mix(col, vec3(ink), uImpactFlash);
      }

      if (uSpeedLines > 0.001) {
        float angle = atan(centered.y, centered.x);
        float rays = sin(angle * 48.0 + uTime * 28.0) * 0.5 + 0.5;
        float sharp = smoothstep(0.76, 0.96, rays);
        float mask = smoothstep(0.20, 0.62, dist);
        col = mix(col, vec3(1.0), sharp * mask * uSpeedLines * 0.72);
      }

      if (uSepia > 0.001) {
        vec3 sep = vec3(
          dot(col, vec3(0.393, 0.769, 0.189)),
          dot(col, vec3(0.349, 0.686, 0.168)),
          dot(col, vec3(0.272, 0.534, 0.131))
        );
        col = mix(col, sep * vec3(1.05, 0.94, 0.78), uSepia);
      }

      if (uSunsetGlow > 0.001) {
        float sunMask = smoothstep(0.7, 0.0, dist);
        col += vec3(0.24, 0.12, 0.02) * sunMask * uSunsetGlow;
      }

      if (uCrimsonWash > 0.001) {
        col = mix(col, col * vec3(1.35, 0.28, 0.32) + vec3(0.10, 0.0, 0.01), uCrimsonWash);
      }

      float vig = smoothstep(0.30, 0.85, dist);
      col = mix(col, col * 0.14, vig * uVignette);
      col = mix(col, vec3(0.0), clamp(uBlackout, 0.0, 1.0));
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

const PIECE_BILLBOARD_VERT = `
  uniform float uTime;
  uniform float uPhase;
  uniform float uWindStrength;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    vec2 scale = vec2(
      length(modelMatrix[0].xyz),
      length(modelMatrix[1].xyz)
    );
    vec2 localPos = position.xy;
    float flutter = sin(uTime * 5.0 + uPhase + uv.y * 4.0) * 0.012 * uWindStrength * smoothstep(0.2, 0.95, uv.y);
    localPos.x += flutter;
    mvPos.xy += localPos * scale;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const PIECE_BILLBOARD_FRAG = `
  uniform sampler2D uMap;
  uniform float uTime;
  uniform vec3 uAuraColor;
  uniform float uAuraIntensity;
  uniform float uMadAura;
  uniform vec3 uMadAuraColor;
  uniform float uHitFlash;
  uniform float uAlpha;
  uniform float uDissolve;
  uniform vec3 uDissolveColor;
  uniform float uSkinMode; // 0=normal, 1=manga_ink, 2=cursed_crystal
  uniform float uRimBoost; // 0=off (neutral classic), >0=crisp silhouette rim separation during animations
  uniform vec3 uRimColor;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    float a = tex.a * uAlpha;
    vec3 col = tex.rgb;

    if (uSkinMode > 0.5 && uSkinMode < 1.5) {
      float lum = dot(col, vec3(0.299, 0.587, 0.114));
      col = vec3(step(0.45, lum));
    } else if (uSkinMode >= 1.5) {
      col = mix(col, uAuraColor * 1.1, 0.35);
    }

    // Crisp silhouette rim-separation shader during combat animations so Black pieces never blend into dark backgrounds
    if (uRimBoost > 0.01) {
      float rx = 0.016;
      float nb = 0.0;
      nb += texture2D(uMap, vUv + vec2(rx, 0.0)).a;
      nb += texture2D(uMap, vUv - vec2(rx, 0.0)).a;
      nb += texture2D(uMap, vUv + vec2(0.0, rx)).a;
      nb += texture2D(uMap, vUv - vec2(0.0, rx)).a;
      nb += texture2D(uMap, vUv + vec2(rx * 0.7, rx * 0.7)).a;
      nb += texture2D(uMap, vUv + vec2(-rx * 0.7, rx * 0.7)).a;
      nb += texture2D(uMap, vUv + vec2(rx * 0.7, -rx * 0.7)).a;
      nb += texture2D(uMap, vUv + vec2(-rx * 0.7, -rx * 0.7)).a;
      float rimEdge = clamp(nb * 0.25 - tex.a, 0.0, 1.0);
      float innerRim = clamp(tex.a - (nb / 8.0), 0.0, 1.0) * 2.2;
      col = mix(col, uRimColor, clamp(innerRim * uRimBoost * 0.65, 0.0, 0.85) * tex.a);
      col += uRimColor * rimEdge * uRimBoost;
      a = max(a, rimEdge * clamp(uRimBoost * 0.92, 0.0, 0.96) * uAlpha);
    }

    // Subtle rim aura ONLY when explicitly turned on (classic neutral pieces have 0.0!)
    if (uAuraIntensity > 0.01) {
      float px = 0.022;
      float edge = 0.0;
      edge += texture2D(uMap, vUv + vec2(px, 0.0)).a;
      edge += texture2D(uMap, vUv - vec2(px, 0.0)).a;
      edge += texture2D(uMap, vUv + vec2(0.0, px)).a;
      edge += texture2D(uMap, vUv - vec2(0.0, px)).a;
      float outline = clamp(edge * 0.5 - tex.a, 0.0, 1.0);
      float pulse = 0.8 + 0.2 * sin(uTime * 6.5);
      col += uAuraColor * outline * uAuraIntensity * pulse;
      a = max(a, outline * clamp(uAuraIntensity, 0.0, 0.78) * uAlpha);
    }

    // MAD AURA ON THE SPRITE: Sharp upward-roaring anime flames licking around silhouette!
    if (uMadAura > 0.01) {
      float r1 = 0.036;
      float r2 = 0.068;
      float n = sin(vUv.x * 36.0 + uTime * 11.0) * 0.5 + 0.5;
      float n2 = sin(vUv.x * 62.0 - uTime * 16.0 + vUv.y * 18.0) * 0.5 + 0.5;
      float upShift = (0.018 + 0.032 * n * n2) * smoothstep(0.05, 0.85, vUv.y);

      float s1 = 0.0;
      s1 += texture2D(uMap, vUv + vec2(r1, -upShift)).a;
      s1 += texture2D(uMap, vUv + vec2(-r1, -upShift)).a;
      s1 += texture2D(uMap, vUv + vec2(0.0, -r2 * (0.6 + n))).a;
      s1 += texture2D(uMap, vUv + vec2(r1 * 0.7, -r1 * 1.2)).a;
      s1 += texture2D(uMap, vUv + vec2(-r1 * 0.7, -r1 * 1.2)).a;

      float flameShell = clamp(s1 * 0.36 - tex.a, 0.0, 1.0);
      float crackle = smoothstep(0.22, 0.88, n * 0.6 + n2 * 0.4);
      float intensity = clamp(uMadAura, 0.0, 2.5);

      // Dark sinister inner rim + roaring outer flame tongue
      vec3 innerFlame = mix(vec3(0.04, 0.01, 0.02), uMadAuraColor * 1.85, crackle);
      col = mix(col, col * 0.78 + uMadAuraColor * 0.42 * crackle, clamp(intensity * 0.45, 0.0, 0.75) * tex.a);
      col += innerFlame * flameShell * intensity * 1.45;
      a = max(a, flameShell * clamp(intensity * 0.72, 0.0, 0.94) * uAlpha);
    }

    if (uDissolve > 0.001) {
      float n = hash21(floor(vUv * 42.0));
      float thresh = mix(vUv.y, n, 0.38);
      if (thresh < uDissolve) discard;
      float band = 1.0 - smoothstep(uDissolve, uDissolve + 0.14, thresh);
      col = mix(col, uDissolveColor * 1.8, band);
    }

    col = mix(col, vec3(1.0), clamp(uHitFlash, 0.0, 1.0));
    if (a < 0.08) discard;
    gl_FragColor = vec4(col, a);
  }
`;

export interface SpritePiece25D {
  id: number;
  type: PieceType;
  color: ColorSide;
  square: Square;
  originFile: FileChar;
  form: SpriteForm;
  tier: SpriteTier;
  hasComradeScarf: boolean;
  killCount: number;
  root: THREE.Group;
  quad: THREE.Mesh;
  mat: THREE.ShaderMaterial;
  isDesperate: boolean;
  isHovered: boolean;
  isSelected: boolean;
  isAnimating: boolean;
  recoilOffset: THREE.Vector3;
}

export function getSignatureColor25D(type: PieceType, color: ColorSide, square: string): THREE.Color {
  if (type === 'b') {
    const f = square.charCodeAt(0) - 97;
    const r = Number(square[1]) - 1;
    const isLight = (f + r) % 2 === 1;
    return new THREE.Color(isLight ? 0xe6c15a : 0x8e42d8);
  }
  if (type === 'r') return new THREE.Color(0xe66524);
  if (type === 'q') return new THREE.Color(color === 'w' ? 0x9b54e8 : 0xd9254c);
  if (type === 'k') return new THREE.Color(0xdcb448);
  return new THREE.Color(color === 'w' ? 0x52b6e8 : 0xd92e4b);
}

export interface Board25DCallbacks {
  getLegalMovesFrom: (sq: Square) => Move[];
  getPieceAt: (sq: Square) => PieceVisualRef | null;
  onMoveSelected: (move: Move) => void;
  onPromotionRequested: (matchingMoves: Move[]) => void;
}

export class Board25DScene {
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly renderer: THREE.WebGLRenderer;
  public readonly vfxGroup = new THREE.Group();
  public readonly marksGroup = new THREE.Group();
  public readonly vectorGroup = new THREE.Group();

  private readonly composer: EffectComposer;
  private readonly bloomPass: UnrealBloomPass;
  private readonly screenFxPass: ShaderPass;
  private readonly piecesGroup = new THREE.Group();
  private readonly highlightsGroup = new THREE.Group();
  private readonly raycaster = new THREE.Raycaster();
  private readonly boardPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private readonly sharedQuadGeo = new THREE.PlaneGeometry(0.96, 0.96);

  private pieceMap = new Map<number, SpritePiece25D>();
  private hemiLight!: THREE.HemisphereLight;
  private keyLight!: THREE.DirectionalLight;
  private rimLight!: THREE.DirectionalLight;
  private duelSpot!: THREE.SpotLight;
  private targetBgColor = new THREE.Color(0x1c2333);
  private titleDemoOrbit = false;
  private titleOrbitAngle = 0.25;
  private heroOrbitTarget: THREE.Vector3 | null = null;
  private heroOrbitAngle = 0;
  private qualityPreset: QualityPreset = settingsStore.get().qualityPreset;

  // Camera rig
  public cameraTargetPos = new THREE.Vector3(0, 7.6, 8.6);
  public cameraTargetLook = new THREE.Vector3(0, 0, 0.25);
  public cameraTargetFov = 38;
  public cameraTargetRoll = 0;
  public cameraLerpSpeed = 6.0;
  private currentLook = new THREE.Vector3(0, 0, 0.25);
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
  private dragPiece: SpritePiece25D | null = null;
  private dragStartClient = new THREE.Vector2();
  private dragMoved = false;

  private lastFromSq: Square | null = null;
  private lastToSq: Square | null = null;
  private checkKingSq: Square | null = null;
  private currentSkin: PieceSkin = settingsStore.get().pieceSkin;
  private callbacks: Board25DCallbacks;
  private animTime = 0;
  private lastFrameMs = performance.now();

  constructor(canvas: HTMLCanvasElement, callbacks: Board25DCallbacks) {
    prewarmAllSpriteTextures();
    this.callbacks = callbacks;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x1c2333);

    this.camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 100);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    // Neutral bloom is 0.0 so regular pieces stay crisp and NEVER glow!
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.0,
      0.28,
      0.98,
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
    this.scene.add(this.vectorGroup);
    this.scene.add(this.vfxGroup);

    this.applyQualityPreset(settingsStore.get().qualityPreset);
    this.setOrientation('w', true);
    this.bindInput(canvas);

    window.addEventListener('resize', () => this.onResize());
    window.visualViewport?.addEventListener('resize', () => this.onResize());
    window.addEventListener('orientationchange', () => window.setTimeout(() => this.onResize(), 120));
    settingsStore.subscribe((st) => {
      this.applyQualityPreset(st.qualityPreset);
      if (st.pieceSkin !== this.currentSkin) {
        this.currentSkin = st.pieceSkin;
        for (const h of this.pieceMap.values()) {
          this.refreshPieceMaterial(h);
        }
      }
    });

    this.onResize();
    this.startLoop();
  }

  private setupLights(): void {
    this.hemiLight = new THREE.HemisphereLight(0xeef3ff, 0x262c3d, 1.3);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xfff8ed, 1.45);
    this.keyLight.position.set(4.5, 11.0, 6.0);
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(0x90b8e8, 0.6);
    this.rimLight.position.set(-4.5, 6.5, -7.5);
    this.scene.add(this.rimLight);

    this.duelSpot = new THREE.SpotLight(0xfff2dc, 0, 14, Math.PI * 0.24, 0.55, 1.0);
    this.duelSpot.position.set(0, 6.5, 0);
    this.scene.add(this.duelSpot);
    this.scene.add(this.duelSpot.target);
  }

  private buildBoardGeometry(): void {
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(8.75, 0.34, 8.75),
      new THREE.MeshStandardMaterial({ color: 0x241b14, roughness: 0.85, metalness: 0.05 }),
    );
    frame.position.y = -0.21;
    this.scene.add(frame);

    const coordPlane = this.createCoordinateRimMesh();
    coordPlane.position.y = -0.036;
    this.scene.add(coordPlane);

    const rim = new THREE.Mesh(
      new THREE.BoxGeometry(8.22, 0.36, 8.22),
      new THREE.MeshStandardMaterial({ color: 0x967e48, roughness: 0.65, metalness: 0.18 }),
    );
    rim.position.y = -0.20;
    this.scene.add(rim);

    const lightMat = new THREE.MeshStandardMaterial({ color: 0xf0eee6, roughness: 0.9, metalness: 0.0 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x5d7392, roughness: 0.9, metalness: 0.0 });
    const tileGeo = new THREE.BoxGeometry(0.99, 0.12, 0.99);

    for (let x = 0; x < 8; x++) {
      for (let y = 0; y < 8; y++) {
        const sq = `${FILES[x]}${y + 1}` as Square;
        const pos = this.squareToWorld(sq);
        const tile = new THREE.Mesh(tileGeo, (x + y) % 2 === 1 ? lightMat : darkMat);
        tile.position.set(pos.x, -0.06, pos.z);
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
    ctx.fillStyle = '#dbb764';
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
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.92 });
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(8.7, 8.7), mat);
    plane.rotation.x = -Math.PI * 0.5;
    return plane;
  }

  public applyQualityPreset(preset: QualityPreset): void {
    this.qualityPreset = preset;
    const baseDpr = window.devicePixelRatio || 1;
    if (preset === 'low') {
      this.renderer.setPixelRatio(Math.min(baseDpr, 1.5));
      this.bloomPass.enabled = false;
    } else if (preset === 'balanced') {
      this.renderer.setPixelRatio(Math.min(baseDpr, 2.0));
      this.bloomPass.enabled = this.bloomPass.strength > 0.01;
    } else {
      this.renderer.setPixelRatio(Math.min(baseDpr, 3.0));
      this.bloomPass.enabled = this.bloomPass.strength > 0.01;
    }
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.onResize();
  }

  private getViewportSize(): { w: number; h: number } {
    const w = Math.max(1, window.visualViewport?.width ?? window.innerWidth);
    const h = Math.max(1, window.visualViewport?.height ?? window.innerHeight);
    return { w, h };
  }

  private getPortraitPullback(): number {
    const { w, h } = this.getViewportSize();
    const aspect = w / h;
    if (aspect < 0.88) {
      return THREE.MathUtils.clamp(0.92 / Math.max(aspect, 0.32), 1.15, 2.05);
    }
    return 1.0;
  }

  public onResize(): void {
    const { w, h } = this.getViewportSize();
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(w, h);
    if (!this.titleDemoOrbit && !this.heroOrbitTarget) {
      this.setOrientation(this.playerColor, false);
    }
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
    const { w, h } = this.getViewportSize();
    const aspect = w / h;
    const zSign = playerColor === 'w' ? 1 : -1;
    if (aspect < 1.1) {
      const fov = 40;
      const dirY = 0.905;
      const dirZ = 0.425 * zSign;
      const halfWidthNeeded = 4.92;
      const halfTan = Math.tan(THREE.MathUtils.degToRad(fov * 0.5));
      const distHoriz = halfWidthNeeded / (halfTan * Math.max(aspect, 0.32)) + halfWidthNeeded * Math.abs(dirZ);
      const distVert = (halfWidthNeeded * dirY) / (halfTan * 0.78) + halfWidthNeeded * Math.abs(dirZ);
      const dist = Math.max(distHoriz, distVert);
      this.cameraTargetPos.set(0, dist * dirY, dist * dirZ);
      this.cameraTargetLook.set(0, 0, -0.25 * zSign);
      this.cameraTargetFov = fov;
    } else {
      this.cameraTargetPos.set(0, 10.6, 6.2 * zSign);
      this.cameraTargetLook.set(0, 0, 0.15 * zSign);
      this.cameraTargetFov = 36;
    }
    this.cameraTargetRoll = 0;
    this.cameraLerpSpeed = 6.5;
    if (snap) {
      this.camera.position.copy(this.cameraTargetPos);
      this.currentLook.copy(this.cameraTargetLook);
      this.camera.lookAt(this.currentLook);
      this.camera.fov = this.cameraTargetFov;
      this.camera.updateProjectionMatrix();
    }
  }

  public setTitleDemoOrbit(active: boolean): void {
    this.titleDemoOrbit = active;
    if (!active) {
      this.resetCameraToNeutral(7.0);
    }
  }

  public resetCameraToNeutral(speed = 6.5): void {
    this.heroOrbitTarget = null;
    this.setOrientation(this.playerColor, false);
    this.cameraLerpSpeed = speed;
  }

  public setHeroOrbit(target: THREE.Vector3 | null, startAngle?: number): void {
    if (!target) {
      this.heroOrbitTarget = null;
      return;
    }
    this.heroOrbitTarget = target.clone();
    if (startAngle !== undefined) {
      this.heroOrbitAngle = startAngle;
    } else {
      const dx = this.camera.position.x - target.x;
      const dz = this.camera.position.z - target.z;
      this.heroOrbitAngle = Math.atan2(dx, dz);
    }
    this.cameraLerpSpeed = 5.2;
  }

  public whipPanTo(target: THREE.Vector3, dist = 3.1, height = 1.65, dutchDeg = 10, fov = 32, speed = 7.5): void {
    const zSign = this.playerColor === 'w' ? 1 : -1;
    const pb = this.getPortraitPullback();
    const side = (dutchDeg >= 0 ? 1.1 : -1.1) * pb;
    this.cameraLerpSpeed = speed;
    this.cameraTargetLook.set(target.x, 0.56, target.z);
    this.cameraTargetPos.set(target.x + side, height * Math.min(1.35, 0.8 + pb * 0.2), target.z + dist * pb * zSign);
    this.cameraTargetRoll = THREE.MathUtils.degToRad(dutchDeg);
    this.cameraTargetFov = fov;
  }

  private pickClearSide(target: THREE.Vector3, preferredSide: number): number {
    const zSign = this.playerColor === 'w' ? 1 : -1;
    let leftBlocked = 0;
    let rightBlocked = 0;
    for (const h of this.pieceMap.values()) {
      if (!h.root.visible) continue;
      const p = h.root.position;
      const dx = p.x - target.x;
      const dz = (p.z - target.z) * zSign;
      if (dz > 0.1 && dz < 2.6 && Math.abs(dx) < 1.6) {
        if (dx < 0) leftBlocked++;
        else rightBlocked++;
      }
    }
    if (preferredSide > 0 && rightBlocked > leftBlocked) return -1;
    if (preferredSide < 0 && leftBlocked > rightBlocked) return 1;
    return preferredSide >= 0 ? 1 : -1;
  }

  public isolateCutsceneActors(keepIds: number[]): void {
    const keep = new Set(keepIds.filter((id) => id >= 0));
    for (const h of this.pieceMap.values()) {
      h.root.visible = keep.has(h.id);
    }
  }

  public restoreAllPiecesVisibility(excludeIds: number[] = []): void {
    const excluded = new Set(excludeIds);
    for (const h of this.pieceMap.values()) {
      h.root.visible = !excluded.has(h.id);
    }
  }

  public diveToTile(origin: THREE.Vector3, target: THREE.Vector3, mode: DiveMode = 'ots', sideSign = 1): void {
    const clearSide = this.pickClearSide(target, sideSign);
    const pb = this.getPortraitPullback();
    const dir = new THREE.Vector3().subVectors(target, origin);
    dir.y = 0;
    if (dir.lengthSq() < 0.01) dir.set(0, 0, this.playerColor === 'w' ? -1 : 1);
    dir.normalize();
    const perp = new THREE.Vector3(-dir.z, 0, dir.x).multiplyScalar(clearSide);

    this.cameraLerpSpeed = 6.5;
    if (mode === 'ots') {
      this.cameraTargetLook.set(target.x, 0.62, target.z);
      this.cameraTargetPos.copy(origin).addScaledVector(dir, -1.75 * pb).addScaledVector(perp, 1.18 * pb);
      this.cameraTargetPos.y = 1.16 * Math.min(1.4, 0.8 + pb * 0.2);
      this.cameraTargetRoll = THREE.MathUtils.degToRad(6 * clearSide);
      this.cameraTargetFov = 31;
    } else if (mode === 'low_front') {
      this.cameraTargetLook.set(target.x, 0.64, target.z);
      this.cameraTargetPos.copy(target).addScaledVector(dir, 2.45 * pb).addScaledVector(perp, 0.72 * pb);
      this.cameraTargetPos.y = 0.72 * Math.min(1.4, 0.8 + pb * 0.2);
      this.cameraTargetRoll = THREE.MathUtils.degToRad(-5 * clearSide);
      this.cameraTargetFov = 29;
    } else if (mode === 'sky_tilt') {
      this.cameraTargetLook.set(target.x, 1.25, target.z);
      this.cameraTargetPos.copy(target).addScaledVector(dir, -2.15 * pb).addScaledVector(perp, 1.32 * pb);
      this.cameraTargetPos.y = 0.48 * Math.min(1.4, 0.8 + pb * 0.2);
      this.cameraTargetRoll = THREE.MathUtils.degToRad(8 * clearSide);
      this.cameraTargetFov = 35;
    } else {
      const mid = new THREE.Vector3().lerpVectors(origin, target, 0.5);
      this.cameraTargetLook.set(mid.x, 0.58, mid.z);
      this.cameraTargetPos.copy(mid).addScaledVector(perp, 2.7 * pb).addScaledVector(dir, -0.9 * pb);
      this.cameraTargetPos.y = 1.05 * Math.min(1.4, 0.8 + pb * 0.2);
      this.cameraTargetRoll = THREE.MathUtils.degToRad(9 * clearSide);
      this.cameraTargetFov = 32;
    }
  }

  public longLensBoardShot(fromPos: THREE.Vector3, toPos: THREE.Vector3): void {
    const dir = new THREE.Vector3().subVectors(toPos, fromPos);
    dir.y = 0;
    if (dir.lengthSq() < 0.01) dir.set(0, 0, -1);
    dir.normalize();
    const perp = new THREE.Vector3(-dir.z, 0, dir.x);
    this.cameraLerpSpeed = 5.5;
    this.cameraTargetLook.set(toPos.x, 0.65, toPos.z);
    this.cameraTargetPos.copy(fromPos).addScaledVector(dir, -2.1).addScaledVector(perp, 0.85);
    this.cameraTargetPos.y = 1.02;
    this.cameraTargetRoll = 0;
    this.cameraTargetFov = 22;
  }

  public orbitAroundTarget(
    target: THREE.Vector3,
    angleRad: number,
    radius = 3.2,
    height = 1.4,
    dutchDeg = 5,
    fov = 33,
  ): void {
    const pb = this.getPortraitPullback();
    const scaledRadius = radius * pb;
    this.cameraLerpSpeed = 6.0;
    this.cameraTargetLook.set(target.x, 0.62, target.z);
    this.cameraTargetPos.set(
      target.x + Math.sin(angleRad) * scaledRadius,
      height * Math.min(1.35, 0.8 + pb * 0.2),
      target.z + Math.cos(angleRad) * scaledRadius,
    );
    this.cameraTargetRoll = THREE.MathUtils.degToRad(dutchDeg);
    this.cameraTargetFov = fov;
  }

  public zenithCraneUp(target: THREE.Vector3): void {
    const pb = this.getPortraitPullback();
    this.cameraLerpSpeed = 2.6;
    this.cameraTargetLook.set(target.x * 0.4, 0.25, target.z * 0.4);
    this.cameraTargetPos.set(target.x * 0.3, 10.4 * Math.min(1.45, 0.85 + pb * 0.25), target.z * 0.3 + (this.playerColor === 'w' ? 4.8 : -4.8) * pb);
    this.cameraTargetRoll = 0;
    this.cameraTargetFov = 42;
  }

  public dialogueCloseup(speakerWorld: THREE.Vector3, isWhiteSpeaker: boolean): void {
    const { w, h } = this.getViewportSize();
    const aspect = w / h;
    const pb = this.getPortraitPullback();
    const zSign = this.playerColor === 'w' ? 1 : -1;
    const clearSide = this.pickClearSide(speakerWorld, isWhiteSpeaker ? 1 : -1);
    const side = clearSide * 0.72 * Math.min(1.25, pb);
    this.cameraLerpSpeed = 7.2;
    this.cameraTargetLook.set(speakerWorld.x, aspect < 0.85 ? 0.38 : 0.62, speakerWorld.z);
    this.cameraTargetPos.set(speakerWorld.x + side, 1.14 * Math.min(1.35, 0.85 + pb * 0.2), speakerWorld.z + 2.15 * pb * zSign);
    this.cameraTargetRoll = THREE.MathUtils.degToRad(clearSide * 4);
    this.cameraTargetFov = 27;
  }

  public orbitShowcase(angleRad: number, radius = 6.5, height = 2.4, dutchDeg = 6, fov = 36): void {
    const pb = this.getPortraitPullback();
    const scaledRadius = radius * pb;
    this.cameraLerpSpeed = 5.5;
    this.cameraTargetLook.set(0, 0.48, 0);
    this.cameraTargetPos.set(Math.sin(angleRad) * scaledRadius, height * Math.min(1.35, 0.85 + pb * 0.2), Math.cos(angleRad) * scaledRadius);
    this.cameraTargetRoll = THREE.MathUtils.degToRad(dutchDeg);
    this.cameraTargetFov = fov;
  }

  public setArenaMood(mood: ArenaMood, focusPos?: THREE.Vector3): void {
    if (focusPos) {
      this.duelSpot.position.set(focusPos.x, 6.2, focusPos.z + 1.2);
      this.duelSpot.target.position.copy(focusPos);
    }

    switch (mood) {
      case 'duel':
        this.targetBgColor.setHex(0x161d2b);
        this.hemiLight.intensity = 0.72;
        this.keyLight.color.setHex(0xdce4f0);
        this.keyLight.intensity = 0.85;
        this.duelSpot.color.setHex(0xfff4e0);
        this.duelSpot.intensity = 42;
        this.bloomPass.strength = 0.08;
        break;
      case 'vengeance':
        this.targetBgColor.setHex(0x1c121b);
        this.hemiLight.intensity = 0.62;
        this.keyLight.color.setHex(0xb4c4dc);
        this.keyLight.intensity = 0.72;
        this.duelSpot.color.setHex(0xffe0e2);
        this.duelSpot.intensity = 48;
        this.bloomPass.strength = 0.14;
        break;
      case 'sunset':
        this.targetBgColor.setHex(0x2b1812);
        this.hemiLight.intensity = 0.85;
        this.keyLight.color.setHex(0xffb46b);
        this.keyLight.intensity = 1.65;
        this.duelSpot.color.setHex(0xffd28a);
        this.duelSpot.intensity = 28;
        this.bloomPass.strength = 0.14;
        break;
      case 'twilight':
        this.targetBgColor.setHex(0x19182e);
        this.hemiLight.intensity = 0.75;
        this.keyLight.color.setHex(0xdcc9ff);
        this.keyLight.intensity = 1.05;
        this.duelSpot.color.setHex(0xffe2a8);
        this.duelSpot.intensity = 24;
        this.bloomPass.strength = 0.1;
        break;
      case 'crimson':
        this.targetBgColor.setHex(0x260d14);
        this.hemiLight.intensity = 0.62;
        this.keyLight.color.setHex(0xffa4ae);
        this.keyLight.intensity = 0.9;
        this.duelSpot.color.setHex(0xff4a60);
        this.duelSpot.intensity = 42;
        this.bloomPass.strength = 0.16;
        break;
      default:
        this.targetBgColor.setHex(0x1c2333);
        this.hemiLight.intensity = 1.3;
        this.keyLight.color.setHex(0xfff8ed);
        this.keyLight.intensity = 1.2;
        this.duelSpot.intensity = 0;
        this.bloomPass.strength = 0.0;
        this.bloomPass.enabled = false;
        return;
    }
    this.bloomPass.enabled = this.qualityPreset !== 'low' && this.bloomPass.strength > 0.01;
  }

  public setPieceMadAura(node: SpritePiece25D, intensity: number, colorHex = 0xff223c): void {
    node.mat.uniforms.uMadAura.value = intensity;
    node.mat.uniforms.uMadAuraColor.value.setHex(colorHex);
    this.bloomPass.strength = intensity > 0.1 ? 0.14 : 0.0;
    this.bloomPass.enabled = this.qualityPreset !== 'low' && this.bloomPass.strength > 0.01;
  }

  public playBystanderRecoil(impactPos: THREE.Vector3, radius = 2.2): void {
    for (const h of this.pieceMap.values()) {
      if (h.isAnimating) continue;
      const dist = h.root.position.distanceTo(impactPos);
      if (dist > 0.25 && dist <= radius) {
        const push = new THREE.Vector3().subVectors(h.root.position, impactPos);
        push.y = 0;
        if (push.lengthSq() > 0.001) {
          push.normalize().multiplyScalar((1 - dist / radius) * 0.2);
          h.recoilOffset.copy(push);
        }
      }
    }
  }

  public spawnCheckmateVectors(attackerSqs: Square[], kingSq: Square): void {
    this.clearCheckmateVectors();
    const kingPos = this.squareToWorld(kingSq).setY(0.45);
    const mat = new THREE.MeshBasicMaterial({ color: 0xff1e3a, transparent: true, opacity: 0.85 });
    for (const sq of attackerSqs) {
      const fromPos = this.squareToWorld(sq).setY(0.45);
      const dist = fromPos.distanceTo(kingPos);
      if (dist < 0.2) continue;
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, dist, 8), mat);
      beam.position.copy(fromPos).lerp(kingPos, 0.5);
      beam.lookAt(kingPos);
      beam.rotateX(Math.PI * 0.5);
      this.vectorGroup.add(beam);
    }
  }

  public clearCheckmateVectors(): void {
    this.vectorGroup.clear();
  }

  public clearBoardMarks(): void {
    this.marksGroup.clear();
  }

  public shake(intensity = 0.24, duration = 0.25): void {
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    this.shakeDur = Math.max(duration, 0.01);
    this.shakeTime = this.shakeDur;
  }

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

  public setCrimsonWash(val: number): void {
    this.screenFxPass.uniforms.uCrimsonWash.value = val;
  }

  public setSepia(val: number): void {
    this.screenFxPass.uniforms.uSepia.value = val;
  }

  public setSunsetGlow(val: number): void {
    this.screenFxPass.uniforms.uSunsetGlow.value = val;
  }

  public setBlackout(val: number): void {
    this.screenFxPass.uniforms.uBlackout.value = val;
  }

  public async fadeToBlack(dur = 0.15): Promise<void> {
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
    this.screenFxPass.uniforms.uCrimsonWash.value = 0;
    this.screenFxPass.uniforms.uSepia.value = 0;
    this.screenFxPass.uniforms.uSunsetGlow.value = 0;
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

  public syncFromPieces(
    pieces: PieceVisualRef[],
    _tension: number,
    wDesperate: boolean,
    bDesperate: boolean,
    clearMarks = false,
  ): void {
    this.clearSelection();
    if (clearMarks) {
      this.marksGroup.clear();
      this.clearCheckmateVectors();
      this.lastFromSq = null;
      this.lastToSq = null;
      this.checkKingSq = null;
    }

    this.piecesGroup.clear();
    this.pieceMap.clear();

    for (const p of pieces) {
      const node = this.createSpritePiece(p);
      node.root.position.copy(this.squareToWorld(p.square));
      node.isDesperate = p.color === 'w' ? wDesperate : bDesperate;
      this.refreshPieceMaterial(node);
      this.piecesGroup.add(node.root);
      this.pieceMap.set(p.id, node);
    }
    this.rebuildHighlights();
  }

  private createSpritePiece(p: PieceVisualRef): SpritePiece25D {
    const root = new THREE.Group();
    const sig = getSignatureColor25D(p.type, p.color, p.square);
    const mat = new THREE.ShaderMaterial({
      vertexShader: PIECE_BILLBOARD_VERT,
      fragmentShader: PIECE_BILLBOARD_FRAG,
      transparent: true,
      depthWrite: true,
      uniforms: {
        uMap: { value: getSprite25DTexture(p.type, p.color, 'classic', 'base', p.originFile, p.hasComradeScarf) },
        uTime: { value: 0 },
        uPhase: { value: (p.id % 17) * 0.7 },
        uWindStrength: { value: 0.0 },
        uAuraColor: { value: sig },
        uAuraIntensity: { value: 0.0 },
        uMadAura: { value: 0.0 },
        uMadAuraColor: { value: new THREE.Color(0xff223c) },
        uHitFlash: { value: 0 },
        uAlpha: { value: 1 },
        uDissolve: { value: 0 },
        uDissolveColor: { value: sig.clone() },
        uSkinMode: { value: 0 },
        uRimBoost: { value: 0.0 },
        uRimColor: { value: new THREE.Color(p.color === 'b' ? 0xb8dcff : 0xffe6a3) },
      },
    });
    const quad = new THREE.Mesh(this.sharedQuadGeo, mat);
    quad.position.y = 0.50;
    root.add(quad);

    return {
      id: p.id,
      type: p.type,
      color: p.color,
      square: p.square,
      originFile: p.originFile,
      form: 'classic',
      tier: p.tier,
      hasComradeScarf: p.hasComradeScarf,
      killCount: p.killCount,
      root,
      quad,
      mat,
      isDesperate: false,
      isHovered: false,
      isSelected: false,
      isAnimating: false,
      recoilOffset: new THREE.Vector3(),
    };
  }

  public setPieceForm(node: SpritePiece25D, form: SpriteForm, tier?: SpriteTier, hasScarf?: boolean): void {
    const useWarrior = form === 'warrior' && this.currentSkin !== 'classic';
    node.form = useWarrior ? 'warrior' : 'classic';
    if (tier) node.tier = tier;
    if (hasScarf !== undefined) node.hasComradeScarf = hasScarf;
    node.mat.uniforms.uMap.value = getSprite25DTexture(
      node.type,
      node.color,
      node.form,
      node.tier,
      node.originFile,
      node.hasComradeScarf,
    );
    this.refreshPieceMaterial(node);
  }

  public replacePieceType(node: SpritePiece25D, newType: PieceType, newTier?: SpriteTier): void {
    node.type = newType;
    if (newTier) node.tier = newTier;
    node.mat.uniforms.uMap.value = getSprite25DTexture(
      newType,
      node.color,
      node.form,
      node.tier,
      node.originFile,
      node.hasComradeScarf,
    );
    this.refreshPieceMaterial(node);
  }

  public resetAllToClassic(): void {
    for (const h of this.pieceMap.values()) {
      this.setPieceMadAura(h, 0);
      this.setPieceForm(h, 'classic');
    }
  }

  public refreshPieceMaterial(node: SpritePiece25D): void {
    const sig = getSignatureColor25D(node.type, node.color, node.square);
    node.mat.uniforms.uAuraColor.value.copy(sig);

    let skinMode = 0;
    if (this.currentSkin === 'manga_ink') skinMode = 1;
    else if (this.currentSkin === 'cursed_crystal') skinMode = 2;
    node.mat.uniforms.uSkinMode.value = skinMode;

    // Regular classic chess pieces have ZERO glow/aura & ZERO wind wobble!
    if (node.form === 'classic') {
      node.mat.uniforms.uAuraIntensity.value = 0.0;
      node.mat.uniforms.uWindStrength.value = 0.0;
      node.mat.uniforms.uRimBoost.value = 0.0;
      return;
    }

    // Ominous battle sprite: crisp shader rim separation so Black warriors stand out clearly in dark cutscenes
    node.mat.uniforms.uAuraIntensity.value = 0.0;
    node.mat.uniforms.uWindStrength.value = 1.15;
    node.mat.uniforms.uRimBoost.value = node.color === 'b' ? 1.05 : 0.35;
    node.mat.uniforms.uRimColor.value.setHex(node.color === 'b' ? 0xb8dcff : 0xffe6a3);
  }

  public getPieceById(id: number): SpritePiece25D | undefined {
    return this.pieceMap.get(id);
  }

  public getPieceAtSquare(sq: Square): SpritePiece25D | undefined {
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

  public syncAllVisualAttributes(pieces: PieceVisualRef[], _tension: number, wDesp: boolean, bDesp: boolean): void {
    const byId = new Map(pieces.map((p) => [p.id, p]));
    for (const h of this.pieceMap.values()) {
      const ref = byId.get(h.id);
      if (ref) {
        h.type = ref.type;
        h.square = ref.square;
        h.killCount = ref.killCount;
        h.tier = ref.tier;
        h.hasComradeScarf = ref.hasComradeScarf;
      }
      h.isDesperate = h.color === 'w' ? wDesp : bDesp;
      this.setPieceMadAura(h, 0);
      this.setPieceForm(h, 'classic', h.tier, h.hasComradeScarf);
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
      opacity: isSlash ? 0.85 : 0.48,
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
        this.refreshPieceMaterial(prev);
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
            this.refreshPieceMaterial(oldH);
          }
        }
        this.hoveredSq = newHover;
        if (this.hoveredSq) {
          const p = this.callbacks.getPieceAt(this.hoveredSq);
          if (p && p.color === this.playerColor) {
            const h = this.getPieceAtSquare(this.hoveredSq);
            if (h) {
              h.isHovered = true;
              this.refreshPieceMaterial(h);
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

    window.addEventListener('pointercancel', () => {
      if (!this.dragging) return;
      const dragged = this.dragPiece;
      const selSq = this.selectedSq;
      this.dragging = false;
      this.dragPiece = null;
      this.dragMoved = false;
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
        this.refreshPieceMaterial(prev);
      }
    }
    this.selectedSq = sq;
    this.legalForSelected = this.callbacks.getLegalMovesFrom(sq);
    const node = this.getPieceAtSquare(sq);
    if (node) {
      node.isSelected = true;
      this.refreshPieceMaterial(node);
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
    if (this.selectedSq) this.addOverlay(this.selectedSq, 0x40d1ff, 0.50, 0.94);

    const seen = new Set<Square>();
    for (const mv of this.legalForSelected) {
      if (seen.has(mv.to)) continue;
      seen.add(mv.to);
      if (mv.isCapture()) {
        this.addOverlay(mv.to, 0xf5384d, 0.62, 0.86);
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
    m.position.set(wp.x, 0.015, wp.z);
    this.highlightsGroup.add(m);
  }

  private startLoop(): void {
    const tick = () => {
      requestAnimationFrame(tick);
      const now = performance.now();
      const rawDt = (now - this.lastFrameMs) / 1000;
      this.lastFrameMs = now;
      const dt = Math.min(rawDt, 0.05);
      this.animTime += dt;
      this.screenFxPass.uniforms.uTime.value = this.animTime;

      if (this.scene.background instanceof THREE.Color) {
        this.scene.background.lerp(this.targetBgColor, Math.min(1, dt * 4.0));
      }

      // Title demo orbit pan around the live classic board
      if (this.titleDemoOrbit) {
        this.titleOrbitAngle += dt * 0.14;
        this.cameraLerpSpeed = 3.2;
        const { w: vw, h: vh } = this.getViewportSize();
        const aspect = vw / vh;
        const scale =
          aspect < 1.05
            ? Math.max(1.0, 5.2 / (Math.tan(THREE.MathUtils.degToRad(18)) * Math.max(aspect, 0.32) * 11.0))
            : 1.0;
        this.cameraTargetLook.set(0, 0.15, 0);
        this.cameraTargetPos.set(
          Math.sin(this.titleOrbitAngle) * 9.8 * scale,
          7.4 * scale,
          Math.cos(this.titleOrbitAngle) * 9.8 * scale,
        );
        this.cameraTargetRoll = 0;
        this.cameraTargetFov = 36;
      } else if (this.heroOrbitTarget) {
        this.heroOrbitAngle += dt * 0.44;
        this.cameraLerpSpeed = 5.2;
        const pb = this.getPortraitPullback();
        const heroRadius = 2.65 * pb;
        const heroHeight = 1.08 * Math.min(1.35, 0.85 + pb * 0.25);
        this.cameraTargetLook.set(
          this.heroOrbitTarget.x,
          this.heroOrbitTarget.y + 0.56,
          this.heroOrbitTarget.z,
        );
        this.cameraTargetPos.set(
          this.heroOrbitTarget.x + Math.sin(this.heroOrbitAngle) * heroRadius,
          this.heroOrbitTarget.y + heroHeight,
          this.heroOrbitTarget.z + Math.cos(this.heroOrbitAngle) * heroRadius,
        );
        this.cameraTargetRoll = THREE.MathUtils.degToRad(3.5);
        this.cameraTargetFov = 29;
      }

      const w = Math.min(1, dt * this.cameraLerpSpeed);
      this.camera.position.lerp(this.cameraTargetPos, w);
      this.currentLook.lerp(this.cameraTargetLook, w);
      this.currentRoll = THREE.MathUtils.lerp(this.currentRoll, this.cameraTargetRoll, w);
      if (Math.abs(this.camera.fov - this.cameraTargetFov) > 0.05) {
        this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, this.cameraTargetFov, w);
        this.camera.updateProjectionMatrix();
      }

      const shakeOffset = new THREE.Vector3();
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

      for (const h of this.pieceMap.values()) {
        h.mat.uniforms.uTime.value = this.animTime;
        if (h.recoilOffset.lengthSq() > 0.0001) {
          h.recoilOffset.lerp(new THREE.Vector3(), Math.min(1, dt * 10));
          const baseW = this.squareToWorld(h.square);
          if (!h.isAnimating && !this.dragging) {
            h.root.position.copy(baseW).add(h.recoilOffset);
          }
        }
        if (h.isAnimating) continue;

        const isWarrior = h.form === 'warrior';
        const baseScale = isWarrior ? 1.24 : 0.96;
        const breath = isWarrior ? Math.sin(this.animTime * 2.6 + h.id) * 0.015 : 0;
        let ty = isWarrior ? 0.58 : 0.46;
        let sx = 1.0 + breath * 0.5;
        let sy = 1.0 + breath;
        if (h.isHovered) {
          sx = 1.05;
          sy = 0.96;
          ty -= 0.02;
        }
        if (h.isSelected) {
          sx = 1.09;
          sy = 1.09;
          ty += 0.08;
        }
        h.quad.scale.lerp(new THREE.Vector3(sx * baseScale, sy * baseScale, 1.0), Math.min(1, dt * 14));
        h.quad.position.y = THREE.MathUtils.lerp(h.quad.position.y, ty, Math.min(1, dt * 14));
      }

      const u = this.screenFxPass.uniforms;
      const hasPostFx =
        this.bloomPass.enabled ||
        (u.uImpactFlash.value as number) > 0.001 ||
        (u.uChromatic.value as number) > 0.001 ||
        (u.uSpeedLines.value as number) > 0.001 ||
        (u.uVignette.value as number) > 0.001 ||
        (u.uBlackout.value as number) > 0.001 ||
        (u.uCrimsonWash.value as number) > 0.001 ||
        (u.uSepia.value as number) > 0.001 ||
        (u.uSunsetGlow.value as number) > 0.001;

      if (!hasPostFx) {
        this.renderer.toneMapping = THREE.NoToneMapping;
        this.renderer.render(this.scene, this.camera);
      } else {
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.composer.render();
      }
      this.camera.position.copy(savedPos);
    };
    requestAnimationFrame(tick);
  }
}
