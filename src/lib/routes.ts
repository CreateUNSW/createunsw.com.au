import type { CollectionEntry } from 'astro:content';

/** URL part for a project: its `slug` front matter, else its file name. */
export const projectSlug = (p: CollectionEntry<'projects'>) => p.data.slug ?? p.id;

/** /projects/<slug>/ (same as the Jekyll permalink /projects/:title/) */
export const projectPath = (p: CollectionEntry<'projects'>) => `/projects/${projectSlug(p)}/`;

/** URL parts for a media post: lower-cased categories, then `slug` or file name. */
export const mediaParams = (p: CollectionEntry<'media'>) =>
  [...p.data.categories.map((c) => c.toLowerCase()), p.data.slug ?? p.id].join('/');

/** /media/<category>/<slug>/ (same as the Jekyll permalink /media/:categories/:title/) */
export const mediaPath = (p: CollectionEntry<'media'>) => `/media/${mediaParams(p)}/`;
