import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outPath = path.resolve(__dirname, '..', 'android-apk', 'res', 'mipmap-xxxhdpi', 'ic_launcher.png');

const W = 192;
const H = 192;
const rgba = Buffer.alloc(W * H * 4);

function setPx(x, y, r, g, b, a = 255) {
  if (x < 0 || x >= W || y < 0 || y >= H) return;
  const i = (y * W + x) * 4;
  rgba[i] = r;
  rgba[i + 1] = g;
  rgba[i + 2] = b;
  rgba[i + 3] = a;
}

// Background gradient (#0a0d16 -> #151c2e) with subtle gold border
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const cx = x - W / 2;
    const cy = y - H / 2;
    const radial = Math.max(0, 1 - Math.hypot(cx, cy) / 135);
    const border = x < 6 || x >= W - 6 || y < 6 || y >= H - 6;
    if (border) {
      setPx(x, y, 212, 175, 55, 255);
    } else {
      const r = Math.round(12 + radial * 18);
      const g = Math.round(16 + radial * 24);
      const b = Math.round(28 + radial * 42);
      setPx(x, y, r, g, b, 255);
    }
  }
}

function fillRect(x0, y0, w, h, r, g, b) {
  for (let y = Math.round(y0); y < Math.round(y0 + h); y++) {
    for (let x = Math.round(x0); x < Math.round(x0 + w); x++) {
      setPx(x, y, r, g, b, 255);
    }
  }
}

function fillCircle(cx, cy, radius, r, g, b) {
  const r2 = radius * radius;
  for (let y = Math.floor(cy - radius); y <= Math.ceil(cy + radius); y++) {
    for (let x = Math.floor(cx - radius); x <= Math.ceil(cx + radius); x++) {
      if ((x - cx) * (x - cx) + (y - cy) * (y - cy) <= r2) {
        setPx(x, y, r, g, b, 255);
      }
    }
  }
}

function fillTri(x1, y1, x2, y2, x3, y3, r, g, b) {
  const minX = Math.floor(Math.min(x1, x2, x3));
  const maxX = Math.ceil(Math.max(x1, x2, x3));
  const minY = Math.floor(Math.min(y1, y2, y3));
  const maxY = Math.ceil(Math.max(y1, y2, y3));
  const area = (x1 - x3) * (y2 - y3) - (x2 - x3) * (y1 - y3);
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const w1 = ((x - x3) * (y2 - y3) - (x2 - x3) * (y - y3)) * Math.sign(area);
      const w2 = ((x1 - x3) * (y - y3) - (x - x3) * (y1 - y3)) * Math.sign(area);
      const w3 = Math.abs(area) - w1 - w2;
      if (w1 >= 0 && w2 >= 0 && w3 >= 0) {
        setPx(x, y, r, g, b, 255);
      }
    }
  }
}

// Chess 2 Gold Crown + Pawn Emblem
// Crown base
fillRect(42, 132, 108, 16, 245, 200, 66);
fillRect(48, 118, 96, 14, 212, 175, 55);
// Crown spikes
fillTri(48, 118, 38, 66, 76, 118, 245, 200, 66);
fillTri(72, 118, 96, 48, 120, 118, 255, 224, 102);
fillTri(116, 118, 154, 66, 144, 118, 245, 200, 66);
// Crown jewels
fillCircle(38, 64, 7, 255, 232, 130);
fillCircle(96, 46, 9, 255, 232, 130);
fillCircle(154, 64, 7, 255, 232, 130);
// Crimson slash accent across crown
for (let i = -3; i <= 3; i++) {
  for (let x = 32; x <= 160; x++) {
    const y = Math.round(145 - (x - 32) * 0.72 + i);
    setPx(x, y, 220, 42, 68, 255);
  }
}

// Encode PNG
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const t = Buffer.from(type, 'ascii');
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.concat([t, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(crcBuf), 0);
  return Buffer.concat([len, t, data, crc]);
}

const scanlines = Buffer.alloc(H * (1 + W * 4));
for (let y = 0; y < H; y++) {
  const rowStart = y * (1 + W * 4);
  scanlines[rowStart] = 0;
  rgba.copy(scanlines, rowStart + 1, y * W * 4, (y + 1) * W * 4);
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 6; // RGBA
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;

const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', ihdr),
  chunk('IDAT', zlib.deflateSync(scanlines)),
  chunk('IEND', Buffer.alloc(0)),
]);

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, png);
console.log(`Generated launcher icon: ${outPath} (${png.length} bytes)`);
