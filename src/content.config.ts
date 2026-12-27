import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TOPIC_SLUGS } from './data/topics';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    dek: z.string(),
    excerpt: z.string(),
    author: z.string(),
    authorNote: z.string(),
    publishedAt: z.coerce.date(),
    topics: z.array(z.enum(TOPIC_SLUGS)).min(1).max(3),
    tags: z.array(z.string()).min(2).max(4),
    cover: z.string(),
    coverAlt: z.string(),
    coverCredit: z.string(),
    readingTime: z.number().int().min(1),
    featured: z.boolean().default(false),
    editorsPick: z.boolean().default(false),
    draft: z.boolean().default(false),
    sample: z.boolean().default(true),
  }),
});

export const collections = { articles };
