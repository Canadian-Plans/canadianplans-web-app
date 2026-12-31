import 'server-only';

import { createClient } from '@sanity/client';
import { cache } from 'react';

import { buildGuideLibrary, type GuideLibrary, type ParsedGuideDocument } from './library';
import { GUIDES_QUERY, parseGuideDocument } from './sanity-parse';

/** Guide pages, the index and the sitemap refresh at most this often (seconds). */
export const GUIDES_REVALIDATE_SECONDS = 300;

function sanitySettings() {
  const projectId = process.env['NEXT_PUBLIC_SANITY_PROJECT_ID']?.trim();
  const dataset = process.env['NEXT_PUBLIC_SANITY_DATASET']?.trim();
  if (!projectId || !dataset) return undefined;
  return {
    projectId,
    dataset,
    apiVersion: process.env['NEXT_PUBLIC_SANITY_API_VERSION']?.trim() || '2024-01-01',
  };
}

/**
 * Published guides from Sanity. Never throws: without settings, or when Sanity cannot be
 * reached, the repo guides are used; a document that does not fit is left out with a
 * warning naming its address and fields (no content, no personal data).
 */
export async function fetchSanityGuides(): Promise<readonly ParsedGuideDocument[]> {
  const settings = sanitySettings();
  if (!settings) return [];
  let rows: unknown;
  try {
    const client = createClient({
      ...settings,
      useCdn: true,
      // Public pages never show drafts.
      perspective: 'published',
      timeout: 8_000,
    });
    rows = await client.fetch(
      GUIDES_QUERY,
      {},
      {
        next: { revalidate: GUIDES_REVALIDATE_SECONDS, tags: ['sanity-guides'] },
      },
    );
  } catch (error) {
    console.warn(
      JSON.stringify({
        event: 'guides_sanity_unavailable',
        reason: error instanceof Error ? error.name : 'unknown',
      }),
    );
    return [];
  }
  if (!Array.isArray(rows)) return [];
  const documents: ParsedGuideDocument[] = [];
  for (const row of rows) {
    const result = parseGuideDocument(row);
    if (result.ok) documents.push(result.document);
    else
      console.warn(
        JSON.stringify({
          event: 'guides_sanity_document_skipped',
          slug: result.slug,
          fields: result.problems.slice(0, 10),
        }),
      );
  }
  return documents;
}

/** One library per request, shared by the page, its metadata and the sitemap. */
export const getGuideLibrary = cache(async (): Promise<GuideLibrary> =>
  buildGuideLibrary(await fetchSanityGuides()),
);
