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
  // Dec 2026: the 21 copied best-* roundups were removed (duplicate content,
  // crawled-not-indexed). Legacy URLs now point at the matching category hub.
  '/reviews/best-air-fryer-toaster-oven-combos-2026': '/categories/kitchen/',
  '/reviews/best-air-purifiers-2026': '/categories/home-garden/',
  '/reviews/best-blenders-2026': '/categories/kitchen/',
  '/reviews/best-carving-knife-and-fork-2026': '/categories/kitchen/',
  '/reviews/best-coffee-makers-2026': '/categories/kitchen/',
  '/reviews/best-coffee-makers-with-grinder-2026': '/categories/kitchen/',
  '/reviews/best-cold-brew-coffee-makers-2026': '/categories/kitchen/',
  '/reviews/best-electric-kettles-2026': '/categories/kitchen/',
  '/reviews/best-gaming-chairs-2026': '/categories/tech/',
  '/reviews/best-humidifiers-2026': '/categories/home-garden/',
  '/reviews/best-mechanical-keyboards-2026': '/categories/tech/',
  '/reviews/best-portable-induction-cooktops-2026': '/categories/kitchen/',
  '/reviews/best-pour-over-coffee-makers-2026': '/categories/kitchen/',
  '/reviews/best-robot-vacuums-2026': '/categories/home-garden/',
  '/reviews/best-shark-vacuums-2026': '/categories/home-garden/',
  '/reviews/best-single-serve-coffee-makers-2026': '/categories/kitchen/',
  '/reviews/best-slow-cookers-2026': '/categories/kitchen/',
  '/reviews/best-space-heaters-2026': '/categories/home-garden/',
  '/reviews/best-standing-desks-2026': '/categories/tech/',
  '/reviews/best-steak-knife-set-2026': '/categories/kitchen/',
  '/reviews/best-tcl-tablets-2026': '/categories/tech/',
  // Earlier merges — their targets were themselves removed in Dec 2026.
  '/reviews/best-gaming-chairs-for-console-players-2026': '/categories/tech/',
  '/reviews/best-gaming-chairs-for-good-posture-2026': '/categories/tech/',
  '/reviews/best-gaming-chairs-for-streamers-2026': '/categories/tech/',
  '/reviews/best-gaming-chairs-under-100-2026': '/categories/tech/',
  '/reviews/best-gaming-chairs-under-150-2026': '/categories/tech/',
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
