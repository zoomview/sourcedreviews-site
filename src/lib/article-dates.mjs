// "When was this article last really edited?" — the build-time source of truth.
//
// This used to be answered with `git log` at build time. That does not work on
// Cloudflare Workers Builds: the checkout there has no full history (and may
// have no git at all), so the lookup either failed or answered "the deploy
// commit" for every article — which would make all 44 articles claim they were
// edited on the day they shipped.
//
// Instead the answer is committed to src/data/article-updates.js, refreshed by
// `npm run refresh-dates` before any content commit. The build then reads a
// plain file: hermetic, reproducible, and correct in every environment.
//
// This module imports no Node built-in (see src/lib/image-dimensions.mjs for
// why that matters to the deploy).

import UPDATES from '../data/article-updates.js';

const edits = new Map(
  Object.entries(UPDATES).map(([slug, iso]) => {
    const d = new Date(iso);
    return [slug, Number.isNaN(d.getTime()) ? null : d];
  }),
);

/**
 * Newest real edit for an article, or null when it is unknown.
 * @param {string} slug article slug
 * @returns {Date|null}
 */
export function getLastEditDate(slug) {
  return edits.get(slug) ?? null;
}

/**
 * The date an article was last modified.
 * @param {string} slug article slug
 * @param {Date} published frontmatter publish date (fallback)
 * @param {Date} [declared] frontmatter `updated` (explicit override)
 * @returns {Date}
 */
export function getDateModified(slug, published, declared) {
  let latest = published instanceof Date ? published : new Date(published);
  for (const candidate of [declared, edits.get(slug)]) {
    if (!candidate) continue;
    const d = candidate instanceof Date ? candidate : new Date(candidate);
    if (Number.isNaN(d.getTime())) continue;
    if (d.getTime() > latest.getTime()) latest = d;
  }
  return latest;
}
