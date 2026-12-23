// The app's guides, copied by npm run guide:sync: never edited here.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guide = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/guide' }),
  schema: z.object({ title: z.string().min(1), group: z.string().min(1), order: z.number() }),
});

export const collections = { guide };
