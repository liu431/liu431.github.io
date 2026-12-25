import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '{en,zh}/*.md', base: './src/content/posts', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date().optional(),
    category: z.enum(['ai', 'data', 'tech', 'career', 'health']),
    cover: z.string().optional(),
    keywords: z.array(z.string()).default([]), // 搜索用的主题词，中英文都写
    sourceUrl: z.string().url().optional(),
    sourceName: z.string().optional(),
    translated: z.boolean().default(false), // 本语言版本是翻译
    external: z.boolean().default(false),   // 全文还在别处
    draft: z.boolean().default(false),
    links: z.array(z.object({ label: z.string(), url: z.string() })).optional(), // 论文、slides、代码等
  }),
});

export const collections = { posts };
