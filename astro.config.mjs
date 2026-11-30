import { defineConfig } from 'astro/config';
import { rehypeImageAttrs } from './scripts/rehype-image-attrs.mjs';

export default defineConfig({
  site: 'https://sourcedreviews.com',
  output: 'static',
  markdown: {
    // Adds real width/height to every rendered <img> and splits loading
    // behaviour: the lead image is eager + high priority, the rest are lazy.
    rehypePlugins: [rehypeImageAttrs],
  },
});
