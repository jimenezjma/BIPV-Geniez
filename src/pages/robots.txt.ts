import type { APIRoute } from 'astro';
export const GET: APIRoute = () => {
  const index =
    import.meta.env.PUBLIC_LAUNCH_APPROVED === 'true' &&
    (!process.env.CF_PAGES_BRANCH || process.env.CF_PAGES_BRANCH === 'main');
  return new Response(
    index
      ? 'User-agent: *\nAllow: /\nSitemap: https://geniez.co/sitemap-index.xml\n'
      : 'User-agent: *\nDisallow: /\n',
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
