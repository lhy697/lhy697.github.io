import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = z.object({
  title: z.string(), description: z.string(), date: z.coerce.date(),
  category: z.string(), tags: z.array(z.string()), related: z.string().optional(),
});

export const collections = {
  blog: defineCollection({ loader: glob({ base: './src/content/blog', pattern: '**/*.md' }), schema: articles }),
  notes: defineCollection({ loader: glob({ base: './src/content/notes', pattern: '**/*.md' }), schema: articles }),
  projects: defineCollection({
    loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
    schema: z.object({ title: z.string(), description: z.string(), meta: z.string(), tags: z.array(z.string()) }),
  }),
};
