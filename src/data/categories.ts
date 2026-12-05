export interface Category {
  name: string;
  slug: string;
  description: string;
  /** Optional search-result title. When present it replaces the generated
   *  "<Name> Reviews" pattern, which produces stutter for categories whose
   *  name is already a word used in that pattern (e.g. "Reviews Reviews"). */
  seoTitle?: string;
  /** Optional meta description, for categories whose generated description
   *  would read awkwardly with the category name. */
  seoDescription?: string;
}

// Top-level categories, sourced from usreviews.net's section structure.
// Adding a new top-level category here will:
//   - add it to the header nav
//   - add it to the footer categories column
//   - generate a /categories/[slug]/ route
//   - add it to /categories/ index
// Articles reference these by `category` frontmatter (case-sensitive match on `name`).
export const CATEGORIES: Category[] = [
  {
    name: 'Home & Garden',
    slug: 'home-garden',
    description: 'Outdoor power equipment, garden tools, smart home essentials, patio gear, and home maintenance picks.',
  },
  {
    name: 'Kitchen',
    slug: 'kitchen',
    description: 'Counter-top appliances, cookware, and small kitchen tools for everyday cooking.',
  },
  {
    name: 'Tech',
    slug: 'tech',
    description: 'Headphones, keyboards, monitors, and other consumer electronics.',
  },
  {
    name: 'Gifts',
    slug: 'gifts',
    description: 'Best gifts for birthdays, holidays, housewarmings, graduations, and other occasions.',
  },
  {
    name: 'Style',
    slug: 'style',
    description: 'Wardrobe staples, grooming tools, footwear, and everyday apparel.',
  },
  {
    name: 'Health & Supplements',
    slug: 'health-supplements',
    description:
      'Supplement and wellness reviews — softgels, daily nutrition packs, and refills — with every serving size and ingredient amount checked against the label.',
  },
  {
    name: 'Sports & Fitness',
    slug: 'sports-fitness',
    description:
      'Home fitness equipment — under-desk ellipticals, magnetic rowing machines and compact cardio trainers — checked against manufacturer specifications and published buyer feedback.',
  },
  {
    name: 'Blog',
    slug: 'blog',
    description: 'Buying guides, comparison pieces, and editorial commentary.',
    // The generic "<Name> Reviews" pattern would render this as "Blog Reviews",
    // which does not describe what the section holds: multi-product roundups,
    // not single-product reviews.
    seoTitle: 'Buying Guides and Comparisons',
    seoDescription:
      'Buying guides and comparison pieces across kitchen, home, tech and supplements — the roundups that weigh several products against each other rather than reviewing one.',
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find(c => c.slug === slug);
}

export function getCategoryByName(name: string): Category | undefined {
  return CATEGORIES.find(c => c.name === name);
}
