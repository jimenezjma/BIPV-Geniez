import { getCollection } from 'astro:content';
export async function articles() {
  const all = await getCollection('articles', ({ data }) => data.status === 'published');
  const slugs = all.map((x) => x.data.slug);
  if (new Set(slugs).size !== slugs.length) throw new Error('Hay URLs de artículos duplicadas.');
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export async function projects() {
  const all = await getCollection('projects', ({ data }) => data.status === 'published');
  if (new Set(all.map((x) => x.data.slug)).size !== all.length)
    throw new Error('Hay URLs de proyectos duplicadas.');
  return all;
}
