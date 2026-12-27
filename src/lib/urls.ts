/**
 * URL helpers for a site deployed under a sub-path (GitHub Pages project
 * site, e.g. https://ailerie.github.io/EQF/).
 *
 * `astro.config.mjs` sets `base: '/EQF/'`, and Vite exposes that value as
 * `import.meta.env.BASE_URL` in dev, build and preview. Every root-relative
 * internal URL (`href`, `src`, canonical, OG image, JSON-LD, RSS link…)
 * goes through `withBase()` so nothing ever points at the user's root site
 * (https://ailerie.github.io/), which belongs to another repository.
 */

const rawBase = import.meta.env.BASE_URL || '/';
/** Normalised base with a leading and trailing slash, e.g. '/EQF/'. */
export const BASE_PATH = rawBase.endsWith('/') ? rawBase : rawBase + '/';
const BASE_BARE = BASE_PATH.slice(0, -1);
const HAS_BASE = BASE_PATH !== '/';

/**
 * Prefix a root-relative site path with the deployment base.
 *
 * - `withBase('/')` -> `'/EQF/'`
 * - `withBase('/latest/')` -> `'/EQF/latest/'`
 * - query strings and hashes are preserved: `withBase('/topics/#world')` -> `'/EQF/topics/#world'`
 * - external URLs (`https://…`, `mailto:`, `tel:`, `data:`), protocol-relative
 *   URLs (`//…`), plain fragments (`#main`) and relative paths are returned
 *   unchanged.
 * - idempotent: a path that already starts with the base is returned as is,
 *   so calling `withBase()` twice never doubles the prefix.
 */
export function withBase(path: string): string {
  if (!path || !path.startsWith('/') || path.startsWith('//')) return path;
  if (!HAS_BASE) return path;

  const match = /^([^?#]*)([?#][\s\S]*)?$/.exec(path);
  const pathname = match?.[1] ?? path;
  const suffix = match?.[2] ?? '';

  if (pathname === BASE_BARE) return BASE_PATH + suffix;
  if (pathname.startsWith(BASE_PATH)) return path;
  return BASE_PATH + path.slice(1);
}

/**
 * Remove the deployment base from a pathname so route matching can compare
 * against route patterns such as `/latest/`:
 * `stripBase('/EQF/latest/')` -> `'/latest/'`.
 */
export function stripBase(pathname: string): string {
  if (!HAS_BASE) return pathname || '/';
  if (pathname === BASE_BARE) return '/';
  if (pathname.startsWith(BASE_PATH)) return '/' + pathname.slice(BASE_PATH.length);
  return pathname;
}

/**
 * Build an absolute URL on the site origin, with the base prefix:
 * `absoluteUrl('/latest/', 'https://ailerie.github.io')`
 * -> `'https://ailerie.github.io/EQF/latest/'`.
 * Absolute `path` values (external cover URLs) are returned unchanged.
 */
export function absoluteUrl(path: string, origin: URL | string): string {
  return new URL(withBase(path), origin).href;
}
