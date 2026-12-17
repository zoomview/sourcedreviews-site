import { defineMiddleware } from 'astro:middleware';

/**
 * Legacy review URLs that no longer exist as pages.
 *
 * Commit 856c7a1 removed five duplicate gaming-chair articles (they all sold
 * the same four chairs as the main guide under a different "best for" label).
 * The pages were deleted, but nothing ever told the network that the old
 * paths now live on at a different URL, so Google kept them in its index as
 * "Not found (404)" and any external link pointed at them died on the spot.
 *
 * Each of the five is answered by the main gaming-chair guide, which covers
 * the same products, so they are redirected there with a real 301. That
 * transfers the link equity instead of discarding it, and clears the 404
 * bucket in the Search Console indexing report.
 *
 * Keys are normalised paths without a trailing slash; the middleware strips
 * the trailing slash before looking a path up, so `/reviews/foo` and
 * `/reviews/foo/` both redirect.
 */
const LEGACY_REVIEW_REDIRECTS: Record<string, string> = {
  '/reviews/best-gaming-chairs-for-console-players-2026': '/reviews/best-gaming-chairs-2026/',
  '/reviews/best-gaming-chairs-for-good-posture-2026': '/reviews/best-gaming-chairs-2026/',
  '/reviews/best-gaming-chairs-for-streamers-2026': '/reviews/best-gaming-chairs-2026/',
  '/reviews/best-gaming-chairs-under-100-2026': '/reviews/best-gaming-chairs-2026/',
  '/reviews/best-gaming-chairs-under-150-2026': '/reviews/best-gaming-chairs-2026/',
  // Merged into the main coffee-maker guide (Dec 2026): two of the six drip
  // picks were already in the main guide and the other four moved into it.
  '/reviews/best-drip-coffee-makers-2026': '/reviews/best-coffee-makers-2026/',
  // Merged into the main gaming-chair guide (Dec 2026): three unique picks
  // moved in, two were duplicates.
  '/reviews/best-gaming-chairs-for-heavy-people-2026': '/reviews/best-gaming-chairs-2026/',
  // Merged into the single-serve guide (Dec 2026): four unique Keurig picks
  // moved in, two were duplicates.
  '/reviews/best-keurig-coffee-makers-2026': '/reviews/best-single-serve-coffee-makers-2026/',
};

/**
 * The old "/categories/reviews/" hub.
 *
 * The "Reviews" category only ever held six Resilia / Seed supplement
 * reviews, while "/reviews/" is the site-wide review library. A hub called
 * "Reviews" that contains six supplements collided with "/reviews/" for the
 * same intent and did not match what the "Reviews" section actually is on
 * the reference site (a general consumer-product library).
 *
 * The six articles now live in "Health & Supplements"
 * ("/categories/health-supplements/"). The old hub answers with a real 301
 * so the path keeps working and any signal follows the content.
 */
const LEGACY_CATEGORY_REDIRECTS: Record<string, string> = {
  '/categories/reviews': '/categories/health-supplements/',
};

export const onRequest = defineMiddleware(async (context, next) => {
  // '/' normalises to '' — keep the root out of the lookup table.
  const path = context.url.pathname.replace(/\/+$/, '');
  const target = LEGACY_REVIEW_REDIRECTS[path] ?? LEGACY_CATEGORY_REDIRECTS[path];

  if (target) {
    return context.redirect(target, 301);
  }

  return next();
});
