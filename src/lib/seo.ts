import { siteConfig } from '../config/site';

/**
 * Ensure a document title ends with `| {site name}` exactly once.
 * Also strips the brand token from the page title body so props like
 * "Contact YardTally" become "Contact | YardTally" (not "Contact YardTally | YardTally").
 */
export function formatPageTitle(pageTitle: string, brand = siteConfig.name): string {
  const suffix = `| ${brand}`;
  let trimmed = pageTitle.trim();
  if (!trimmed) return brand;

  trimmed = trimmed
    .replace(new RegExp(`\\s*\\|\\s*${escapeRegExp(brand)}\\s*$`, 'i'), '')
    .trim();

  // Drop brand from the body so the suffix is the only brand mention.
  trimmed = trimmed
    .replace(new RegExp(`\\b${escapeRegExp(brand)}\\b`, 'gi'), ' ')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([,:;])/g, '$1')
    .trim();

  if (!trimmed) return brand;
  return `${trimmed} ${suffix}`;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
