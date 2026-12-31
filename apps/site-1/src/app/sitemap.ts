import type { MetadataRoute } from 'next';

import { getGuideLibrary } from '../lib/guides/sanity-source';

import { INDEXABLE_PATHS, STOREFRONT_INDEXING_OPEN, isIndexable, siteBaseUrl } from '../lib/seo';
import { getLegalPage, type LegalSlug } from '../lib/legal';

/**
 * REQ 10 sitemap. Lists the public storefront routes only; the Studio, the API
 * and not-yet-published dynamic plan pages are excluded. Empty on non-production
 * deployments so previews are not advertised for indexing.
 */
// Private order/lookup pages are never listed; commercial pages join once 6.1 opens indexing.
const staticRoutes: readonly string[] = STOREFRONT_INDEXING_OPEN
  ? INDEXABLE_PATHS
  : ['/accessibility'];

/** Guides can be added in Sanity, so the list refreshes with the guide pages. */
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!isIndexable()) return [];
  const base = siteBaseUrl();
  const { articles: guideArticles } = await getGuideLibrary();
  const publicRoutes = STOREFRONT_INDEXING_OPEN
    ? [...staticRoutes, ...guideArticles.map((article) => `/guides/${article.slug}`)]
    : staticRoutes;
  const legalSlugs: readonly LegalSlug[] = ['privacy', 'terms'];
  const legal = await Promise.all(
    legalSlugs.map(async (slug) => {
      const page = await getLegalPage(slug);
      return page.source === 'test_placeholder' ? null : `/${slug}`;
    }),
  );
  const routes = [...publicRoutes, ...legal.filter((route): route is string => route !== null)];
  // Only a guide records when it last changed; a date is given where it is known, never guessed.
  const guideUpdated = new Map(
    guideArticles.map((article) => [`/guides/${article.slug}`, article.updated]),
  );
  return routes.map((route) => {
    const updated = guideUpdated.get(route);
    return {
      url: `${base}${route}`,
      ...(updated ? { lastModified: updated } : {}),
      changeFrequency: 'weekly',
      priority: 0.7,
    };
  });
}
