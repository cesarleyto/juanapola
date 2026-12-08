import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const paginas = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/paginas' }),
  schema: z.object({
    title: z.string().optional().default('Sin título'),
    description: z.string().optional().default(''),
    pubDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().optional().default('Sin título'),
    description: z.string().optional().default(''),
    author: z.string().optional(),
    category: z.string().optional(),
    pubDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
  }),
});

const galerias = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/galerias' }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    subtitle: z.string(),
    description: z.string(),
    theme: z
      .object({
        overlayColor: z.string().default('#18181b'),
        overlayOpacity: z.number().min(0).max(1).default(0.4),
        accentColor: z.string().default('#a855f7'),
      })
      .default({
        overlayColor: '#18181b',
        overlayOpacity: 0.4,
        accentColor: '#a855f7',
      }),
    heroSlides: z.array(z.string()).min(1).max(10),
    ogImage: z.string(),
    zipUrl: z.string().url(),
  }),
});

export const collections = { paginas, blog, galerias };