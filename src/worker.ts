/**
 * Cloudflare Worker entry (runs before static assets):
 * 1. Hosts in LEGACY_REDIRECT_HOSTS → single-hop 301 to CANONICAL_ORIGIN
 *    (path aliases + /index.html + trailing slash resolved in the same hop)
 * 2. Path aliases (legacy URLs / common misspellings) → canonical paths (301)
 * 3. /index.html → directory URL (301)
 * 4. /sitemap.xml → /sitemap-index.xml (301)
 * 5. Otherwise permanent trailing-slash redirects (308)
 * 6. HTML responses: inject yt-geo-country meta from request.cf.country so the
 *    client can choose site banner vs Google CMP when AdSense CMP is loaded
 *
 * Built-in assets html_handling uses temporary 307; this worker upgrades slash
 * consolidation to 308. The retired workers.dev subdomain is disabled in
 * wrangler (`workers_dev` / `preview_urls` false). Localhost is not redirected.
 *
 * Path aliases are also listed in public/_redirects for asset-only previews
 * (run_worker_first means Worker owns production redirects — see Cloudflare
 * static-assets redirects docs).
 *
 * Runtime config (wrangler `vars` / dashboard Variables — not PUBLIC_*):
 *   CANONICAL_ORIGIN, LEGACY_REDIRECT_HOSTS
 * See docs/CONFIGURATION.md.
 */
import {
  DEFAULT_CANONICAL_ORIGIN,
  DEFAULT_LEGACY_REDIRECT_HOSTS,
  indexHtmlRedirectLocation,
  legacyHostRedirectLocation,
  needsTrailingSlashRedirect,
  parseLegacyRedirectHosts,
  pathAliasRedirectLocation,
} from './lib/workerRedirect';
import { countryFromWorkerRequest, injectGeoCountryMeta } from './lib/htmlGeoInject';
import {
  isNotFoundPath,
  notFoundAssetUrl,
  notFoundResponseHeaders,
} from './lib/notFoundResponse';

export interface Env {
  ASSETS: Fetcher;
  /** Canonical https origin (no trailing slash). */
  CANONICAL_ORIGIN?: string;
  /** Comma-separated exact Host values that 301 → CANONICAL_ORIGIN. */
  LEGACY_REDIRECT_HOSTS?: string;
}

async function withGeoMeta(request: Request, response: Response): Promise<Response> {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('text/html')) {
    return response;
  }

  const country = countryFromWorkerRequest(request as Request & { cf?: { country?: string } });
  const html = await response.text();
  const next = injectGeoCountryMeta(html, country);
  const headers = new Headers(response.headers);
  // Body length changed; drop stale length / encodings from the asset response.
  headers.delete('content-length');
  headers.delete('content-encoding');
  return new Response(next, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const canonical = env.CANONICAL_ORIGIN || DEFAULT_CANONICAL_ORIGIN;
    const legacyHosts = parseLegacyRedirectHosts(
      env.LEGACY_REDIRECT_HOSTS,
      DEFAULT_LEGACY_REDIRECT_HOSTS,
    );

    const legacyLocation = legacyHostRedirectLocation(
      request.url,
      canonical,
      legacyHosts,
    );
    if (legacyLocation) {
      return Response.redirect(legacyLocation, 301);
    }

    // Legacy / common-misspelling path aliases (before trailing-slash 308).
    const aliasLocation = pathAliasRedirectLocation(request.url);
    if (aliasLocation) {
      return Response.redirect(aliasLocation, 301);
    }

    // /index.html → directory URL (301; Cloudflare assets otherwise use 307).
    const indexHtmlLocation = indexHtmlRedirectLocation(request.url);
    if (indexHtmlLocation) {
      return Response.redirect(indexHtmlLocation, 301);
    }

    // Canonical sitemap URL is Astro's sitemap-index.xml (301, not a 200 copy).
    // Underscore form (/sitemap_index.xml) is covered by pathAliasRedirectLocation.
    if (url.pathname === '/sitemap.xml' || url.pathname === '/sitemap.xml/') {
      url.pathname = '/sitemap-index.xml';
      return Response.redirect(url.toString(), 301);
    }

    if (
      (request.method === 'GET' || request.method === 'HEAD') &&
      needsTrailingSlashRedirect(url.pathname)
    ) {
      url.pathname = `${url.pathname}/`;
      return Response.redirect(url.toString(), 308);
    }

    // Never serve /404/ as a soft-200 document. Always respond with HTTP 404 + body.
    // Do NOT fetch /404.html from ASSETS: force-trailing-slash 307s it to /404/
    // with an empty body (live bug). Fetch /404/ from the asset binding instead.
    if (isNotFoundPath(url.pathname)) {
      const assetRes = await env.ASSETS.fetch(notFoundAssetUrl(url.origin));
      const res = new Response(assetRes.body, {
        status: 404,
        statusText: 'Not Found',
        headers: notFoundResponseHeaders(assetRes.headers),
      });
      return withGeoMeta(request, res);
    }

    const assetRes = await env.ASSETS.fetch(request);
    return withGeoMeta(request, assetRes);
  },
};
