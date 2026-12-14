import * as THREE from 'three';
import type { ColorSide, FileChar, PieceType, SpriteTier } from '../types/chess';

export type SpriteForm = 'classic' | 'warrior';

const TEX_SIZE = 768;
const texCache = new Map<string, THREE.CanvasTexture>();
let vengeanceMangaCache: string | null = null;
const ascensionMangaCache = new Map<string, string>();
let moonAlchemyTexCache: THREE.CanvasTexture | null = null;

function drawCanvasPiece(
  type: PieceType,
  color: ColorSide,
  form: SpriteForm,
  tier: SpriteTier,
  originFile: FileChar,
  hasScarf: boolean,
): HTMLCanvasElement {
  const cvs = document.createElement('canvas');
  cvs.width = TEX_SIZE;
  cvs.height = TEX_SIZE;
  const ctx = cvs.getContext('2d')!;
  ctx.clearRect(0, 0, TEX_SIZE, TEX_SIZE);
  ctx.scale(3, 3); // 256x256 logical space -> razor-sharp 768x768 Retina HD sprite

  if (form === 'classic') {
    drawClassicSculptedPiece(ctx, type, color);
  } else {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
    ctx.beginPath();
    ctx.ellipse(128, 238, 70, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    drawOminousFacelessWarrior(ctx, type, color, tier, originFile, hasScarf);
  }

  return cvs;
}

function poly(
  ctx: CanvasRenderingContext2D,
  pts: Array<[number, number]>,
  fill: string | CanvasGradient,
  stroke: string,
  lw = 4.2,
): void {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = lw;
  ctx.strokeStyle = stroke;
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function slashLine(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  col: string,
  w: number,
): void {
  ctx.strokeStyle = col;
  ctx.lineWidth = w;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

// ============================================================================
// 1. FLAT BASIC CLASSIC CHESS PIECES (ZERO GRADIENTS, ZERO SHADING, ZERO GLOW)
// ============================================================================
function drawClassicSculptedPiece(ctx: CanvasRenderingContext2D, type: PieceType, color: ColorSide): void {
  const isW = color === 'w';
  const fill = isW ? '#ffffff' : '#3d5a8a';
  const rim = isW ? '#000000' : '#d8e9ff';
  const stepFill = isW ? '#000000' : '#273b5c';
  const detailCol = isW ? '#000000' : '#d8e9ff';
  const lw = isW ? 5.5 : 5.4;

  const sf = (pathFn: () => void, f = fill, s = rim, w = lw) => {
    ctx.beginPath();
    pathFn();
    ctx.fillStyle = f;
    ctx.fill();
    ctx.lineWidth = w;
    ctx.strokeStyle = s;
    ctx.lineJoin = 'round';
    ctx.stroke();
  };

  // Clean flat tiered pedestal matching classic 2D vector chess silhouette
  sf(() => ctx.rect(58, 214, 140, 20), stepFill, rim, lw);
  sf(() => ctx.rect(72, 199, 112, 15), fill, rim, lw);
  sf(() => ctx.rect(82, 187, 92, 12), stepFill, rim, lw);

  switch (type) {
    case 'p': {
      sf(() => {
        ctx.moveTo(94, 187);
        ctx.quadraticCurveTo(106, 152, 112, 126);
        ctx.lineTo(144, 126);
        ctx.quadraticCurveTo(150, 152, 162, 187);
        ctx.closePath();
      });
      sf(() => ctx.ellipse(128, 124, 28, 7, 0, 0, Math.PI * 2));
      sf(() => ctx.arc(128, 92, 29, 0, Math.PI * 2));
      break;
    }
    case 'n': {
      sf(() => {
        ctx.moveTo(86, 187);
        ctx.lineTo(98, 134);
        ctx.lineTo(158, 134);
        ctx.lineTo(170, 187);
        ctx.closePath();
      });
      sf(() => {
        ctx.moveTo(94, 144);
        ctx.lineTo(84, 94);
        ctx.lineTo(106, 48);
        ctx.lineTo(124, 38);
        ctx.lineTo(132, 54);
        ctx.lineTo(168, 66);
        ctx.lineTo(186, 98);
        ctx.lineTo(172, 118);
        ctx.lineTo(142, 110);
        ctx.lineTo(156, 144);
        ctx.closePath();
      });
      break;
    }
    case 'b': {
      sf(() => {
        ctx.moveTo(92, 187);
        ctx.lineTo(108, 128);
        ctx.lineTo(148, 128);
        ctx.lineTo(164, 187);
        ctx.closePath();
      });
      sf(() => ctx.ellipse(128, 128, 28, 7, 0, 0, Math.PI * 2));
      sf(() => ctx.ellipse(128, 90, 30, 40, 0, 0, Math.PI * 2));
      sf(() => ctx.arc(128, 42, 10, 0, Math.PI * 2), detailCol, rim, lw);
      ctx.strokeStyle = detailCol;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(120, 74);
      ctx.lineTo(148, 98);
      ctx.stroke();
      break;
    }
    case 'r': {
      sf(() => ctx.rect(88, 102, 80, 85));
      ctx.fillStyle = detailCol;
      ctx.fillRect(122, 122, 12, 44);
      sf(() => {
        ctx.moveTo(76, 102);
        ctx.lineTo(76, 60);
        ctx.lineTo(98, 60);
        ctx.lineTo(98, 76);
        ctx.lineTo(116, 76);
        ctx.lineTo(116, 60);
        ctx.lineTo(140, 60);
        ctx.lineTo(140, 76);
        ctx.lineTo(158, 76);
        ctx.lineTo(158, 60);
        ctx.lineTo(180, 60);
        ctx.lineTo(180, 102);
        ctx.closePath();
      });
      break;
    }
    case 'q': {
      sf(() => {
        ctx.moveTo(84, 187);
        ctx.lineTo(104, 114);
        ctx.lineTo(152, 114);
        ctx.lineTo(172, 187);
        ctx.closePath();
      });
      sf(() => ctx.ellipse(128, 114, 30, 7, 0, 0, Math.PI * 2), detailCol, rim, lw);
      sf(() => {
        ctx.moveTo(86, 112);
        ctx.lineTo(66, 56);
        ctx.lineTo(104, 90);
        ctx.lineTo(128, 40);
        ctx.lineTo(152, 90);
        ctx.lineTo(190, 56);
        ctx.lineTo(170, 112);
        ctx.closePath();
      });
      for (const [px, py] of [
        [66, 52],
        [128, 36],
        [190, 52],
      ]) {
        sf(() => ctx.arc(px, py, 6, 0, Math.PI * 2), detailCol, rim, lw);
      }
      break;
    }
    case 'k': {
      sf(() => {
        ctx.moveTo(82, 187);
        ctx.lineTo(102, 114);
        ctx.lineTo(154, 114);
        ctx.lineTo(174, 187);
        ctx.closePath();
      });
      sf(() => ctx.ellipse(128, 106, 38, 22, 0, 0, Math.PI * 2));
      ctx.fillStyle = detailCol;
      ctx.fillRect(121, 28, 14, 52);
      ctx.fillRect(101, 44, 54, 14);
      break;
    }
  }
}

// ============================================================================
// 2. OMINOUS FACELESS BATTLE WARRIORS (STRICTLY ZERO EYES OR FACIAL FEATURES)
// ============================================================================
function drawOminousFacelessWarrior(
  ctx: CanvasRenderingContext2D,
  type: PieceType,
  color: ColorSide,
  tier: SpriteTier,
  originFile: FileChar,
  hasScarf: boolean,
): void {
  const isW = color === 'w';
  const coat = isW ? '#dcd7cb' : '#3b5482';
  const coatShade = isW ? '#a8a296' : '#263859';
  const armor = isW ? '#ece8de' : '#4f6ea3';
  const shadowMask = '#0d111a'; // Pitch-dark faceless cowl/helm shadow
  const ink = isW ? '#141210' : '#b8d2f4';
  const trim = isW ? '#38465a' : '#c8e0ff';
  const steel = isW ? '#cfd6e2' : '#c4daf7';
  const crimson = '#b81d34';

  const bodyGrad = ctx.createLinearGradient(50, 30, 200, 230);
  bodyGrad.addColorStop(0, armor);
  bodyGrad.addColorStop(1, coatShade);

  switch (type) {
    case 'p': {
      // Sweeping jagged cloak + deep shadowed hood (100% faceless) + angled long-iron katana
      if (tier === 'ascended') {
        poly(ctx, [[44, 226], [88, 78], [168, 78], [212, 226], [160, 208], [128, 224], [96, 208]], bodyGrad, '#d6b356', 3.8);
        poly(ctx, [[102, 86], [128, 24], [154, 86], [144, 96], [112, 96]], shadowMask, '#d6b356', 3.4);
        // Floating thin crown halo (sharp line, no blur)
        ctx.strokeStyle = '#d6b356';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(128, 28, 28, 7, 0, 0, Math.PI * 2);
        ctx.stroke();
        // Dual blades
        slashLine(ctx, 160, 146, 234, 40, ink, 9);
        slashLine(ctx, 162, 144, 232, 42, '#e8edf5', 4);
        slashLine(ctx, 96, 146, 22, 44, ink, 9);
        slashLine(ctx, 94, 144, 24, 46, '#e8edf5', 4);
        return;
      }

      // Billowing tattered cape
      if (tier === 'awakened') {
        poly(ctx, [[28, 212], [84, 96], [172, 96], [224, 206], [184, 220], [152, 182], [128, 218], [102, 182], [68, 220]], coatShade, ink, 3.6);
      } else {
        poly(ctx, [[48, 216], [88, 98], [168, 98], [204, 216], [166, 202], [128, 220], [92, 202]], coatShade, ink, 3.6);
      }

      // Grounded wide-stance boots
      poly(ctx, [[86, 232], [106, 164], [126, 168], [106, 232]], coatShade, ink, 3.8);
      poly(ctx, [[146, 232], [134, 164], [156, 162], [176, 232]], coatShade, ink, 3.8);

      // Draped mantle torso + waist wraps
      poly(ctx, [[94, 172], [90, 96], [166, 96], [162, 172]], coat, ink, 3.8);
      ctx.fillStyle = trim;
      ctx.fillRect(94, 148, 68, 10);

      // File-unique gear (zero facial features)
      if (originFile === 'd') {
        poly(ctx, [[54, 112], [88, 112], [88, 166], [71, 186], [54, 166]], coatShade, trim, 3.5);
      } else if (originFile === 'c') {
        slashLine(ctx, 84, 148, 34, 178, ink, 7.5);
        slashLine(ctx, 82, 148, 36, 176, steel, 3.2);
      }

      // Crimson comrade scarf tied around left forearm when avenging
      if (hasScarf) {
        ctx.fillStyle = crimson;
        ctx.fillRect(74, 134, 22, 13);
        slashLine(ctx, 76, 140, 32, 168, crimson, 7);
        slashLine(ctx, 78, 144, 44, 188, '#7a0f20', 4.5);
      }

      // Deep shadowed faceless hood/cowl — ZERO eyes, ZERO face
      poly(ctx, [[100, 98], [106, 48], [128, 32], [150, 48], [156, 98]], coat, ink, 3.8);
      poly(ctx, [[110, 94], [114, 56], [128, 46], [142, 56], [146, 94]], shadowMask, ink, 2.5);
      // High collar scarf across lower cowl
      poly(ctx, [[96, 102], [108, 86], [148, 86], [160, 102], [128, 112]], hasScarf ? crimson : coatShade, ink, 3.2);

      // Notched short-iron katana held cleanly at ready
      slashLine(ctx, 162, 146, 228, 54, ink, 10.5);
      slashLine(ctx, 164, 144, 226, 56, steel, 4.5);
      break;
    }

    case 'n': {
      // Shadow Shinobi: tall trench coat tails, smooth featureless curved helm, twin curved daggers
      poly(ctx, [[46, 230], [92, 128], [164, 128], [210, 230], [172, 228], [146, 180], [128, 212], [110, 180], [84, 228]], coatShade, ink, 3.8);
      poly(ctx, [[90, 152], [102, 88], [154, 88], [166, 152]], bodyGrad, ink, 3.8);
      // Wind-whipped high collar scarf (no face, no eyes)
      poly(ctx, [[102, 94], [128, 32], [154, 94]], shadowMask, trim, 3.6);
      poly(ctx, [[96, 100], [112, 78], [144, 78], [160, 100]], coatShade, ink, 3.2);
      slashLine(ctx, 106, 94, 34, 124, ink, 10);
      slashLine(ctx, 108, 94, 38, 122, trim, 4.5);
      // Twin reverse-grip curved daggers
      slashLine(ctx, 162, 130, 232, 90, ink, 9.5);
      slashLine(ctx, 164, 130, 230, 92, steel, 4);
      slashLine(ctx, 94, 138, 28, 182, ink, 9.5);
      slashLine(ctx, 92, 138, 30, 180, steel, 4);
      break;
    }

    case 'b': {
      // Ominous Faceless Cantor: towering Gothic vestments, tall pointed hood casting full black shadow (NO face/eyes/blindfold)
      poly(ctx, [[78, 230], [104, 82], [152, 82], [178, 230]], bodyGrad, ink, 4);
      poly(ctx, [[114, 94], [128, 104], [142, 94], [138, 228], [118, 228]], trim, ink, 2.5);
      // Tall Gothic hooded mitre — pitch black interior, completely faceless
      poly(ctx, [[98, 92], [128, 18], [158, 92]], coat, trim, 3.8);
      poly(ctx, [[110, 88], [128, 38], [146, 88]], shadowMask, ink, 2.5);
      // Tall ornate lance-staff (matte dark/gold, no glowing orbs)
      slashLine(ctx, 52, 214, 214, 36, ink, 10);
      slashLine(ctx, 56, 210, 210, 40, trim, 4.5);
      poly(ctx, [[210, 22], [224, 40], [210, 58], [196, 40]], steel, ink, 3);
      break;
    }

    case 'r': {
      // Iron Colossus: monolithic armored plates, completely dark featureless helm, slab tower shield
      poly(ctx, [[70, 232], [70, 164], [114, 164], [114, 232]], coatShade, ink, 4);
      poly(ctx, [[142, 232], [142, 164], [186, 164], [186, 232]], coatShade, ink, 4);
      poly(ctx, [[54, 174], [54, 82], [202, 82], [202, 174]], bodyGrad, ink, 4.2);
      // Etched breastplate seam (no glowing vents)
      ctx.strokeStyle = trim;
      ctx.lineWidth = 4;
      ctx.strokeRect(98, 98, 60, 62);
      // Massive pauldrons
      poly(ctx, [[30, 134], [30, 62], [88, 62], [88, 134]], armor, ink, 4);
      poly(ctx, [[168, 134], [168, 62], [226, 62], [226, 134]], armor, ink, 4);
      // Featureless dark fortress helm (no eyes/visor slit)
      poly(ctx, [[98, 90], [98, 36], [158, 36], [158, 90]], armor, ink, 4);
      poly(ctx, [[106, 82], [106, 48], [150, 48], [150, 82]], shadowMask, ink, 2.5);
      // Colossal slab-iron tower shield planted on left
      poly(ctx, [[18, 196], [18, 86], [74, 86], [74, 206], [46, 220]], coatShade, trim, 4);
      break;
    }

    case 'q': {
      // Calamity Monarch: tall eerie sovereign gown, faceless shadowed veil beneath jagged crown, floating executioner greatsword
      poly(ctx, [[40, 232], [90, 84], [166, 84], [216, 232], [164, 218], [128, 232], [92, 218]], bodyGrad, trim, 4);
      // High sinister standing collar
      poly(ctx, [[88, 98], [76, 54], [104, 72], [152, 72], [180, 54], [168, 98]], coatShade, ink, 3.6);
      // Completely shadowed faceless head/veil (ZERO eyes, ZERO face)
      poly(ctx, [[108, 88], [112, 48], [144, 48], [148, 88]], shadowMask, ink, 3);
      // Jagged dark-gold sovereign crown
      poly(ctx, [[96, 48], [86, 18], [114, 38], [128, 10], [142, 38], [170, 18], [160, 48]], '#caa242', ink, 3.2);
      // Executioner greatsword suspended diagonally
      slashLine(ctx, 160, 154, 238, 30, ink, 13);
      slashLine(ctx, 162, 152, 236, 32, steel, 6);
      slashLine(ctx, 148, 134, 182, 158, trim, 5.5);
      break;
    }

    case 'k': {
      // Burdened Sovereign: broad war-mantle, shadowed featureless crown-beneath-hood, heavy planted broadsword
      poly(ctx, [[48, 232], [80, 84], [176, 84], [208, 232]], coatShade, ink, 4.2);
      poly(ctx, [[82, 84], [174, 84], [168, 104], [88, 104]], isW ? '#c8c2b6' : '#2e313f', ink, 3.2);
      poly(ctx, [[92, 224], [98, 104], [158, 104], [164, 224]], bodyGrad, trim, 3.5);
      // Completely dark faceless sovereign head (ZERO eyes, ZERO face)
      poly(ctx, [[106, 88], [108, 44], [148, 44], [150, 88]], shadowMask, ink, 3.2);
      // Heavy ancestral crown
      poly(ctx, [[100, 46], [96, 22], [116, 36], [128, 14], [140, 36], [160, 22], [156, 46]], '#cfa848', ink, 3.2);
      // Heavy ancestral broadsword planted upright
      slashLine(ctx, 198, 52, 198, 230, ink, 12.5);
      slashLine(ctx, 198, 56, 198, 226, steel, 6);
      ctx.fillStyle = '#cfa848';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.5;
      ctx.fillRect(172, 90, 52, 10);
      ctx.strokeRect(172, 90, 52, 10);
      break;
    }
  }
}

// ============================================================================
// 3. BESPOKE BLACK-AND-WHITE MANGA FLASHBACK ART (800x440)
//    Kneeling faceless Pawn cradling dying comrade Pawn in rain, crying
// ============================================================================
export function getVengeanceFlashbackMangaUrl(): string {
  if (vengeanceMangaCache) return vengeanceMangaCache;

  const w = 800;
  const h = 440;
  const cvs = document.createElement('canvas');
  cvs.width = w;
  cvs.height = h;
  const ctx = cvs.getContext('2d')!;

  // Stark manga black background
  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, 0, w, h);

  // Diagonal stark white spotlight beam cutting through darkness
  const beam = ctx.createLinearGradient(160, 0, 520, h);
  beam.addColorStop(0, 'rgba(255,255,255,0.22)');
  beam.addColorStop(0.55, 'rgba(255,255,255,0.08)');
  beam.addColorStop(1, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(110, 0);
  ctx.lineTo(390, 0);
  ctx.lineTo(640, h);
  ctx.lineTo(180, h);
  ctx.closePath();
  ctx.fill();

  // Cracked perspective chessboard ground tiles in ink white/gray
  ctx.strokeStyle = '#55555a';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 6; i++) {
    const y = 310 + i * 22;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  for (let i = -3; i <= 10; i++) {
    ctx.beginPath();
    ctx.moveTo(w * 0.5 + i * 75, 310);
    ctx.lineTo(w * 0.5 + i * 165, h);
    ctx.stroke();
  }

  // Manga ink speed/rain streaks
  ctx.strokeStyle = 'rgba(240,240,242,0.34)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 85; i++) {
    const rx = (i * 47) % w;
    const ry = ((i * 89) % (h - 60));
    const len = 32 + (i % 4) * 18;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx - len * 0.35, ry + len);
    ctx.stroke();
  }

  // --- KNEELING SURVIVING PAWN (Left, cradling fallen friend) ---
  // Flowing tattered cloak in B&W manga ink
  poly(ctx, [[155, 375], [220, 215], [320, 200], [360, 365], [250, 385]], '#18181c', '#ededf0', 3.5);
  // Bowed hooded head (completely faceless beneath hood, sharp white rim)
  poly(ctx, [[235, 222], [252, 146], [308, 140], [336, 178], [324, 224]], '#101014', '#f4f4f6', 3.5);
  poly(ctx, [[274, 216], [284, 168], [322, 166], [318, 218]], '#050507', '#ffffff', 2);

  // Stark white tears falling from beneath the shadowed hood onto the comrade
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.6;
  for (const [tx, ty, len] of [[296, 198, 24], [304, 204, 30], [290, 210, 18]]) {
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(tx + 5, ty + len);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(306, 240, 3, 0, Math.PI * 2);
  ctx.arc(316, 254, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Surviving Pawn's wrapped arms cradling the fallen soldier
  poly(ctx, [[275, 248], [358, 276], [350, 302], [262, 274]], '#e4e4e8', '#0a0a0c', 3);
  poly(ctx, [[230, 286], [330, 326], [320, 352], [218, 314]], '#d8d8dc', '#0a0a0c', 3);

  // --- FALLEN COMRADE PAWN (Cradled across lap, fading into ink ash) ---
  // Slumped torso & shredded cloak
  poly(ctx, [[328, 338], [372, 266], [492, 278], [568, 354], [430, 376]], '#dcdce0', '#0b0b0e', 3.5);
  // Tilted faceless hood resting against survivor's chest
  poly(ctx, [[340, 268], [362, 216], [412, 216], [422, 268]], '#26262c', '#f2f2f4', 3.2);
  poly(ctx, [[354, 262], [368, 228], [402, 228], [402, 262]], '#070709', '#ffffff', 2);

  // Fallen soldier's bandaged hand reaching weakly upward toward survivor's shoulder
  poly(ctx, [[392, 290], [346, 232], [334, 240], [376, 304]], '#f0f0f2', '#09090c', 2.8);

  // Loose tattered scarf trailing from fallen comrade's neck
  slashLine(ctx, 405, 272, 488, 318, '#ffffff', 9);
  slashLine(ctx, 405, 272, 488, 318, '#222228', 4);

  // Broken notched short-sword lying on the cracked floor tile
  slashLine(ctx, 515, 372, 625, 352, '#f0f0f2', 7);
  slashLine(ctx, 540, 354, 546, 384, '#f0f0f2', 5);

  // White-and-black ink ash motes rising from fallen comrade's fading lower cloak
  for (let i = 0; i < 36; i++) {
    const ax = 470 + (i * 19) % 145;
    const ay = 345 - ((i * 23) % 130);
    const sz = 2 + (i % 4) * 1.4;
    ctx.fillStyle = i % 2 === 0 ? '#ffffff' : '#8a8a92';
    ctx.fillRect(ax, ay, sz, sz);
  }

  // Manga panel inner ink border
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  vengeanceMangaCache = cvs.toDataURL();
  return vengeanceMangaCache;
}

export function getAscensionMemoryMangaUrl(frameIndex: number, pieceType: PieceType): string {
  const key = `${frameIndex}_${pieceType}`;
  const cached = ascensionMangaCache.get(key);
  if (cached) return cached;

  const w = 800;
  const h = 440;
  const cvs = document.createElement('canvas');
  cvs.width = w;
  cvs.height = h;
  const ctx = cvs.getContext('2d')!;

  // Warm stark sepia-ink manga frame
  ctx.fillStyle = '#14110d';
  ctx.fillRect(0, 0, w, h);

  const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 30, w * 0.5, h * 0.45, 360);
  grad.addColorStop(0, 'rgba(235, 212, 168, 0.25)');
  grad.addColorStop(1, 'rgba(12, 10, 8, 0.95)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle horizontal manga halftone lines
  ctx.strokeStyle = 'rgba(240, 224, 190, 0.08)';
  ctx.lineWidth = 1;
  for (let y = 12; y < h; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Draw the faceless warrior silhouette(s) in sepia-ink
  ctx.save();
  if (frameIndex === 4) {
    // Frame 5: Semi-circle of all fallen allies standing in light behind the Pawn
    const types: PieceType[] = ['p', 'n', 'b', 'r'];
    types.forEach((pt, idx) => {
      ctx.save();
      ctx.globalAlpha = 0.62;
      ctx.translate(115 + idx * 130, 60);
      ctx.scale(1.15, 1.15);
      drawOminousFacelessWarrior(ctx, pt, 'w', 'base', 'e', false);
      ctx.restore();
    });
  } else {
    ctx.translate(220, 20);
    ctx.scale(1.4, 1.4);
    drawOminousFacelessWarrior(ctx, pieceType, 'w', 'awakened', 'e', false);
  }
  ctx.restore();

  ctx.strokeStyle = '#e5cf9c';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  const url = cvs.toDataURL();
  ascensionMangaCache.set(key, url);
  return url;
}

export function getSprite25DTexture(
  type: PieceType,
  color: ColorSide,
  form: SpriteForm = 'classic',
  tier: SpriteTier = 'base',
  originFile: FileChar = 'e',
  hasScarf = false,
): THREE.CanvasTexture {
  const fileKey = form === 'warrior' && type === 'p' ? originFile : 'x';
  const scarfKey = form === 'warrior' && type === 'p' && hasScarf ? '1' : '0';
  const tierKey = form === 'warrior' ? tier : 'base';
  const key = `${type}_${color}_${form}_${tierKey}_${fileKey}_${scarfKey}`;
  const cached = texCache.get(key);
  if (cached) return cached;

  const cvs = drawCanvasPiece(type, color, form, tier, originFile, hasScarf);
  const tex = new THREE.CanvasTexture(cvs);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  texCache.set(key, tex);
  return tex;
}

export function getMoonAlchemyCircleTexture(): THREE.CanvasTexture {
  if (moonAlchemyTexCache) return moonAlchemyTexCache;

  const size = 1024;
  const cvs = document.createElement('canvas');
  cvs.width = size;
  cvs.height = size;
  const ctx = cvs.getContext('2d')!;
  const c = size / 2;

  ctx.clearRect(0, 0, size, size);
  ctx.save();
  ctx.translate(c, c);

  // Soft golden-lunar halo behind sigils
  const halo = ctx.createRadialGradient(0, 0, 90, 0, 0, 480);
  halo.addColorStop(0, 'rgba(255, 238, 160, 0.35)');
  halo.addColorStop(0.55, 'rgba(158, 232, 255, 0.14)');
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, 480, 0, Math.PI * 2);
  ctx.fill();

  const ring = (r: number, lw: number, col: string) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();
  };

  // Double outer golden-lunar arcane rings
  ring(470, 8, '#ffe488');
  ring(450, 3, '#fff8dc');
  ring(402, 5, '#ffe488');
  ring(384, 2.5, '#9ee8ff');
  ring(220, 4, '#ffe488');
  ring(132, 3.5, '#fff8dc');

  // 36 radial alchemy ticks & rune hatches between outer rings
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const rIn = i % 3 === 0 ? 404 : 420;
    ctx.strokeStyle = i % 3 === 0 ? '#fff8dc' : '#ffe488';
    ctx.lineWidth = i % 3 === 0 ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * rIn, Math.sin(a) * rIn);
    ctx.lineTo(Math.cos(a) * 448, Math.sin(a) * 448);
    ctx.stroke();

    if (i % 3 === 1) {
      // Tiny arcane glyph crossbars
      ctx.save();
      ctx.rotate(a);
      ctx.strokeStyle = '#9ee8ff';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(426, -12);
      ctx.lineTo(426, 12);
      ctx.moveTo(416, 0);
      ctx.lineTo(436, 0);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Inscribed Sacred Hexagram (2 overlapping equilateral triangles)
  const drawPoly = (sides: number, r: number, offsetRad: number, lw: number, col: string) => {
    ctx.strokeStyle = col;
    ctx.lineWidth = lw;
    ctx.beginPath();
    for (let i = 0; i <= sides; i++) {
      const a = offsetRad + (i / sides) * Math.PI * 2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  };

  drawPoly(3, 382, -Math.PI / 2, 5.5, '#ffe488');
  drawPoly(3, 382, Math.PI / 2, 5.5, '#fff8dc');
  drawPoly(8, 304, Math.PI / 8, 3.2, '#9ee8ff');
  drawPoly(4, 304, 0, 2.8, 'rgba(255, 228, 136, 0.72)');

  // Draw glowing crescent moons at 4 cardinal nodes & center
  const drawCrescent = (cx: number, cy: number, rOuter: number, rot: number, col: string) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(0, 0, rOuter, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(rOuter * 0.42, -rOuter * 0.14, rOuter * 0.82, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // 4 cardinal crescent sigils around outer ring
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const nx = Math.cos(a) * 326;
    const ny = Math.sin(a) * 326;
    ringAt(ctx, nx, ny, 42, 3, '#9ee8ff');
    drawCrescent(nx, ny, 28, a + Math.PI * 0.25, '#ffe488');
  }

  // Radiant central eclipse / crescent emblem
  drawCrescent(0, 0, 88, -0.35, '#fff8dc');
  ring(48, 2.5, 'rgba(158, 232, 255, 0.85)');

  ctx.restore();

  const tex = new THREE.CanvasTexture(cvs);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  moonAlchemyTexCache = tex;
  return tex;
}

function ringAt(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, lw: number, col: string): void {
  ctx.strokeStyle = col;
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function prewarmAllSpriteTextures(): void {
  const types: PieceType[] = ['p', 'n', 'b', 'r', 'q', 'k'];
  const colors: ColorSide[] = ['w', 'b'];
  for (const t of types) {
    for (const c of colors) {
      getSprite25DTexture(t, c, 'classic', 'base', 'e', false);
      getSprite25DTexture(t, c, 'warrior', 'base', 'e', false);
    }
  }
}
