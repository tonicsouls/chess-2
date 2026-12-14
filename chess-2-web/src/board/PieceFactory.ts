import * as THREE from 'three';
import type { ColorSide, PieceSkin, PieceType } from '../types/chess';

export interface Piece3DHandle {
  id: number;
  type: PieceType;
  color: ColorSide;
  square: string;
  root: THREE.Group;
  bodyGroup: THREE.Group;
  classicGroup: THREE.Group;
  warriorGroup: THREE.Group;
  auraRing: THREE.Mesh;
  animatedParts: THREE.Object3D[];
  rankRings: THREE.Mesh[];
  shaderUniforms: {
    uDissolve: { value: number };
    uEdgeColor: { value: THREE.Color };
    uHitFlash: { value: number };
  };
  materials: THREE.Material[];
  isWarrior: boolean;
  isDesperate: boolean;
  isHovered: boolean;
  isSelected: boolean;
}

export function getSignatureColor(type: PieceType, color: ColorSide, square: string): THREE.Color {
  if (type === 'b') {
    const f = square.charCodeAt(0) - 97;
    const r = Number(square[1]) - 1;
    const isLight = (f + r) % 2 === 1;
    return new THREE.Color(isLight ? 0xffd84d : 0x9b3dff); // Solar Gold vs Deep Violet Void
  }
  if (type === 'r') return new THREE.Color(0xff7728);
  if (type === 'q') return new THREE.Color(color === 'w' ? 0xb455ff : 0xff2858);
  if (type === 'k') return new THREE.Color(0xffd447);
  return new THREE.Color(color === 'w' ? 0x45d8ff : 0xff3656);
}

function attachDissolveShader(
  mat: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial | THREE.MeshToonMaterial,
  uniforms: Piece3DHandle['shaderUniforms'],
): void {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uDissolve = uniforms.uDissolve;
    shader.uniforms.uEdgeColor = uniforms.uEdgeColor;
    shader.uniforms.uHitFlash = uniforms.uHitFlash;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
varying vec3 vLocalPos;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
vLocalPos = position;`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
varying vec3 vLocalPos;
uniform float uDissolve;
uniform vec3 uEdgeColor;
uniform float uHitFlash;`,
      )
      .replace(
        '#include <dithering_fragment>',
        `if (uDissolve > 0.001) {
  float h = clamp((vLocalPos.y + 0.1) / 1.55, 0.0, 1.0);
  float n = fract(sin(dot(floor(vLocalPos.xz * 18.0 + vLocalPos.y * 14.0), vec2(12.9898, 78.233))) * 43758.5453);
  float thresh = mix(h, n, 0.42);
  if (thresh < uDissolve) {
    discard;
  }
  float band = 1.0 - smoothstep(uDissolve, uDissolve + 0.14, thresh);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uEdgeColor * 2.2, band);
}
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0), clamp(uHitFlash, 0.0, 1.0));
#include <dithering_fragment>`,
      );
  };
  mat.customProgramCacheKey = () => `chess2_dissolve_${mat.type}`;
}

function makeLatheProfile(points: Array<[number, number]>, segments = 24): THREE.LatheGeometry {
  const vecs = points.map(([x, y]) => new THREE.Vector2(x, y));
  const geo = new THREE.LatheGeometry(vecs, segments);
  geo.computeVertexNormals();
  return geo;
}

function buildClassicMesh(
  type: PieceType,
  mainMat: THREE.Material,
  trimMat: THREE.Material,
  accentMat: THREE.Material,
): THREE.Group {
  const g = new THREE.Group();

  // Shared museum-grade pedestal base
  const baseGeo = makeLatheProfile([
    [0.0, 0.0],
    [0.36, 0.0],
    [0.36, 0.06],
    [0.31, 0.11],
    [0.27, 0.16],
    [0.0, 0.16],
  ]);
  const base = new THREE.Mesh(baseGeo, mainMat);
  base.castShadow = true;
  base.receiveShadow = true;
  g.add(base);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.024, 10, 24), trimMat);
  collar.rotation.x = Math.PI * 0.5;
  collar.position.y = 0.15;
  g.add(collar);

  switch (type) {
    case 'p': {
      const stem = new THREE.Mesh(
        makeLatheProfile([
          [0.22, 0.16],
          [0.14, 0.36],
          [0.11, 0.54],
          [0.17, 0.57],
          [0.11, 0.61],
        ]),
        mainMat,
      );
      stem.castShadow = true;
      g.add(stem);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.165, 20, 16), mainMat);
      head.position.y = 0.76;
      head.castShadow = true;
      g.add(head);
      break;
    }
    case 'n': {
      const ped = new THREE.Mesh(
        makeLatheProfile([
          [0.23, 0.16],
          [0.18, 0.36],
          [0.16, 0.44],
        ]),
        mainMat,
      );
      ped.castShadow = true;
      g.add(ped);
      // Sculpted angular horse neck, snout, ears & mane
      const neck = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.44, 0.28), mainMat);
      neck.position.set(0, 0.62, -0.02);
      neck.rotation.x = 0.22;
      neck.castShadow = true;
      g.add(neck);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.36), mainMat);
      head.position.set(0, 0.84, 0.10);
      head.rotation.x = -0.32;
      head.castShadow = true;
      g.add(head);
      const mane = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.46, 0.12), trimMat);
      mane.position.set(0, 0.72, -0.15);
      mane.rotation.x = 0.18;
      g.add(mane);
      for (const sx of [-0.07, 0.07]) {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 6), mainMat);
        ear.position.set(sx, 0.99, -0.03);
        g.add(ear);
      }
      break;
    }
    case 'b': {
      const stem = new THREE.Mesh(
        makeLatheProfile([
          [0.23, 0.16],
          [0.14, 0.46],
          [0.11, 0.66],
          [0.19, 0.70],
          [0.15, 0.84],
          [0.18, 0.94],
          [0.08, 1.08],
          [0.0, 1.12],
        ]),
        mainMat,
      );
      stem.castShadow = true;
      g.add(stem);
      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 12), trimMat);
      finial.position.y = 1.16;
      g.add(finial);
      const sash = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 8, 22), accentMat);
      sash.rotation.set(Math.PI * 0.35, 0, Math.PI * 0.25);
      sash.position.y = 0.88;
      g.add(sash);
      break;
    }
    case 'r': {
      const tower = new THREE.Mesh(
        makeLatheProfile([
          [0.25, 0.16],
          [0.20, 0.32],
          [0.18, 0.78],
          [0.25, 0.86],
          [0.25, 1.00],
          [0.16, 1.00],
          [0.16, 0.92],
          [0.0, 0.92],
        ]),
        mainMat,
      );
      tower.castShadow = true;
      g.add(tower);
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.10, 0.08), mainMat);
        merlon.position.set(Math.cos(ang) * 0.21, 1.04, Math.sin(ang) * 0.21);
        merlon.rotation.y = -ang;
        merlon.castShadow = true;
        g.add(merlon);
      }
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.02, 8, 24), trimMat);
      band.rotation.x = Math.PI * 0.5;
      band.position.y = 0.78;
      g.add(band);
      break;
    }
    case 'q': {
      const body = new THREE.Mesh(
        makeLatheProfile([
          [0.26, 0.16],
          [0.16, 0.42],
          [0.13, 0.78],
          [0.21, 0.96],
          [0.25, 1.12],
          [0.14, 1.08],
          [0.0, 1.18],
        ]),
        mainMat,
      );
      body.castShadow = true;
      g.add(body);
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.16, 6), trimMat);
        spike.position.set(Math.cos(ang) * 0.20, 1.18, Math.sin(ang) * 0.20);
        spike.rotation.z = -Math.cos(ang) * 0.25;
        spike.rotation.x = Math.sin(ang) * 0.25;
        g.add(spike);
      }
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 0), accentMat);
      orb.position.y = 1.30;
      g.add(orb);
      break;
    }
    case 'k': {
      const body = new THREE.Mesh(
        makeLatheProfile([
          [0.27, 0.16],
          [0.17, 0.44],
          [0.14, 0.86],
          [0.23, 1.06],
          [0.20, 1.18],
          [0.0, 1.22],
        ]),
        mainMat,
      );
      body.castShadow = true;
      g.add(body);
      const vCross = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.24, 0.065), trimMat);
      vCross.position.y = 1.34;
      g.add(vCross);
      const hCross = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 0.06), trimMat);
      hCross.position.y = 1.37;
      g.add(hCross);
      break;
    }
  }

  return g;
}

function buildWarriorAttachments(
  type: PieceType,
  color: ColorSide,
  sigColor: THREE.Color,
  armorMat: THREE.Material,
  glowMat: THREE.Material,
  animatedParts: THREE.Object3D[],
  rankRings: THREE.Mesh[],
): THREE.Group {
  const wg = new THREE.Group();
  const dirZ = color === 'w' ? -1 : 1;

  // Glowing anime eyes / visor on every Warrior Form
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.045, 0.06), glowMat);
  visor.position.set(0, type === 'p' ? 0.78 : type === 'q' || type === 'k' ? 1.08 : 0.88, dirZ * 0.14);
  wg.add(visor);

  switch (type) {
    case 'p': {
      // Martial headband + fluttering tails + rising short blade + rank-up runic rings
      const headband = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 8, 20), glowMat);
      headband.rotation.x = Math.PI * 0.5;
      headband.position.y = 0.84;
      wg.add(headband);

      const tailGroup = new THREE.Group();
      tailGroup.position.set(0, 0.84, -dirZ * 0.16);
      const tail1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.34), glowMat);
      tail1.position.set(0.04, -0.04, -dirZ * 0.16);
      tail1.rotation.y = 0.3;
      const tail2 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.025, 0.26), glowMat);
      tail2.position.set(-0.05, -0.08, -dirZ * 0.12);
      tail2.rotation.y = -0.35;
      tailGroup.add(tail1, tail2);
      wg.add(tailGroup);
      animatedParts.push(tailGroup);

      // Short blade
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.42, 0.08), glowMat);
      blade.position.set(0.24, 0.58, dirZ * 0.08);
      blade.rotation.z = -0.35;
      wg.add(blade);

      // Rank-up glowing runic arm/waist rings (ignite per rank advanced!)
      for (let i = 0; i < 3; i++) {
        const r = new THREE.Mesh(new THREE.TorusGeometry(0.23 + i * 0.04, 0.015, 6, 20), glowMat);
        r.rotation.x = Math.PI * 0.5;
        r.position.y = 0.28 + i * 0.16;
        r.visible = false;
        wg.add(r);
        rankRings.push(r);
      }
      break;
    }

    case 'n': {
      // Shinobi shadow cloak + dual curved daggers
      const cloak = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.72, 8, 1, true), armorMat);
      cloak.position.set(0, 0.46, -dirZ * 0.08);
      cloak.rotation.x = dirZ * 0.18;
      wg.add(cloak);

      for (const sx of [-1, 1]) {
        const dagger = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.46, 0.08), glowMat);
        dagger.position.set(sx * 0.28, 0.58, dirZ * 0.14);
        dagger.rotation.set(dirZ * 0.4, 0, sx * -0.45);
        wg.add(dagger);
      }
      break;
    }

    case 'b': {
      // Arcane Sniper: geometric orbiting light prisms + diagonal railgun-staff
      const orbitGroup = new THREE.Group();
      orbitGroup.position.y = 0.78;
      for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const prism = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), glowMat);
        prism.position.set(Math.cos(ang) * 0.36, Math.sin(ang * 2) * 0.1, Math.sin(ang) * 0.36);
        orbitGroup.add(prism);
      }
      wg.add(orbitGroup);
      animatedParts.push(orbitGroup);

      const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.35, 8), armorMat);
      staff.position.set(0.26, 0.76, dirZ * 0.05);
      staff.rotation.z = -0.35;
      wg.add(staff);
      const tip = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), glowMat);
      tip.position.set(0.49, 1.38, dirZ * 0.05);
      wg.add(tip);
      break;
    }

    case 'r': {
      // Unstoppable Juggernaut: fortress shoulder pauldrons, magma exhaust vents, heavy warhammer
      for (const sx of [-1, 1]) {
        const pauldron = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.26), armorMat);
        pauldron.position.set(sx * 0.29, 0.74, 0);
        pauldron.rotation.z = sx * -0.18;
        wg.add(pauldron);
        const vent = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 0.12), glowMat);
        vent.position.set(sx * 0.31, 0.86, -dirZ * 0.05);
        wg.add(vent);
      }
      const hammerShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.05, 8), armorMat);
      hammerShaft.position.set(0.32, 0.68, dirZ * 0.14);
      hammerShaft.rotation.z = -0.22;
      wg.add(hammerShaft);
      const hammerHead = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.30), glowMat);
      hammerHead.position.set(0.42, 1.15, dirZ * 0.14);
      wg.add(hammerHead);
      break;
    }

    case 'q': {
      // Upgraded Sovereign Calamity Queen: floating halo crown, gravity distortion ring, star-lined flowing cape, reality-cleaving crystal blade
      const gravRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.022, 8, 32), glowMat);
      gravRing.rotation.x = Math.PI * 0.5;
      gravRing.position.y = 0.24;
      wg.add(gravRing);
      animatedParts.push(gravRing);

      const haloRing = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.018, 8, 28), glowMat);
      haloRing.rotation.x = Math.PI * 0.5;
      haloRing.position.y = 1.40;
      wg.add(haloRing);
      animatedParts.push(haloRing);

      const cape = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.05, 10, 1, true), armorMat);
      cape.position.set(0, 0.58, -dirZ * 0.14);
      cape.rotation.x = dirZ * 0.22;
      wg.add(cape);

      const bladeGroup = new THREE.Group();
      bladeGroup.position.set(0.34, 0.85, dirZ * 0.10);
      const blade = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), glowMat);
      blade.scale.set(0.45, 4.6, 0.25);
      blade.rotation.z = -0.32;
      bladeGroup.add(blade);
      wg.add(bladeGroup);
      animatedParts.push(bladeGroup);
      break;
    }

    case 'k': {
      // Supreme Commander: golden command aura ring + broadsword pillar + royal battle mantle
      const cmdRing = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.024, 8, 32), glowMat);
      cmdRing.rotation.x = Math.PI * 0.5;
      cmdRing.position.y = 0.18;
      wg.add(cmdRing);
      animatedParts.push(cmdRing);

      const mantle = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.42, 0.85, 10, 1, true), armorMat);
      mantle.position.set(0, 0.52, -dirZ * 0.08);
      wg.add(mantle);

      const sword = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.25, 0.03), glowMat);
      sword.position.set(0.36, 0.64, dirZ * 0.12);
      wg.add(sword);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.05, 0.07), armorMat);
      guard.position.set(0.36, 1.02, dirZ * 0.12);
      wg.add(guard);
      break;
    }
  }

  void sigColor;
  return wg;
}

export function createPiece3D(
  id: number,
  type: PieceType,
  color: ColorSide,
  square: string,
  skin: PieceSkin,
): Piece3DHandle {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const sigColor = getSignatureColor(type, color, square);
  const uniforms: Piece3DHandle['shaderUniforms'] = {
    uDissolve: { value: 0 },
    uEdgeColor: { value: sigColor.clone() },
    uHitFlash: { value: 0 },
  };

  const mainMat = new THREE.MeshStandardMaterial({
    color: color === 'w' ? 0xf5f0e6 : 0x2e3446,
    roughness: color === 'w' ? 0.34 : 0.26,
    metalness: color === 'w' ? 0.15 : 0.45,
    emissive: color === 'w' ? 0x000000 : 0x0b0e16,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: color === 'w' ? 0xd9b24c : 0xe3b94b,
    roughness: 0.25,
    metalness: 0.82,
  });
  const armorMat = new THREE.MeshStandardMaterial({
    color: color === 'w' ? 0x26344a : 0x2a141d,
    roughness: 0.35,
    metalness: 0.55,
    side: THREE.DoubleSide,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: sigColor,
    emissive: sigColor,
    emissiveIntensity: 1.65,
    roughness: 0.2,
  });

  attachDissolveShader(mainMat, uniforms);
  attachDissolveShader(trimMat, uniforms);
  attachDissolveShader(armorMat, uniforms);
  attachDissolveShader(glowMat, uniforms);

  const classicGroup = buildClassicMesh(type, mainMat, trimMat, glowMat);
  bodyGroup.add(classicGroup);

  const animatedParts: THREE.Object3D[] = [];
  const rankRings: THREE.Mesh[] = [];
  const warriorGroup = buildWarriorAttachments(
    type,
    color,
    sigColor,
    armorMat,
    glowMat,
    animatedParts,
    rankRings,
  );
  warriorGroup.visible = false;
  bodyGroup.add(warriorGroup);

  // Ground energy selection/tension aura ring
  const auraMat = new THREE.MeshBasicMaterial({
    color: sigColor,
    transparent: true,
    opacity: 0.0,
    side: THREE.DoubleSide,
  });
  const auraRing = new THREE.Mesh(new THREE.RingGeometry(0.36, 0.45, 28), auraMat);
  auraRing.rotation.x = -Math.PI * 0.5;
  auraRing.position.y = 0.02;
  root.add(auraRing);

  const handle: Piece3DHandle = {
    id,
    type,
    color,
    square,
    root,
    bodyGroup,
    classicGroup,
    warriorGroup,
    auraRing,
    animatedParts,
    rankRings,
    shaderUniforms: uniforms,
    materials: [mainMat, trimMat, armorMat, glowMat],
    isWarrior: false,
    isDesperate: false,
    isHovered: false,
    isSelected: false,
  };

  applyPieceSkin(handle, skin);
  return handle;
}

export function applyPieceSkin(handle: Piece3DHandle, skin: PieceSkin): void {
  const [mainMat, trimMat, , glowMat] = handle.materials as THREE.MeshStandardMaterial[];
  const sigColor = getSignatureColor(handle.type, handle.color, handle.square);

  if (skin === 'manga_ink') {
    mainMat.color.setHex(handle.color === 'w' ? 0xffffff : 0x0b0b0f);
    mainMat.roughness = 0.9;
    mainMat.metalness = 0.0;
    mainMat.emissive.setHex(handle.color === 'w' ? 0x222222 : 0x000000);
    trimMat.color.setHex(handle.color === 'w' ? 0x111111 : 0xffffff);
    glowMat.emissiveIntensity = 1.9;
  } else if (skin === 'cursed_crystal') {
    mainMat.color.setHex(handle.color === 'w' ? 0x1a3346 : 0x260c1a);
    mainMat.roughness = 0.12;
    mainMat.metalness = 0.78;
    mainMat.emissive.copy(sigColor).multiplyScalar(0.35);
    trimMat.color.copy(sigColor);
    glowMat.emissiveIntensity = 2.4;
  } else {
    mainMat.color.setHex(handle.color === 'w' ? 0xf5f0e6 : 0x2e3446);
    mainMat.roughness = handle.color === 'w' ? 0.34 : 0.26;
    mainMat.metalness = handle.color === 'w' ? 0.15 : 0.45;
    mainMat.emissive.setHex(handle.color === 'w' ? 0x000000 : 0x0b0e16);
    trimMat.color.setHex(0xdcb44c);
    glowMat.emissiveIntensity = 1.65;
  }

  // Always keep warrior attachments visible on active pieces
  handle.warriorGroup.visible = handle.isWarrior;
}

export function setPieceWarriorForm(handle: Piece3DHandle, warrior: boolean, _skin: PieceSkin): void {
  handle.isWarrior = warrior;
  handle.warriorGroup.visible = warrior;
  handle.bodyGroup.scale.setScalar(warrior ? 1.12 : 1.0);
  refreshPieceAura(handle);
}

export function refreshPieceAura(handle: Piece3DHandle, tension = 0): void {
  const auraMat = handle.auraRing.material as THREE.MeshBasicMaterial;
  const sigColor = getSignatureColor(handle.type, handle.color, handle.square);
  handle.shaderUniforms.uEdgeColor.value.copy(sigColor);

  // Pawn Evolution by Rank!
  if (handle.type === 'p' && handle.rankRings.length > 0) {
    const rankNum = Number(handle.square[1]);
    const progress = handle.color === 'w' ? rankNum - 2 : 7 - rankNum;
    handle.rankRings.forEach((ring, idx) => {
      ring.visible = handle.isWarrior || progress > idx * 2;
    });
  }

  let op = tension >= 100 ? 0.55 : tension >= 50 ? 0.25 : 0.0;
  if (handle.isDesperate) {
    auraMat.color.setHex(0xff1e38);
    op = Math.max(op, 0.55);
  } else {
    auraMat.color.copy(sigColor);
  }
  if (handle.isHovered) op = Math.max(op, 0.45);
  if (handle.isSelected) op = Math.max(op, 0.88);
  if (handle.isWarrior) op = Math.max(op, 0.72);
  auraMat.opacity = op;
}
