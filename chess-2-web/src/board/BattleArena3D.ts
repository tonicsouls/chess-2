import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { settingsStore } from '../state/settings';
import type { ColorSide, PieceSkin, PieceType, QualityPreset } from '../types/chess';
import {
  createPiece3D,
  refreshPieceAura,
  setPieceWarriorForm,
  type Piece3DHandle,
} from './PieceFactory';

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

export class BattleArena3D {
  public readonly canvas: HTMLCanvasElement;
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly renderer: THREE.WebGLRenderer;
  public readonly actorsGroup = new THREE.Group();
  public readonly vfxGroup = new THREE.Group();

  private readonly composer: EffectComposer;
  private readonly bloomPass: UnrealBloomPass;
  private readonly screenFxPass: ShaderPass;
  private keyLight!: THREE.DirectionalLight;

  private active = false;
  private rafId: number | null = null;
  private animTime = 0;
  private lastFrameMs = performance.now();
  private actors: Piece3DHandle[] = [];

  // Camera rig
  public cameraTargetPos = new THREE.Vector3(0, 2.2, 6.2);
  public cameraTargetLook = new THREE.Vector3(0, 0.65, 0);
  public cameraTargetFov = 36;
  public cameraTargetRoll = 0;
  public cameraLerpSpeed = 8.5;
  private currentLook = new THREE.Vector3(0, 0.65, 0);
  private currentRoll = 0;
  private shakeTime = 0;
  private shakeDur = 0.01;
  private shakeIntensity = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000000);

    this.camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 100);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.55,
      0.35,
      0.80,
    );
    this.composer.addPass(this.bloomPass);
    this.screenFxPass = new ShaderPass(ScreenFXShader);
    this.composer.addPass(this.screenFxPass);
    this.composer.addPass(new OutputPass());

    this.setupLights();
    this.buildArenaStage();

    this.scene.add(this.actorsGroup);
    this.scene.add(this.vfxGroup);

    this.applyQualityPreset(settingsStore.get().qualityPreset);
    window.addEventListener('resize', () => this.onResize());
    settingsStore.subscribe((st) => this.applyQualityPreset(st.qualityPreset));
    this.onResize();
  }

  private setupLights(): void {
    const hemi = new THREE.HemisphereLight(0xdce6ff, 0x262c3d, 1.3);
    this.scene.add(hemi);

    this.keyLight = new THREE.DirectionalLight(0xfff5e6, 2.05);
    this.keyLight.position.set(4.5, 9.5, 5.5);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    this.keyLight.shadow.camera.near = 1;
    this.keyLight.shadow.camera.far = 25;
    const d = 5.5;
    this.keyLight.shadow.camera.left = -d;
    this.keyLight.shadow.camera.right = d;
    this.keyLight.shadow.camera.top = d;
    this.keyLight.shadow.camera.bottom = -d;
    this.scene.add(this.keyLight);

    const rim = new THREE.DirectionalLight(0x80ccff, 1.5);
    rim.position.set(-4.5, 5.5, -7.0);
    this.scene.add(rim);

    const warmFill = new THREE.DirectionalLight(0xffdfb8, 0.65);
    warmFill.position.set(0, 4.0, 8.0);
    this.scene.add(warmFill);
  }

  private buildArenaStage(): void {
    // Open, uncluttered octagonal cracked-marble dueling stage in pure black void!
    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(4.6, 4.9, 0.36, 8),
      new THREE.MeshStandardMaterial({ color: 0x212530, roughness: 0.45, metalness: 0.25 }),
    );
    platform.position.y = -0.18;
    platform.receiveShadow = true;
    this.scene.add(platform);

    const goldRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.35, 0.045, 8, 48),
      new THREE.MeshStandardMaterial({ color: 0xd4ad4f, roughness: 0.28, metalness: 0.78 }),
    );
    goldRing.rotation.x = Math.PI * 0.5;
    goldRing.position.y = 0.01;
    this.scene.add(goldRing);

    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.5, 0.025, 8, 40),
      new THREE.MeshBasicMaterial({ color: 0x48dcff, transparent: true, opacity: 0.32 }),
    );
    innerRing.rotation.x = Math.PI * 0.5;
    innerRing.position.y = 0.012;
    this.scene.add(innerRing);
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
  }

  public setActive(active: boolean): void {
    this.active = active;
    this.canvas.classList.toggle('hidden', !active);
    if (active) {
      this.lastFrameMs = performance.now();
      if (this.rafId === null) {
        this.rafId = requestAnimationFrame(() => this.loop());
      }
    } else {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.clearStage();
      this.clearScreenFx();
    }
  }

  public clearStage(): void {
    this.actors = [];
    this.actorsGroup.clear();
    this.vfxGroup.clear();
  }

  public stageDuel(
    attackerType: PieceType,
    attackerColor: ColorSide,
    defenderType: PieceType,
    defenderColor: ColorSide,
    square: string,
    skin: PieceSkin,
  ): { attacker: Piece3DHandle; defender: Piece3DHandle; atkPos: THREE.Vector3; defPos: THREE.Vector3 } {
    this.clearStage();
    const atkPos = new THREE.Vector3(-2.1, 0, 0.2);
    const defPos = new THREE.Vector3(2.1, 0, -0.2);

    const attacker = createPiece3D(1, attackerType, attackerColor, square, skin);
    attacker.root.position.copy(atkPos);
    attacker.root.rotation.y = Math.PI * 0.5;
    setPieceWarriorForm(attacker, true, skin);

    const defender = createPiece3D(2, defenderType, defenderColor, square, skin);
    defender.root.position.copy(defPos);
    defender.root.rotation.y = -Math.PI * 0.5;
    setPieceWarriorForm(defender, true, skin);

    this.actors.push(attacker, defender);
    this.actorsGroup.add(attacker.root, defender.root);
    this.resetArenaCamera(true);
    return { attacker, defender, atkPos, defPos };
  }

  public stageSolo(
    type: PieceType,
    color: ColorSide,
    square: string,
    skin: PieceSkin,
    warrior = true,
  ): { actor: Piece3DHandle; pos: THREE.Vector3 } {
    this.clearStage();
    const pos = new THREE.Vector3(0, 0, 0);
    const actor = createPiece3D(1, type, color, square, skin);
    actor.root.position.copy(pos);
    setPieceWarriorForm(actor, warrior, skin);
    this.actors.push(actor);
    this.actorsGroup.add(actor.root);
    this.resetArenaCamera(true);
    return { actor, pos };
  }

  public stageCastling(color: ColorSide, skin: PieceSkin): {
    king: Piece3DHandle;
    rook: Piece3DHandle;
    kStart: THREE.Vector3;
    kEnd: THREE.Vector3;
    rStart: THREE.Vector3;
    rEnd: THREE.Vector3;
  } {
    this.clearStage();
    const kStart = new THREE.Vector3(-2.2, 0, 0);
    const rStart = new THREE.Vector3(2.2, 0, 0);
    const kEnd = new THREE.Vector3(1.1, 0, 0);
    const rEnd = new THREE.Vector3(-1.1, 0, 0);

    const king = createPiece3D(1, 'k', color, 'e1', skin);
    king.root.position.copy(kStart);
    setPieceWarriorForm(king, true, skin);

    const rook = createPiece3D(2, 'r', color, 'h1', skin);
    rook.root.position.copy(rStart);
    setPieceWarriorForm(rook, true, skin);

    this.actors.push(king, rook);
    this.actorsGroup.add(king.root, rook.root);
    this.resetArenaCamera(true);
    return { king, rook, kStart, kEnd, rStart, rEnd };
  }

  public stageOpeningRoster(skin: PieceSkin): Piece3DHandle[] {
    this.clearStage();
    const specs: Array<{ t: PieceType; c: ColorSide; x: number; z: number }> = [
      { t: 'p', c: 'w', x: -2.6, z: 1.5 },
      { t: 'n', c: 'b', x: -1.6, z: -1.5 },
      { t: 'b', c: 'w', x: -0.5, z: 1.8 },
      { t: 'r', c: 'b', x: 0.6, z: -1.8 },
      { t: 'q', c: 'w', x: 1.7, z: 1.4 },
      { t: 'k', c: 'b', x: 2.7, z: -1.4 },
    ];
    for (let i = 0; i < specs.length; i++) {
      const s = specs[i];
      const h = createPiece3D(i + 1, s.t, s.c, 'd4', skin);
      h.root.position.set(s.x, 0, s.z);
      h.root.lookAt(0, 0, 0);
      setPieceWarriorForm(h, false, skin);
      this.actors.push(h);
      this.actorsGroup.add(h.root);
    }
    return this.actors;
  }

  public igniteOpeningActors(skin: PieceSkin): void {
    for (const h of this.actors) {
      setPieceWarriorForm(h, true, skin);
      refreshPieceAura(h, 100);
    }
  }

  public removeActor(actor: Piece3DHandle): void {
    this.actorsGroup.remove(actor.root);
    this.actors = this.actors.filter((a) => a !== actor);
  }

  public replaceActorModel(oldActor: Piece3DHandle, newType: PieceType, square: string, skin: PieceSkin): Piece3DHandle {
    const pos = oldActor.root.position.clone();
    this.removeActor(oldActor);
    const fresh = createPiece3D(oldActor.id, newType, oldActor.color, square, skin);
    fresh.root.position.copy(pos);
    setPieceWarriorForm(fresh, true, skin);
    this.actors.push(fresh);
    this.actorsGroup.add(fresh.root);
    return fresh;
  }

  public resetArenaCamera(snap = false): void {
    const isPortrait = window.innerHeight > window.innerWidth;
    this.cameraTargetPos.set(0, isPortrait ? 3.2 : 2.35, isPortrait ? 8.8 : 6.4);
    this.cameraTargetLook.set(0, 0.68, 0);
    this.cameraTargetFov = isPortrait ? 42 : 36;
    this.cameraTargetRoll = 0;
    this.cameraLerpSpeed = 8.5;
    if (snap) {
      this.camera.position.copy(this.cameraTargetPos);
      this.currentLook.copy(this.cameraTargetLook);
      this.camera.lookAt(this.currentLook);
      this.camera.fov = this.cameraTargetFov;
      this.camera.updateProjectionMatrix();
    }
  }

  public whipPanTo(target: THREE.Vector3, dist = 3.2, height = 1.65, dutchDeg = 10, fov = 33, speed = 10): void {
    const side = dutchDeg >= 0 ? 1.1 : -1.1;
    this.cameraLerpSpeed = speed;
    this.cameraTargetLook.set(target.x, 0.65, target.z);
    this.cameraTargetPos.set(target.x + side, height, target.z + dist);
    this.cameraTargetRoll = THREE.MathUtils.degToRad(dutchDeg);
    this.cameraTargetFov = fov;
  }

  public dialogueCloseup(speakerWorld: THREE.Vector3, isWhiteSpeaker: boolean): void {
    const side = isWhiteSpeaker ? 0.8 : -0.8;
    this.cameraLerpSpeed = 11.0;
    this.cameraTargetLook.set(speakerWorld.x, 0.72, speakerWorld.z);
    this.cameraTargetPos.set(speakerWorld.x + side, 1.25, speakerWorld.z + 2.35);
    this.cameraTargetRoll = THREE.MathUtils.degToRad(isWhiteSpeaker ? 6 : -6);
    this.cameraTargetFov = 28;
  }

  public panAlongAction(startW: THREE.Vector3, endW: THREE.Vector3, sideSign = 1, dutchDeg = 10): void {
    const mid = new THREE.Vector3().lerpVectors(startW, endW, 0.5);
    this.cameraLerpSpeed = 7.5;
    this.cameraTargetLook.set(mid.x, 0.68, mid.z);
    this.cameraTargetPos.set(mid.x + sideSign * 1.4, 2.0, 4.4);
    this.cameraTargetRoll = THREE.MathUtils.degToRad(dutchDeg);
    this.cameraTargetFov = 35;
  }

  public orbitShowcase(angleRad: number, radius = 6.2, height = 2.3, dutchDeg = 6, fov = 36): void {
    this.cameraLerpSpeed = 6.5;
    this.cameraTargetLook.set(0, 0.6, 0);
    this.cameraTargetPos.set(Math.sin(angleRad) * radius, height, Math.cos(angleRad) * radius);
    this.cameraTargetRoll = THREE.MathUtils.degToRad(dutchDeg);
    this.cameraTargetFov = fov;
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

  private loop(): void {
    if (!this.active) {
      this.rafId = null;
      return;
    }
    this.rafId = requestAnimationFrame(() => this.loop());

    const now = performance.now();
    const rawDt = (now - this.lastFrameMs) / 1000;
    this.lastFrameMs = now;
    const dt = Math.min(rawDt, 0.05);
    this.animTime += dt;
    this.screenFxPass.uniforms.uTime.value = this.animTime;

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

    for (const h of this.actors) {
      for (let i = 0; i < h.animatedParts.length; i++) {
        const part = h.animatedParts[i];
        part.rotation.y += dt * (i % 2 === 0 ? 2.0 : -1.6);
        if (h.type === 'p') {
          part.rotation.x = Math.sin(this.animTime * 6 + h.id) * 0.14;
        }
      }
    }

    this.composer.render();
    this.camera.position.copy(savedPos);
  }
}
