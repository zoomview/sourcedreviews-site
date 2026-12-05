import { defineCollection, z } from 'astro:content';

const reviews = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    // Optional secondary sections this article also belongs to. The primary
    // `category` above still decides the breadcrumb, the JSON-LD articleSection
    // and the author/category badge; `alsoIn` only makes the article appear in
    // additional category pages, so a buying guide can live under Kitchen and
    // still be collected in Blog without losing its product category.
    alsoIn: z.array(z.string()).optional(),
    date: z.date(),
    // Optional editorial revision date. When absent the build falls back to the
    // article's last git commit, so dateModified always reflects a real edit
    // instead of repeating the publish date forever.
    updated: z.date().optional(),
    // Optional SERP title. When present it replaces the visible title in the
    // rendered <title> only — the H1, the ArticleCard heading, `og:title` and
    // the already-drawn OG card keep using `title`, so a snippet can be
    // shortened to fit the search result without touching the page itself.
    seoTitle: z.string().optional(),
    author: z.string(),
  }),
});

export const collections = { reviews };
