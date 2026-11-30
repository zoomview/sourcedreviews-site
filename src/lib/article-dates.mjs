// True "last modified" date for each review article, taken from git history
// rather than the frontmatter `date` (which is the publish date). Google reads
// dateModified as a freshness signal; reporting the publish date forever makes
// every article look like it was never touched.
//
// Falls back to the frontmatter date when git metadata is unavailable (e.g. a
// CI checkout without .git).

import { execSync } from 'node:child_process';

let cache = null;

function gitDateMap() {
  if (cache) return cache;
  cache = {};
  try {
    const out = execSync(
      'git log --pretty=format:%x00%cI --name-only -- src/content/reviews',
      { cwd: process.cwd(), encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 },
    );
    for (const chunk of out.split('\0')) {
      const lines = chunk.split('\n').map((s) => s.trim()).filter(Boolean);
      if (!lines.length) continue;
      const iso = lines[0];
      if (!/^\d{4}-\d{2}-\d{2}T/.test(iso)) continue;
      for (const line of lines.slice(1)) {
        if (!line.endsWith('.md')) continue;
        const slug = line.split('/').pop().replace(/\.md$/, '');
        // git log lists newest first, so keep the first (newest) hit
        if (!cache[slug]) cache[slug] = iso;
      }
    }
  } catch {
    // git unavailable -> leave cache empty, callers fall back
  }
  return cache;
}

/**
 * ISO timestamp of the newest commit that touched an article, or null.
 * @param {string} slug article slug
 * @returns {string|null}
 */
export function getLastCommitDate(slug) {
  const iso = gitDateMap()[slug];
  return iso ?? null;
}

/**
 * @param {string} slug article slug
 * @param {Date} published frontmatter publish date (fallback)
 * @returns {Date}
 */
export function getDateModified(slug, published) {
  const iso = getLastCommitDate(slug);
  if (!iso) return published;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return published;
  return d.getTime() > published.getTime() ? d : published;
}
