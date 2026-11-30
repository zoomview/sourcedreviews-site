// Pure-Node image dimension reader (JPEG + PNG + WebP) and a cached map of
// every file under public/. Used to inject width/height on rendered <img>
// elements (reserves layout space -> no CLS) and to fill Article.image in the
// JSON-LD. No third-party dependency so `npm run build` stays self-contained.

import fs from 'node:fs';
import path from 'node:path';

const cache = new Map(); // public-relative url -> { width, height }
let scanned = false;

function jpegSize(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xff) {
      i += 1;
      continue;
    }
    const marker = buf[i + 1];
    // standalone markers carry no payload
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      i += 2;
      continue;
    }
    if (marker === 0xd9) break;
    const len = buf.readUInt16BE(i + 2);
    const isSOF =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);
    if (isSOF) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  return null;
}

function pngSize(buf) {
  if (buf.length < 24) return null;
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  for (let i = 0; i < 8; i += 1) if (buf[i] !== sig[i]) return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function webpSize(buf) {
  if (buf.length < 30) return null;
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
  const fmt = buf.toString('ascii', 12, 16);
  if (fmt === 'VP8 ') {
    return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  }
  if (fmt === 'VP8L') {
    const bits = buf.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  if (fmt === 'VP8X') {
    const w = buf.readUIntLE(24, 3) + 1;
    const h = buf.readUIntLE(27, 3) + 1;
    return { width: w, height: h };
  }
  return null;
}

export function readImageSize(filePath) {
  let buf;
  try {
    buf = fs.readFileSync(filePath);
  } catch {
    return null;
  }
  return jpegSize(buf) || pngSize(buf) || webpSize(buf);
}

function walk(dir, out = []) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function ensureScanned() {
  if (scanned) return;
  scanned = true;
  const publicDir = path.join(process.cwd(), 'public');
  for (const file of walk(publicDir)) {
    const rel = '/' + path.relative(publicDir, file).split(path.sep).join('/');
    const size = readImageSize(file);
    if (size) cache.set(rel, size);
  }
}

/**
 * @param {string} url public-relative url, e.g. "/images/reviews/blenders/lead.jpg"
 * @returns {{width:number,height:number}|null}
 */
export function getImageSize(url) {
  if (!url || typeof url !== 'string') return null;
  if (!url.startsWith('/')) return null;
  ensureScanned();
  return cache.get(url.split('?')[0]) ?? null;
}
