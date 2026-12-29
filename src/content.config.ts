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

export const collections = { units };
