// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { siteConfig } from './src/config/site.ts';
import { tools, categories, isToolIndexable } from './src/data/tools.ts';
import { guides, isGuideIndexable } from './src/data/guides.ts';
import { studies } from './src/data/studies.ts';

/** Per-URL lastmod from content registries (falls back to site-wide stamp). */
function lastmodForPathname(pathname) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (path === '/') return siteConfig.contentUpdated;

  const tool = tools.find((t) => path === `/calculators/${t.slug}/`);
  if (tool) return tool.dateModified;

  const guide = guides.find((g) => path === `/guides/${g.slug}/`);
  if (guide) return guide.dateModified;

  const study = studies.find((s) => path === `/studies/${s.slug}/`);
  if (study) return study.dateModified;
  if (path === '/studies/') {
    return studies.reduce((max, s) => (s.dateModified > max ? s.dateModified : max), siteConfig.contentUpdated);
  }

  const hub = Object.values(categories).find((c) => path === `/hubs/${c.slug}/`);
  if (hub) return siteConfig.contentUpdated;

  return siteConfig.contentUpdated;
}

export default defineConfig({
  site: siteConfig.siteUrl,
  trailingSlash: 'always',
  compressHTML: true,
  integrations: [
    sitemap({
      changefreq: undefined,
      priority: undefined,
      filter: (page) => {
        if (
          page.includes('/404') ||
          page.includes('/embed/') ||
          page.includes('/privacy/') ||
          page.includes('/cookies/') ||
          page.includes('/terms/')
        ) {
          return false;
        }
        try {
          const pathname = new URL(page).pathname;
          const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
          const tool = tools.find((t) => path === `/calculators/${t.slug}/`);
          if (tool && !isToolIndexable(tool)) return false;
          const guide = guides.find((g) => path === `/guides/${g.slug}/`);
          if (guide && !isGuideIndexable(guide)) return false;
        } catch {
          /* keep page if URL parse fails */
        }
        return true;
      },
      serialize(item) {
        try {
          const pathname = new URL(item.url).pathname;
          const stamp = lastmodForPathname(pathname);
          item.lastmod = new Date(`${stamp}T00:00:00.000Z`);
        } catch {
          item.lastmod = new Date(`${siteConfig.contentUpdated}T00:00:00.000Z`);
        }
        return item;
      },
    }),
  ],
  build: {
    format: 'directory',
  },
  vite: {
    ssr: {
      noExternal: [],
    },
  },
});
