import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import { rehypeImageAttrs } from './scripts/rehype-image-attrs.mjs';
import { rehypeTableWrap } from './scripts/rehype-table-wrap.mjs';

export default defineConfig({
  site: 'https://sourcedreviews.com',
  // The Cloudflare adapter refuses `output: "static"`, and the deploy target
  // is a Worker (not Pages): the previous successful builds produced
  // dist/_worker.js/index.js plus a static asset tree, which is what the
  // production host serves today (trailing-slash 307s, Astro 404 page).
  // Spelling it out here keeps the build deterministic — the deploy must
  // never depend on `wrangler deploy` auto-running `astro add cloudflare`
  // and rewriting this file mid-build.
  output: 'hybrid',
  adapter: cloudflare(),
  markdown: {
    // Adds real width/height to every rendered <img> and splits loading
    // behaviour: the lead image is eager + high priority, the rest are lazy.
    // rehypeTableWrap wraps every rendered <table> in a scroll container, so
    // the wide family comparison tables stay readable on a phone.
    rehypePlugins: [rehypeImageAttrs, rehypeTableWrap],
  },
});
