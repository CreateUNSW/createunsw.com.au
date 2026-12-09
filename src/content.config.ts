import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Keep the file name (and its capitalisation) as the entry id, e.g. "SOLA2051".
const fileId = ({ entry }: { entry: string }) => entry.replace(/\.(md|markdown)$/i, '');

// Empty YAML values (`image:`) come through as null; treat them as "not set".
const text = z
  .union([z.string(), z.number()])
  .nullish()
  .transform((v) => (v === null || v === undefined || String(v).trim() === '' ? undefined : String(v).trim()));

// `categories` may be a single string or a list in front matter.
const list = z
  .union([z.string(), z.array(z.string())])
  .nullish()
  .transform((v) => (v === null || v === undefined ? [] : Array.isArray(v) ? v : [v]));

/** Executives, past and present. Not published as pages; listed on /team/. */
const people = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/people', generateId: fileId }),
  schema: z.looseObject({
    title: z.string(),
    role: text,
    index: z.number().nullish(),
    year: text,
    status: z.string(),
    image: text,
    degree: text,
    email: text,
    'linkedin-url': text,
  }),
});

/** Projects, published at /projects/<slug>/. */
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects', generateId: fileId }),
  schema: z.looseObject({
    title: z.string(),
    slug: text,
    categories: list,
    date: z.coerce.date(),
    author: text,
    image: text,
    location: text,
    completedate: text,
    teamlogo: text,
    link: text,
  }),
});

/** Newsletters and posts, published at /media/<category>/<slug>/. */
const media = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/media', generateId: fileId }),
  schema: z.looseObject({
    title: z.string(),
    slug: text,
    categories: list,
    date: z.coerce.date(),
    author: text,
    image: text,
  }),
});

/**
 * Stand-alone Markdown pages. about, contact, outreach and store have their own
 * files in src/pages/; everything else is published by src/pages/[page].astro
 * at /<permalink or file name>/.
 */
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages', generateId: fileId }),
  schema: z.looseObject({
    layout: text,
    permalink: text,
    title: text,
    subtitle: text,
    description: text,
    image: text,
    'btn-name': text,
    'btn-url': text,
    'btn2-name': text,
    'btn2-url': text,
    price: z.number().nullish(),
    'out-of-stock': z.boolean().nullish(),
    'out-of-stock-message': text,
  }),
});

/**
 * Old online-store products. Kept for reference only: the store moved to
 * https://store.createunsw.com.au/ and these were not published by the Jekyll
 * site either. Some still contain Jekyll `{% include sales/... %}` tags,
 * whose text now lives in src/content/products/_snippets/.
 */
const products = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/products', generateId: fileId }),
  schema: z.looseObject({}),
});

export const collections = { people, projects, media, pages, products };
