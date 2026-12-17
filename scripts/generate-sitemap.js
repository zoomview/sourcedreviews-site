// Generates public/sitemap.xml by scanning src/content/reviews/*.md for frontmatter.
// Runs automatically before `astro build` and `astro dev` (see package.json prebuild/predev).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getLastEditDate } from '../src/lib/article-dates.mjs';
import PAGE_UPDATES from '../src/data/page-updates.js';


const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITE = 'https://sourcedreviews.com';
const TODAY = new Date().toISOString().split('T')[0];

// Static pages — priority reflects editorial weight.
const staticPages = [
  { loc: '/', priority: '1.0', changefreq: 'weekly' },
  // The full review index. It is the only page that lists every review, so it
  // has to be in the sitemap or Google has no sitemap-level path to most of
  // the archive.
  { loc: '/reviews/', priority: '0.9', changefreq: 'weekly' },
  { loc: '/about/', priority: '0.6', changefreq: 'monthly' },
  { loc: '/our-method/', priority: '0.7', changefreq: 'monthly' },
  { loc: '/editorial-policy/', priority: '0.4', changefreq: 'monthly' },
  { loc: '/authors/', priority: '0.4', changefreq: 'monthly' },
  { loc: '/affiliate-disclosure/', priority: '0.4', changefreq: 'monthly' },
  { loc: '/privacy-policy/', priority: '0.3', changefreq: 'yearly' },
  { loc: '/contact/', priority: '0.5', changefreq: 'yearly' },
];

// Category hubs — they are live, indexable pages and the natural internal-link
// hubs between reviews, so they belong in the sitemap (previously missing:
// Google had no sitemap-level path to any of them).
const categoriesSource = path.join(__dirname, '..', 'src', 'data', 'categories.ts');
const categoryDefs = fs.existsSync(categoriesSource)
  ? [...fs.readFileSync(categoriesSource, 'utf8').matchAll(/name:\s*'([^']+)',\s*\n\s*slug:\s*'([^']+)'/g)]
      .map((m) => ({ name: m[1], slug: m[2] }))
  : [];

// Articles — lastmod is the real last edit (frontmatter `updated` when present,
// otherwise the newest git commit for that file), never a repeated publish date.
const articlesDir = path.join(__dirname, '..', 'src', 'content', 'reviews');
const articleFiles = fs.existsSync(articlesDir)
  ? fs.readdirSync(articlesDir).filter(f => f.endsWith('.md'))
  : [];

// Which categories actually hold reviews. A category hub with nothing in it
// renders "No reviews published in this category yet." — an empty page. Two of
// them (Gifts, Blog) were being submitted to Google that way, and one of them
// was already indexed, so Google was being pointed at a page with nothing to
// rank for. Those hubs stay linked in the site navigation, but they are not
// advertised for indexing.
const categoriesWithReviews = new Set();
for (const f of articleFiles) {
  const content = fs.readFileSync(path.join(articlesDir, f), 'utf8');
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const catMatch = fmMatch && fmMatch[1].match(/^category:\s*["']?(.+?)["']?\s*$/m);
  if (catMatch) categoriesWithReviews.add(catMatch[1].trim());
  // Cross-listed categories (alsoIn) count as holding reviews too — the Blog
  // hub is populated entirely by best-* guides that carry alsoIn: ["Blog"],
  // so reading only `category` left /categories/blog/ out of the sitemap.
  const alsoMatch = fmMatch && fmMatch[1].match(/^alsoIn:\s*(\[[^\]]*\])/m);
  if (alsoMatch) {
    try {
      for (const name of JSON.parse(alsoMatch[1].replace(/'/g, '"'))) {
        categoriesWithReviews.add(String(name).trim());
      }
    } catch {
      // ignore malformed alsoIn
    }
  }
}

const categoryPages = [
  { loc: '/categories/', priority: '0.9', changefreq: 'weekly' },
  ...categoryDefs
    .filter(cat => categoriesWithReviews.has(cat.name))
    .map(cat => ({
      loc: `/categories/${cat.slug}/`,
      priority: '0.8',
      changefreq: 'weekly',
    })),
];

const articles = articleFiles.map(f => {
  const fullPath = path.join(articlesDir, f);
  const content = fs.readFileSync(fullPath, 'utf8');
  const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const slug = f.replace(/\.md$/, '');

  let published = TODAY;
  let updated = null;
  if (fmMatch) {
    const dateMatch = fmMatch[1].match(/^date:\s*(\S+)/m);
    if (dateMatch) published = dateMatch[1];
    const updatedMatch = fmMatch[1].match(/^updated:\s*(\S+)/m);
    if (updatedMatch) updated = updatedMatch[1];
  } else {
    const mtime = fs.statSync(fullPath).mtime;
    published = mtime.toISOString().split('T')[0];
  }

  const lastEdit = getLastEditDate(slug);
  const candidates = [published, updated, lastEdit ? lastEdit.toISOString().slice(0, 10) : null].filter(Boolean);
  // .at() is avoided on purpose: the deploy toolchain may run an older Node.
  const lastmod = candidates.sort()[candidates.length - 1];

  return {
    loc: `/reviews/${slug}/`,
    lastmod,
    changefreq: 'monthly',
    priority: '0.8',
  };
});

// Static pages and category hubs carry the real date of their last edit, taken
// from src/data/page-updates.js. They used to be stamped with TODAY, which
// told Google that every page on the site changed on every deploy and set off
// a full re-crawl of all 61 URLs every time. A page with no recorded date
// gets no <lastmod> at all — an honest omission beats a wrong date.
const allUrls = [
  ...staticPages.map(p => ({ ...p, lastmod: PAGE_UPDATES[p.loc] ?? null })),
  ...categoryPages.map(p => ({ ...p, lastmod: PAGE_UPDATES[p.loc] ?? null })),
  ...articles,
];

const missingLastmod = allUrls.filter(u => !u.lastmod).map(u => u.loc);
if (missingLastmod.length) {
  console.warn(
    `[sitemap] no recorded lastmod for ${missingLastmod.length} page(s): ${missingLastmod.join(', ')} — run "npm run refresh-page-dates"`,
  );
}

// de-duplicate by loc, keeping the first entry
const seen = new Set();
const uniqueUrls = allUrls.filter(u => {
  if (seen.has(u.loc)) return false;
  seen.add(u.loc);
  return true;
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueUrls.map(u => `  <url>
    <loc>${SITE}${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod.slice(0, 10)}</lastmod>` : ''}
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;

const outPath = path.join(__dirname, '..', 'public', 'sitemap.xml');
fs.writeFileSync(outPath, xml);
console.log(
  `[sitemap] generated ${uniqueUrls.length} URLs (${articles.length} articles + ${staticPages.length} static + ${categoryPages.length} category) -> public/sitemap.xml`,
);
