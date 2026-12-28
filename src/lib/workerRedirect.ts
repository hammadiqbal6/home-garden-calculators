/**
 * Pure redirect helpers for the Cloudflare Worker (trailing slash + legacy hosts).
 * Kept separate from the Worker entry so Vitest can cover SEO cutover behavior.
 */
import {
  DEFAULT_LEGACY_REDIRECT_HOSTS,
  DEFAULT_SITE_URL,
  LEGACY_WORKERS_DEV_HOST,
  parseList,
} from '../config/siteDefaults.mjs';

/** Long enough for `.webmanifest` (11 chars) and similar asset extensions. */
export const FILE_EXT = /\.[a-zA-Z0-9]{1,16}$/;

export {
  DEFAULT_SITE_URL as DEFAULT_CANONICAL_ORIGIN,
  DEFAULT_LEGACY_REDIRECT_HOSTS,
  /** Retired workers.dev host (not in default redirect list). */
  LEGACY_WORKERS_DEV_HOST,
};

export function normalizeCanonicalOrigin(origin: string): string {
  return origin.trim().replace(/\/$/, '');
}

/** Parse comma-separated Host values from Worker `LEGACY_REDIRECT_HOSTS`. */
export function parseLegacyRedirectHosts(
  value: string | undefined | null,
  fallback: string = DEFAULT_LEGACY_REDIRECT_HOSTS,
): string[] {
  return parseList(value ?? '', fallback).map((h) => h.toLowerCase());
}

/** True when Host is in the exact legacy redirect list (not versioned previews). */
export function isLegacyRedirectHost(
  host: string,
  legacyHosts: string[] | string = DEFAULT_LEGACY_REDIRECT_HOSTS,
): boolean {
  const list = Array.isArray(legacyHosts)
    ? legacyHosts.map((h) => h.toLowerCase())
    : parseLegacyRedirectHosts(legacyHosts);
  return list.includes(host.toLowerCase());
}

/** @deprecated use isLegacyRedirectHost */
export function isLegacyWorkersDevHost(
  host: string,
  legacyHost: string = LEGACY_WORKERS_DEV_HOST,
): boolean {
  return isLegacyRedirectHost(host, legacyHost);
}

/**
 * Match Worker trailing-slash policy: add `/` for directory-like paths without
 * a file extension. Root `/` and asset paths are left unchanged.
 */
export function withTrailingSlashPath(pathname: string): string {
  if (pathname.length > 1 && !pathname.endsWith('/') && !FILE_EXT.test(pathname)) {
    return `${pathname}/`;
  }
  return pathname;
}

export function needsTrailingSlashRedirect(pathname: string): boolean {
  return withTrailingSlashPath(pathname) !== pathname;
}

/**
 * Exact path aliases (legacy/common misspellings) → canonical paths.
 * Keys are matched with or without a trailing slash; values are the Location
 * pathname (trailing slash for HTML routes; bare for file-like sitemap paths).
 */
export const PATH_ALIAS_REDIRECTS: Readonly<Record<string, string>> = {
  '/about-us': '/about/',
  '/authors': '/about/',
  '/contact-us': '/contact/',
  '/contacts': '/contact/',
  '/privacy-policy': '/privacy/',
  '/terms-of-service': '/terms/',
  '/sitemap_index.xml': '/sitemap-index.xml',
  '/guides/16x24-deck-material-list': '/guides/deck-material-list-16x24/',
  '/guides/how-much-mulch-do-i-need': '/calculators/mulch-calculator/',
  '/guides/how-much-concrete-in-a-sonotube': '/calculators/sonotube-concrete-calculator/',
  // Overlapping size-specific guides consolidated into multi-size pages (2026-12-28).
  '/guides/deck-material-list-12x12': '/guides/deck-material-list-10x10/',
  '/guides/concrete-for-12x12-slab': '/guides/concrete-for-10x10-slab/',
  '/guides/concrete-for-12x20-slab': '/guides/concrete-for-10x10-slab/',
};

/** /calculators/:slug/embed[/] → /embed/:slug/ */
const CALCULATOR_EMBED_ALIAS = /^\/calculators\/([^/]+)\/embed\/?$/;

/**
 * If pathname is a known path alias (or calculator embed alias), return the
 * absolute redirect Location (same origin, query preserved). Otherwise null.
 * Applied before trailing-slash 308 so aliases are a single 301 hop.
 */
export function pathAliasRedirectLocation(requestUrl: string): string | null {
  const url = new URL(requestUrl);
  const raw = url.pathname;
  const key = raw.length > 1 && raw.endsWith('/') ? raw.slice(0, -1) : raw;

  const exact = PATH_ALIAS_REDIRECTS[key];
  if (exact) {
    url.pathname = exact;
    return url.toString();
  }

  const embed = CALCULATOR_EMBED_ALIAS.exec(raw);
  if (embed) {
    url.pathname = `/embed/${embed[1]}/`;
    return url.toString();
  }

  return null;
}

/**
 * Collapse `/index.html` (and nested `…/index.html`) to the directory URL with
 * a trailing slash. Returns null when the path is not an index.html variant.
 */
export function indexHtmlCanonicalPath(pathname: string): string | null {
  if (pathname === '/index.html') return '/';
  if (pathname.endsWith('/index.html')) {
    return `${pathname.slice(0, -'index.html'.length)}`;
  }
  return null;
}

/**
 * Resolve path aliases and `/index.html` → directory URL for a pathname,
 * then apply trailing-slash policy. Used so www and apex redirects stay single-hop.
 */
export function canonicalizePathname(pathname: string): string {
  const indexPath = indexHtmlCanonicalPath(pathname);
  let path = indexPath ?? pathname;

  const key = path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
  const exact = PATH_ALIAS_REDIRECTS[key];
  if (exact) {
    path = exact;
  } else {
    const embed = CALCULATOR_EMBED_ALIAS.exec(path);
    if (embed) path = `/embed/${embed[1]}/`;
  }

  return withTrailingSlashPath(path);
}

/**
 * If the request Host is in the legacy redirect list, return the single-hop 301
 * Location on the canonical origin (path aliases + /index.html + trailing slash
 * resolved in the same hop). Otherwise null.
 */
export function legacyHostRedirectLocation(
  requestUrl: string,
  canonicalOrigin: string = DEFAULT_SITE_URL,
  legacyHosts: string[] | string = DEFAULT_LEGACY_REDIRECT_HOSTS,
): string | null {
  const url = new URL(requestUrl);
  if (!isLegacyRedirectHost(url.host, legacyHosts)) return null;
  const origin = normalizeCanonicalOrigin(canonicalOrigin || DEFAULT_SITE_URL);
  const path = canonicalizePathname(url.pathname);
  return `${origin}${path}${url.search}`;
}

/**
 * Apex-host `/index.html` → directory URL (301). Returns absolute Location or null.
 * Applied after legacy-host handling so www+/index.html is already single-hop.
 */
export function indexHtmlRedirectLocation(requestUrl: string): string | null {
  const url = new URL(requestUrl);
  const next = indexHtmlCanonicalPath(url.pathname);
  if (!next) return null;
  url.pathname = withTrailingSlashPath(next);
  return url.toString();
}
