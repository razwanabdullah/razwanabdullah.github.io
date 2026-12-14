import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    domain: z.string(),
    stack: z.array(z.string()),
    order: z.number().default(99),
    placeholder: z.boolean().default(false),
    links: z
      .object({ demo: z.string().optional(), docs: z.string().optional(), repo: z.string().optional() })
      .default({}),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    image: z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() }).optional(),
    snippet: z.object({ file: z.string(), code: z.string() }).optional(),
    architecture: z.array(z.object({ name: z.string(), detail: z.string() })).default([]),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    placeholder: z.boolean().default(false),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    image: z.string().optional(),
  }),
});

export const collections = { projects, notes, blog };
