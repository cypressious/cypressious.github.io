import { defineCollection, defineContentConfig } from '@nuxt/content';
import { z } from 'zod';

export default defineContentConfig({
    collections: {
        posts: defineCollection({
            type: 'page',
            source: 'posts/*.md',
            schema: z.object({
                date: z.date(),
                slug: z.string(),
                twitter: z.string().optional(),
                bluesky: z.string().optional()
            })
        }),
        cv: defineCollection({
            type: 'page',
            source: 'cv/*.md',
            schema: z.object({
                at: z.string(),
                when: z.string(),
                order: z.number(),
                tags: z.array(z.string()).optional()
            })
        }),
        publications: defineCollection({
            type: 'page',
            source: 'publications/*.md',
            schema: z.object({
                date: z.date(),
                displayDate: z.string(),
                url: z.string()
            })
        }),
        talks: defineCollection({
            type: 'page',
            source: 'talks/*.md',
            schema: z.object({
                where: z.string(),
                date: z.date(),
                slides: z.string().optional(),
                recording: z.string().optional(),
                page: z.string().optional()
            })
        })
    }
});
