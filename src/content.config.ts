import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const units = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/course' }),
  schema: z.object({
    title: z.string(),
    module: z.number(),
    unit: z.number(),
    /** One or two sentences for unit cards. */
    summary: z.string(),
    /** Shown above the registration gate. */
    intro: z.array(z.string()),
    objectives: z.array(z.string()),
    videos: z.number().default(0),
  }),
});

const reflections = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/reflections' }),
  schema: z.object({
    /** Note number, shown as "Note 01". */
    number: z.number(),
    title: z.string(),
    /** The question from practice the note begins with. */
    question: z.string(),
    category: z.enum(['Practice', 'Theory', 'Professional development']),
    date: z.coerce.date(),
    summary: z.string(),
    /** Marks a placeholder note on the preview. */
    example: z.boolean().default(false),
  }),
});

export const collections = { units, reflections };
