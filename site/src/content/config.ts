import { defineCollection, z } from 'astro:content';

const writeups = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    platform: z.enum(['portswigger', 'hackthebox', 'tryhackme', 'cloudgoat']),
    machine: z.string(),
    difficulty: z.enum(['easy', 'medium', 'hard', 'insider']),
    date: z.preprocess(
      (val) =>
        val instanceof Date ? val : new Date(String(val)),
      z.date()
    ),
    tags: z.array(z.string()).default(['writeups']),
    status: z.enum(['draft', 'published']).default('draft'),
  }),
});

const tools = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    repoPath: z.string(), // path within red-team-journey, e.g. tools/sqli-blind
    status: z.enum(['draft', 'published']).default('published'),
  }),
});

export const collections = { writeups, tools };
