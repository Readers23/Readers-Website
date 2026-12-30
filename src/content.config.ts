import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const events = defineCollection({
loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
schema: z.object({
title: z.string(),
date: z.coerce.date(),
summary: z.string(),
image: z.string().optional(),
}),
});

const publications = defineCollection({
loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
schema: z.object({
title: z.string(),
book: z.string(),
author: z.string(),
date: z.coerce.date(),
excerpt: z.string(),
}),
});

const committee = defineCollection({
loader: glob({ pattern: '**/*.md', base: './src/content/committee' }),
schema: z.object({
name: z.string(),
role: z.string(),
term: z.string().default('2026–2027'),
photo: z.string().optional(),
order: z.number().default(1),
}),
});

const gallery = defineCollection({
loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
schema: z.object({
caption: z.string(),
image: z.string(),
date: z.coerce.date(),
}),
});

export const collections = { events, publications, committee, gallery };
