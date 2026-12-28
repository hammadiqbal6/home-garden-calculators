import { siteConfig } from '../config/site';
import { absoluteUrl } from '../data/tools';
import type { FaqItem, ToolSource } from '../data/tools';

const orgId = () => `${siteConfig.siteUrl}/#organization`;
const websiteId = () => `${siteConfig.siteUrl}/#website`;

export function personRef(extra: Record<string, unknown> = {}) {
  return {
    '@type': 'Person',
    '@id': siteConfig.author.canonicalPersonId,
    name: siteConfig.author.name,
    url: absoluteUrl('/about/'),
    ...extra,
  };
}

export function siteAlternateNames(): string[] {
  const names = [
    ...(siteConfig.alternateNames ?? []),
    siteConfig.shortName,
    siteConfig.formerName,
  ].filter((n): n is string => Boolean(n));
  return [...new Set(names)].filter((n) => n !== siteConfig.name);
}

export function organizationNode() {
  const node: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': orgId(),
    name: siteConfig.name,
    alternateName: siteAlternateNames(),
    url: `${siteConfig.siteUrl}/`,
    email: siteConfig.contactEmail,
    logo: {
      '@type': 'ImageObject',
      url: new URL(siteConfig.logoPath, `${siteConfig.siteUrl}/`).toString(),
      width: 512,
      height: 512,
    },
    founder: { '@id': siteConfig.author.canonicalPersonId },
    publishingPrinciples: absoluteUrl('/methodology/'),
  };
  if (siteConfig.sameAs.length) node.sameAs = siteConfig.sameAs;
  return node;
}

export function personNode() {
  const node: Record<string, unknown> = {
    '@type': 'Person',
    '@id': siteConfig.author.canonicalPersonId,
    name: siteConfig.author.name,
    url: absoluteUrl('/about/'),
    description: siteConfig.author.bio,
    knowsAbout: siteConfig.author.knowsAbout,
  };
  if (siteConfig.author.sameAs.length) node.sameAs = siteConfig.author.sameAs;
  return node;
}

/** Home page @graph: WebSite + Organization + Person (+ optional CollectionPage/ItemList). */
export function homeGraph(opts?: {
  collectionName?: string;
  collectionDescription?: string;
  items?: { name: string; path: string }[];
}) {
  const pageUrl = absoluteUrl('/');
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': websiteId(),
      name: siteConfig.name,
      alternateName: siteAlternateNames(),
      url: `${siteConfig.siteUrl}/`,
      inLanguage: 'en',
      description: siteConfig.tagline,
      publisher: { '@id': orgId() },
    },
    organizationNode(),
    personNode(),
  ];

  if (opts?.items?.length) {
    const listId = `${pageUrl}#itemlist`;
    graph.push(
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        name: opts.collectionName ?? siteConfig.name,
        description: opts.collectionDescription ?? siteConfig.tagline,
        url: pageUrl,
        isPartOf: { '@id': websiteId() },
        mainEntity: { '@id': listId },
        publisher: { '@id': orgId() },
      },
      {
        '@type': 'ItemList',
        '@id': listId,
        numberOfItems: opts.items.length,
        itemListElement: opts.items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          url: absoluteUrl(item.path),
        })),
      },
    );
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function profilePageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: `About ${siteConfig.name}`,
    url: absoluteUrl('/about/'),
    dateCreated: `${siteConfig.dateCreated}T00:00:00+05:00`,
    dateModified: `${siteConfig.contentUpdated}T00:00:00+05:00`,
    mainEntity: personNode(),
  };
}

export function toolPageGraph(opts: {
  name: string;
  description: string;
  path: string;
  title: string;
  applicationCategory: string;
  datePublished: string;
  dateModified: string;
  sources: ToolSource[];
  faq: FaqItem[];
  primaryImagePath?: string;
}) {
  const pageUrl = absoluteUrl(opts.path);
  const appId = `${pageUrl}#app`;
  const webpageId = `${pageUrl}#webpage`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebApplication',
      '@id': appId,
      name: opts.name,
      description: opts.description,
      url: pageUrl,
      applicationCategory: opts.applicationCategory,
      operatingSystem: 'Any',
      browserRequirements: 'Works with or without JavaScript; interactive recalculation uses JavaScript',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author: personRef(),
      publisher: { '@id': orgId() },
      // Full ISO with offset so WebApplication matches WebPage dates.
      datePublished: `${opts.datePublished}T00:00:00+05:00`,
      dateModified: `${opts.dateModified}T00:00:00+05:00`,
    },
    {
      '@type': 'WebPage',
      '@id': webpageId,
      url: pageUrl,
      name: opts.title,
      isPartOf: { '@id': websiteId() },
      mainEntity: { '@id': appId },
      datePublished: `${opts.datePublished}T00:00:00+05:00`,
      dateModified: `${opts.dateModified}T00:00:00+05:00`,
      lastReviewed: opts.dateModified,
      author: { '@id': siteConfig.author.canonicalPersonId },
      publisher: { '@id': orgId() },
      citation: opts.sources.map((s) => s.href),
      ...(opts.primaryImagePath
        ? {
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: new URL(opts.primaryImagePath, `${siteConfig.siteUrl}/`).toString(),
              width: 960,
              height: 540,
            },
          }
        : {}),
    },
    // Organization + WebSite nodes so publisher / isPartOf @id refs resolve on-page
    // (Google does not follow cross-page @id links from homeGraph alone).
    {
      '@type': 'WebSite',
      '@id': websiteId(),
      name: siteConfig.name,
      url: `${siteConfig.siteUrl}/`,
      publisher: { '@id': orgId() },
    },
    organizationNode(),
    personNode(),
  ];

  if (opts.faq.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: opts.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

export function howToJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  imagePath?: string;
  steps: { name: string; text: string }[];
  totalTime?: string;
}) {
  const pageUrl = absoluteUrl(opts.path);
  const node: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: opts.name,
    description: opts.description,
    url: pageUrl,
    step: opts.steps.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: step.name,
      text: step.text,
      url: `${pageUrl}#step-${i + 1}`,
    })),
  };
  if (opts.imagePath) {
    node.image = new URL(opts.imagePath, `${siteConfig.siteUrl}/`).toString();
  }
  if (opts.totalTime) node.totalTime = opts.totalTime;
  return node;
}

/** Index / hub listing: CollectionPage + ItemList of child URLs. */
export function collectionPageJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  const pageUrl = absoluteUrl(opts.path);
  const listId = `${pageUrl}#itemlist`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        name: opts.name,
        description: opts.description,
        url: pageUrl,
        isPartOf: { '@id': websiteId() },
        mainEntity: { '@id': listId },
        publisher: { '@id': orgId() },
      },
      {
        '@type': 'ItemList',
        '@id': listId,
        numberOfItems: opts.items.length,
        itemListElement: opts.items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          url: absoluteUrl(item.path),
        })),
      },
      {
        '@type': 'WebSite',
        '@id': websiteId(),
        name: siteConfig.name,
        alternateName: siteAlternateNames(),
        url: `${siteConfig.siteUrl}/`,
        publisher: { '@id': orgId() },
      },
      organizationNode(),
    ],
  };
}

/** Standalone informational page (methodology, policy-style pages). */
export function webPageJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const pageUrl = absoluteUrl(opts.path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        name: opts.name,
        description: opts.description,
        url: pageUrl,
        isPartOf: { '@id': websiteId() },
        author: { '@id': siteConfig.author.canonicalPersonId },
        publisher: { '@id': orgId() },
        ...(opts.datePublished
          ? { datePublished: `${opts.datePublished}T00:00:00+05:00` }
          : {}),
        ...(opts.dateModified
          ? {
              dateModified: `${opts.dateModified}T00:00:00+05:00`,
              lastReviewed: opts.dateModified,
            }
          : {}),
      },
      {
        '@type': 'WebSite',
        '@id': websiteId(),
        name: siteConfig.name,
        url: `${siteConfig.siteUrl}/`,
        publisher: { '@id': orgId() },
      },
      organizationNode(),
      personNode(),
    ],
  };
}
