import { defineCollection, z } from 'astro:content';

const reviews = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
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
