import { defineCollection } from 'astro:content';
import { z } from 'zod';
import { glob } from 'astro/loaders';
const base = {
  title: z.string(),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string(),
  status: z.enum(['draft', 'published']).default('draft'),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
};
export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
    schema: z.object({
      ...base,
      author: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      category: z.string(),
      related: z.enum(['consultoria', 'paneles']).default('consultoria'),
    }),
  }),
  projects: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    schema: z.object({
      ...base,
      location: z.string(),
      year: z.string(),
      discipline: z.string(),
      participation: z.string(),
      challenge: z.string(),
      gallery: z.array(z.object({ image: z.string(), alt: z.string() })).default([]),
      metrics: z
        .array(
          z.object({
            label: z.string(),
            value: z.string(),
            basis: z.enum(['estimated', 'measured']),
          }),
        )
        .default([]),
    }),
  }),
};
