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
    author: z.string(),
  }),
});

export const collections = { reviews };
