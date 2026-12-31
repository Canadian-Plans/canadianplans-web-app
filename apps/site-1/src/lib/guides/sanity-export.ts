import { GUIDE_BLOCK_TYPES } from '@canadian-plans/contracts/cms/guide-values';
import {
  guideArticles,
  guideList,
  type ArticleBlock,
  type GuideArticle,
  type GuideListEntry,
} from '@content/guides';
import { guideCovers, type GuideCoverContent } from '@content/guide-covers';

import { repoRank } from './library';

/**
 * Repo guides as Sanity documents, for the one-off import
 * (scripts/export-guides-to-sanity.ts) and for the round-trip test that proves the
 * imported documents render the same pages. Field names follow
 * packages/contracts/src/cms/guide-schema-types.ts.
 */

type SanityValue = string | number | boolean | SanityObject | readonly SanityValue[];
export interface SanityObject {
  readonly [key: string]: SanityValue | undefined;
}

/** What the import puts in a cover field; the caller decides how the file is attached. */
export type CoverToSanity = (cover: GuideCoverContent) => SanityObject;

/** Array items need a `_key` unique within their array. */
function keyed<T>(items: readonly T[], map: (item: T) => SanityObject): SanityObject[] {
  return items.map((item, index) => ({ _key: `k${index}`, ...map(item) }));
}

/** Drops `undefined` and `false` so absent optional fields stay absent after the import. */
function compact(value: Record<string, SanityValue | undefined>): SanityObject {
  return Object.fromEntries(
    Object.entries(value).filter(([, item]) => item !== undefined && item !== false),
  );
}

function blockToSanity(block: ArticleBlock): SanityObject {
  const _type = GUIDE_BLOCK_TYPES[block.kind];
  switch (block.kind) {
    case 'section':
      return compact({
        _type,
        id: block.id,
        title: block.title,
        text: block.text,
        mobileLines: block.mobileLines,
      });
    case 'checklist':
      return { _type, items: block.items };
    case 'comparison':
      return {
        _type,
        note: block.note,
        rows: keyed(block.rows, (row) => compact({ _type: 'guideComparisonRow', ...row })),
      };
    case 'table':
      return compact({
        _type,
        id: block.id,
        title: block.title,
        caption: block.caption,
        columns: block.columns,
        rows: keyed(block.rows, (row) => ({
          _type: 'guideTableRow',
          label: row.label,
          values: row.values,
        })),
        note: block.note,
        compact: block.compact,
      });
    case 'plan-cta':
      return compact({
        _type,
        eyebrow: block.eyebrow,
        text: block.text,
        label: block.label,
        href: block.href,
        mobileLines: block.mobileLines,
      });
    case 'devices':
      return { _type, items: keyed(block.items, (item) => ({ _type: 'guideDevice', ...item })) };
    case 'steps':
      return { _type, id: block.id, title: block.title, items: block.items };
    case 'tip':
      return { _type, label: block.label, text: block.text };
    case 'faq':
      return {
        _type,
        id: block.id,
        title: block.title,
        items: keyed(block.items, (item) => ({
          _type: 'guideFaqItem',
          id: item.id,
          question: item.question,
          answer: item.answer,
        })),
      };
  }
}

/** Card fields shared by both document types. */
function cardFields(card: GuideListEntry, rank: number) {
  return {
    topic: card.topic,
    cardDetail: card.detail,
    featured: card.featured,
    keywords: card.keywords,
    orderRank: rank,
  };
}

/** A card override is stored only where the card differs from the article. */
function override(card: string | undefined, article: string): string | undefined {
  return card === article ? undefined : card;
}

export function guideToSanity(
  article: GuideArticle,
  card: GuideListEntry,
  rank: number,
  cover: SanityObject | undefined,
): SanityObject {
  if (card.description === undefined) {
    throw new Error(`Guide card "${card.id}" has no description; the guide document requires one.`);
  }
  return compact({
    _type: 'guide',
    title: article.title,
    slug: { _type: 'slug', current: article.slug },
    heading: article.heading,
    breadcrumbTitle: article.breadcrumbTitle,
    category: article.category,
    description: article.description,
    updated: article.updated,
    updatedLabel: article.updatedLabel,
    readingLabel: article.readingLabel,
    imageCaption: article.imageCaption,
    cover,
    quickAnswer: article.quickAnswer,
    quickMobileLines: article.quickMobileLines,
    quickPoints: keyed(article.quickPoints, (point) => ({
      _type: 'guideQuickPoint',
      label: point.label,
      text: point.text,
    })),
    blocks: keyed(article.blocks, blockToSanity),
    sources: article.sources,
    related: article.related,
    ...cardFields(card, rank),
    cardTitle: override(card.title, article.title),
    cardCategory: override(card.category, article.category),
    cardCaption: override(card.caption, article.imageCaption),
    cardDescription: override(card.description, article.description),
  });
}

export function guideLinkToSanity(
  card: GuideListEntry,
  rank: number,
  cover: SanityObject | undefined,
): SanityObject {
  return compact({
    _type: 'guideLink',
    title: card.title,
    slug: { _type: 'slug', current: card.id },
    href: card.href,
    category: card.category,
    cardCaption: card.caption,
    description: card.description,
    cover,
    ...cardFields(card, rank),
  });
}

/** Every repo guide and card, in index order, as Sanity documents. */
export function repoGuidesToSanity(coverToSanity: CoverToSanity): SanityObject[] {
  const articles = new Map(guideArticles.map((article) => [article.slug, article]));
  const listed = new Set(guideList.map((card) => card.id));
  const unlisted = guideArticles.filter((article) => !listed.has(article.slug));
  if (unlisted.length > 0) {
    throw new Error(`Guides without an index card: ${unlisted.map((a) => a.slug).join(', ')}`);
  }
  return guideList.map((card, index) => {
    const repoCover = guideCovers[card.id];
    const cover = repoCover ? coverToSanity(repoCover) : undefined;
    const article = card.href === `/guides/${card.id}` ? articles.get(card.id) : undefined;
    return article
      ? guideToSanity(article, card, repoRank(index), cover)
      : guideLinkToSanity(card, repoRank(index), cover);
  });
}
