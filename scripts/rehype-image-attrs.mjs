// Rehype plugin: give every markdown-rendered <img> real dimensions plus
// loading hints.
//
// - lead.jpg (the first image of every review) is the LCP element: it loads
//   eagerly with fetchpriority="high" and is preloaded from <head>.
// - every later image is lazy + async, so the first viewport is not competing
//   with the whole gallery.
// - width/height come from the actual file on disk, so the browser can reserve
//   the right box before the bytes arrive (no layout shift) and the intrinsic
//   ratio stays correct. Missing files simply get no dimensions.

import { getImageSize } from '../src/lib/image-dimensions.mjs';

function walk(node, fn) {
  if (!node || !Array.isArray(node.children)) return;
  for (const child of node.children) {
    if (child && child.type === 'element') {
      fn(child);
      walk(child, fn);
    }
  }
}

export function rehypeImageAttrs() {
  return (tree) => {
    walk(tree, (node) => {
      if (node.tagName !== 'img') return;
      const props = (node.properties ||= {});
      const src = typeof props.src === 'string' ? props.src : '';
      if (!src) return;

      const isLead = /\/lead\.(jpg|jpeg|png|webp)$/i.test(src);

      props.loading = isLead ? 'eager' : 'lazy';
      props.decoding = 'async';
      if (isLead) props.fetchpriority = 'high';

      const size = getImageSize(src);
      if (size) {
        props.width = size.width;
        props.height = size.height;
      }
    });
  };
}

export default rehypeImageAttrs;
