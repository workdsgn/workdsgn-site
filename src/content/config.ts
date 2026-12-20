import { defineCollection, z } from 'astro:content';

// One entry per case study. Images live in /public/work/<slug>/ and are
// listed here in page order. Each image needs <name>.webp (2400w) and
// <name>-1280.webp (1280w).
const work = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    featured: z.boolean().default(true),
    disciplines: z.array(z.string()).max(4),
    sector: z.string(),
    client: z.string(),
    studio: z.string(),
    role: z.string(),
    year: z.string(),
    collaborators: z.array(z.string()).default([]),
    awards: z.array(z.string()).default([]),
    hero: z.object({
      video: z.string().optional(),
      mobile: z.string().optional(),
      poster: z.string(),
    }),
    // Add `video` (and optionally `mobile`) to make a block a silent loop.
    // `src` is then its poster frame.
    images: z.array(z.object({
      src: z.string(),
      alt: z.string(),
      video: z.string().optional(),
      mobile: z.string().optional(),
    })),
  }),
});

export const collections = { work };
