// Prefix internal links with the site's base path, so the site works both at the
// root of a domain and under a sub-path (e.g. a GitHub Pages preview).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const url = (path: string) => `${base}${path}`;
