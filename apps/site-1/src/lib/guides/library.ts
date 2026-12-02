import { guideArticles, guideList, type GuideArticle, type GuideListEntry } from '@content/guides';
import { guideCovers, type GuideCoverContent } from '@content/guide-covers';

/** An index card with its cover; the cover is looked up once, server side. */
export type GuideCard = GuideListEntry & { readonly cover?: GuideCoverContent };

/** Everything the guide pages, the guides index and the sitemap render. */
export interface GuideLibrary {
  readonly articles: readonly GuideArticle[];
  readonly cards: readonly GuideCard[];
  /** Cover by article slug or card id; a missing key shows the placeholder. */
  readonly covers: ReadonlyMap<string, GuideCoverContent>;
}

/** One Sanity document, parsed into what the site renders (`./sanity-parse.ts`). */
export type ParsedGuideDocument =
  | {
      readonly type: 'guide';
      readonly rank: number;
      readonly article: GuideArticle;
      readonly card: GuideListEntry;
      readonly cover?: GuideCoverContent;
    }
  | {
      readonly type: 'guideLink';
      readonly rank: number;
      readonly card: GuideListEntry;
      readonly cover?: GuideCoverContent;
    };

/** Position of a repo card on the index; Sanity documents copied from the repo keep it. */
export function repoRank(index: number): number {
  return (index + 1) * 10;
}

/**
 * The repo guides with Sanity on top (docs/superpowers/specs/2026-12-02-guides-in-sanity.md):
 * a Sanity document replaces the repo guide or card with the same slug, a new one is added,
 * and the index is ordered by rank, repo cards keeping their place. Repo guides without a
 * Sanity copy stay, so nothing disappears while the repo copies remain.
 */
export function buildGuideLibrary(sanity: readonly ParsedGuideDocument[] = []): GuideLibrary {
  const covers = new Map<string, GuideCoverContent>();
  for (const [id, cover] of Object.entries(guideCovers)) if (cover) covers.set(id, cover);

  const articles = new Map<string, GuideArticle>(
    guideArticles.map((article) => [article.slug, article]),
  );
  const cards = new Map<string, { rank: number; card: GuideListEntry }>(
    guideList.map((card, index) => [card.id, { rank: repoRank(index), card }]),
  );

  for (const doc of sanity) {
    if (doc.type === 'guide') articles.set(doc.article.slug, doc.article);
    cards.set(doc.card.id, { rank: doc.rank, card: doc.card });
    // A Sanity document without a cover shows the placeholder, not the repo image.
    if (doc.cover) covers.set(doc.card.id, doc.cover);
    else covers.delete(doc.card.id);
  }

  const ordered = [...cards.values()]
    .map((entry, position) => ({ ...entry, position }))
    .sort((a, b) => a.rank - b.rank || a.position - b.position)
    .map(({ card }) => {
      const cover = covers.get(card.id);
      return cover ? { ...card, cover } : card;
    });
  return { articles: [...articles.values()], cards: ordered, covers };
}

export function findGuideIn(library: GuideLibrary, slug: string): GuideArticle | undefined {
  return library.articles.find((article) => article.slug === slug);
}
