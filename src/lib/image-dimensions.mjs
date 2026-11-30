// Real pixel size of every image under public/.
//
// The sizes are read from the actual files at build time and stored in
// src/data/image-dimensions.js (see scripts/generate-image-dimensions.mjs).
// It is a .js module rather than .json so plain Node scripts, Astro/Vite and
// the Worker bundle can all import it without import attributes.
//
// This module deliberately imports no Node built-in. Page modules are bundled
// into the deploy target, and a Node built-in (node:fs) in that graph breaks
// the Cloudflare Worker build with:
//   "Cannot bundle Node.js built-in node:fs imported from src/lib/image-dimensions.mjs"

import DIMENSIONS from '../data/image-dimensions.js';

const cache = new Map(Object.entries(DIMENSIONS));

/**
 * @param {string} url public-relative url, e.g. "/images/reviews/blenders/lead.jpg"
 * @returns {{width:number,height:number}|null}
 */
export function getImageSize(url) {
  if (!url || typeof url !== 'string') return null;
  if (!url.startsWith('/')) return null;
  return cache.get(url.split('?')[0]) ?? null;
}
