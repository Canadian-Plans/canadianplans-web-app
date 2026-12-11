import { z } from 'zod';

import { GUIDE_TOPIC_VALUES } from '@canadian-plans/contracts/cms/guide-values';
import type { ArticleBlock, GuideArticle, GuideListEntry } from '@content/guides';
import { teamAuthor, teamReviewer } from '@content/guide-shared';

import type { ParsedGuideDocument } from './library';

/**
 * Turns the result of `GUIDES_QUERY` (./sanity-source.ts) into what the guide pages render.
 * Anything Sanity sends is untrusted: a document that does not fit is reported and left
 * out, and the repo copy of its slug is shown instead.
 */

/** Published guides and cards; covers are resolved to their CDN URL and size. */
export const GUIDES_QUERY = /* groq */ `*[_type in ["guide", "guideLink"] && defined(slug.current)] | order(orderRank asc) {
  _type,
  "slug": slug.current,
  orderRank,
  title,
  heading,
  href,
  breadcrumbTitle,
  category,
  description,
  updated,
  updatedLabel,
  readingLabel,
  imageCaption,
  quickAnswer,
  quickMobileLines,
  quickPoints[]{ label, text },
  blocks,
  sources,
  related,
  topic,
  keywords,
  featured,
  cardDetail,
  cardTitle,
  cardCategory,
  cardCaption,
  cardDescription,
  "cover": select(defined(cover.asset) => {
    "alt": cover.alt,
    "src": cover.asset->url,
    "width": cover.asset->metadata.dimensions.width,
    "height": cover.asset->metadata.dimensions.height
  })
}`;

/** Non-blank; kept exactly as written so pages render the text unchanged. */
const text = z.string().refine((value) => value.trim().length > 0, 'Required');
const anchor = z.string().regex(/^[a-z0-9-]+$/);
const lines = z.array(text).min(1).optional();
const sitePath = z.string().regex(/^\/(?!\/)\S*$/);

/** GROQ answers `null` for a missing field; the site's types use an absent key. */
function withoutNulls(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(withoutNulls);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, item]) => item !== null)
        .map(([key, item]) => [key, withoutNulls(item)]),
    );
  }
  return value;
}

/** `true`, else absent, as in the repo content. */
const flag = z
  .boolean()
  .optional()
  .transform((value) => (value ? true : undefined));

const blockSchema = z.discriminatedUnion('_type', [
  z
    .object({
      _type: z.literal('guideSection'),
      id: anchor,
      title: text,
      text: text.optional(),
      mobileLines: lines,
    })
    .transform(({ _type, ...block }) => ({ kind: 'section' as const, ...block })),
  z
    .object({ _type: z.literal('guideChecklist'), items: z.array(text).min(1) })
    .transform(({ _type, ...block }) => ({ kind: 'checklist' as const, ...block })),
  z
    .object({
      _type: z.literal('guideComparison'),
      rows: z
        .array(
          z.object({
            id: anchor,
            name: text,
            data: text,
            price: text,
            storePrice: text.optional(),
            detail: text.optional(),
            bestFor: text,
            desktopBestForLines: lines,
            mobileDescription: text,
            popular: flag,
          }),
        )
        .min(1),
      note: text,
    })
    .transform(({ _type, ...block }) => ({ kind: 'comparison' as const, ...block })),
  z
    .object({
      _type: z.literal('guideTable'),
      id: anchor,
      title: text,
      caption: text,
      columns: z.array(text).min(2),
      rows: z.array(z.object({ label: text, values: z.array(text).min(1) })).min(1),
      note: text,
      compact: flag,
    })
    .transform(({ _type, ...block }) => ({ kind: 'table' as const, ...block })),
  z
    .object({
      _type: z.literal('guidePlanCta'),
      eyebrow: text,
      text,
      label: text,
      href: sitePath.optional(),
      mobileLines: lines,
    })
    .transform(({ _type, ...block }) => ({ kind: 'plan-cta' as const, ...block })),
  z
    .object({
      _type: z.literal('guideDevices'),
      items: z.array(z.object({ id: anchor, title: text, text, caption: text })).min(1),
    })
    .transform(({ _type, ...block }) => ({ kind: 'devices' as const, ...block })),
  z
    .object({
      _type: z.literal('guideSteps'),
      id: anchor,
      title: text,
      items: z.array(text).min(1),
    })
    .transform(({ _type, ...block }) => ({ kind: 'steps' as const, ...block })),
  z
    .object({ _type: z.literal('guideTip'), label: text, text })
    .transform(({ _type, ...block }) => ({ kind: 'tip' as const, ...block })),
  z
    .object({
      _type: z.literal('guideFaq'),
      id: anchor,
      title: text,
      items: z.array(z.object({ id: anchor, question: text, answer: text })).min(1),
    })
    .transform(({ _type, ...block }) => ({ kind: 'faq' as const, ...block })),
]);

const coverSchema = z
  .object({
    alt: text,
    src: z.url({ protocol: /^https$/, hostname: /^cdn\.sanity\.io$/ }),
    width: z.int().positive(),
    height: z.int().positive(),
  })
  .optional();

const cardBase = {
  slug: anchor,
  orderRank: z.number().int().min(0),
  title: text,
  category: text,
  topic: z.enum(GUIDE_TOPIC_VALUES),
  keywords: z.array(text).min(1).optional(),
  featured: flag,
  cardDetail: text,
  cover: coverSchema,
};

const guideSchema = z.object({
  _type: z.literal('guide'),
  ...cardBase,
  heading: text.optional(),
  breadcrumbTitle: text,
  description: text,
  updated: z.iso.date(),
  updatedLabel: text,
  readingLabel: text,
  imageCaption: text,
  quickAnswer: text,
  quickMobileLines: lines,
  quickPoints: z.array(z.object({ label: text, text })).min(1),
  blocks: z.array(blockSchema).min(1),
  sources: text,
  related: z.array(anchor).min(1).optional(),
  cardTitle: text.optional(),
  cardCategory: text.optional(),
  cardCaption: text.optional(),
  cardDescription: text.optional(),
});

const guideLinkSchema = z.object({
  _type: z.literal('guideLink'),
  ...cardBase,
  href: sitePath,
  cardCaption: text,
  description: text.optional(),
});

const documentSchema = z.discriminatedUnion('_type', [guideSchema, guideLinkSchema]);

export type GuideParseResult =
  | { readonly ok: true; readonly document: ParsedGuideDocument }
  | { readonly ok: false; readonly slug: string; readonly problems: readonly string[] };

/** Parses one query row. Problems name field paths only, never field values. */
export function parseGuideDocument(raw: unknown): GuideParseResult {
  const value = withoutNulls(raw);
  const parsed = documentSchema.safeParse(value);
  if (!parsed.success) {
    const slug =
      value && typeof value === 'object' && 'slug' in value && typeof value.slug === 'string'
        ? value.slug
        : '(no address)';
    return {
      ok: false,
      slug,
      problems: parsed.error.issues.map((issue) => issue.path.join('.') || '(document)'),
    };
  }
  const doc = parsed.data;
  if (doc._type === 'guideLink') {
    const card: GuideListEntry = {
      id: doc.slug,
      previewOnly: true,
      topic: doc.topic,
      category: doc.category,
      title: doc.title,
      detail: doc.cardDetail,
      caption: doc.cardCaption,
      href: doc.href,
      featured: doc.featured,
      description: doc.description,
      keywords: doc.keywords,
    };
    return {
      ok: true,
      document: { type: 'guideLink', rank: doc.orderRank, card, cover: doc.cover },
    };
  }
  const blocks: readonly ArticleBlock[] = doc.blocks;
  const article: GuideArticle = {
    previewOnly: true,
    slug: doc.slug,
    title: doc.title,
    heading: doc.heading,
    breadcrumbTitle: doc.breadcrumbTitle,
    category: doc.category,
    description: doc.description,
    author: teamAuthor,
    reviewer: teamReviewer,
    updated: doc.updated,
    updatedLabel: doc.updatedLabel,
    readingLabel: doc.readingLabel,
    imageCaption: doc.imageCaption,
    quickAnswer: doc.quickAnswer,
    quickMobileLines: doc.quickMobileLines,
    quickPoints: doc.quickPoints,
    blocks,
    sources: doc.sources,
    related: doc.related,
  };
  const card: GuideListEntry = {
    id: doc.slug,
    previewOnly: true,
    topic: doc.topic,
    category: doc.cardCategory ?? doc.category,
    title: doc.cardTitle ?? doc.title,
    detail: doc.cardDetail,
    caption: doc.cardCaption ?? doc.imageCaption,
    href: `/guides/${doc.slug}`,
    featured: doc.featured,
    description: doc.cardDescription ?? doc.description,
    keywords: doc.keywords,
  };
  return {
    ok: true,
    document: { type: 'guide', rank: doc.orderRank, article, card, cover: doc.cover },
  };
}
