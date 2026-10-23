export const nav = [
  { href: '/soluciones', label: 'Soluciones' },
  { href: '/como-trabajamos', label: 'Cómo trabajamos' },
  { href: '/proyectos', label: 'Proyectos' },
  { href: '/geniez', label: 'Geniez' },
  { href: '/conocimiento', label: 'Conocimiento' },
] as const;

export const isCurrent = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(href + '/');

/** Ruta limpia (sin .html ni index), igual que la sirve Cloudflare. */
export const cleanPath = (pathname: string) => pathname.replace(/(\/index)?\.html$/, '').replace(/\/$/, '') || '/';
