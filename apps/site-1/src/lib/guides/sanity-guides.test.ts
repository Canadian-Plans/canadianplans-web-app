import { describe, expect, it } from 'vitest';

import { schemaTypes } from '@canadian-plans/contracts/cms';
import { guideArticles, guideList } from '@content/guides';
import { guideCovers } from '@content/guide-covers';

import { buildGuideLibrary, findGuideIn, type ParsedGuideDocument } from './library';
import { repoGuidesToSanity, type SanityObject } from './sanity-export';
import { parseGuideDocument } from './sanity-parse';

const CDN = 'https://cdn.sanity.io/images/rzso02w8/production';

/** A plain object from untrusted JSON, without a type assertion. */
function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new Error('Expected an object');
  return Object.fromEntries(Object.entries(value));
}

/** Stands in for an uploaded cover: the import attaches the file, the query returns its URL. */
function coverToSanity(cover: { src: string; alt: string }): SanityObject {
  return { _type: 'image', alt: cover.alt, testSrc: cover.src };
}

/**
 * What `GUIDES_QUERY` returns for an imported document: the same fields, the slug as a
 * string and the cover resolved to its CDN file. JSON round trip as over the wire.
 */
function asQueried(doc: SanityObject): Record<string, unknown> {
  const { slug, cover, ...rest } = record(JSON.parse(JSON.stringify(doc)));
  const image = cover === undefined ? undefined : record(cover);
  return {
    ...rest,
    slug: record(slug)['current'],
    cover: image
      ? {
          alt: image['alt'],
          src: `${CDN}/${String(image['testSrc']).split('/').pop()}`,
          width: 1672,
          height: 941,
        }
      : null,
    // Fields the document lacks come back as null.
    href: rest['href'] ?? null,
    keywords: rest['keywords'] ?? null,
  };
}

function parsedRepo(): ParsedGuideDocument[] {
  return repoGuidesToSanity(coverToSanity).map((doc) => {
    const result = parseGuideDocument(asQueried(doc));
    if (!result.ok) throw new Error(`${result.slug}: ${result.problems.join(', ')}`);
    return result.document;
  });
}

describe('guides converted to Sanity and back', () => {
  it('give back every repo article unchanged', () => {
    const parsed = parsedRepo().flatMap((doc) => (doc.type === 'guide' ? [doc.article] : []));
    expect(parsed).toHaveLength(guideArticles.length);
    for (const article of guideArticles) {
      expect(parsed.find((doc) => doc.slug === article.slug)).toEqual(article);
    }
  });

  it('give back every index card unchanged and in order', () => {
    expect(parsedRepo().map((doc) => doc.card)).toEqual(guideList);
  });

  it('keep each cover, now served from the Sanity CDN', () => {
    for (const doc of parsedRepo()) {
      const repo = guideCovers[doc.card.id];
      if (!repo) expect(doc.cover).toBeUndefined();
      else expect(doc.cover).toEqual({ ...repo, src: `${CDN}/${repo.src.split('/').pop()}` });
    }
  });

  it('render the same library as the repo, apart from cover addresses', () => {
    const fromSanity = buildGuideLibrary(parsedRepo());
    const fromRepo = buildGuideLibrary();
    const withoutSrc = (library: typeof fromRepo) => ({
      articles: library.articles,
      cards: library.cards.map(({ cover, ...card }) => ({ ...card, coverAlt: cover?.alt })),
    });
    expect(withoutSrc(fromSanity)).toEqual(withoutSrc(fromRepo));
  });

  it('only use field and type names the Studio schema defines', () => {
    const known = new Map<string, Set<string>>();
    for (const type of schemaTypes) {
      const fields = 'fields' in type && Array.isArray(type.fields) ? type.fields : [];
      known.set(type.name, new Set(fields.map((field: { name: string }) => field.name)));
    }
    const unknown: string[] = [];
    const visit = (value: unknown, path: string) => {
      if (Array.isArray(value)) value.forEach((item, index) => visit(item, `${path}[${index}]`));
      else if (value && typeof value === 'object') {
        const fieldsOf = record(value);
        const type = typeof fieldsOf['_type'] === 'string' ? fieldsOf['_type'] : undefined;
        const fields = type ? known.get(type) : undefined;
        if (type && !['slug', 'image'].includes(type)) {
          if (!fields) unknown.push(`${path}: type ${type}`);
          for (const key of Object.keys(fieldsOf)) {
            if (!key.startsWith('_') && fields && !fields.has(key)) unknown.push(`${path}.${key}`);
          }
        }
        for (const [key, item] of Object.entries(fieldsOf)) visit(item, `${path}.${key}`);
      }
    };
    repoGuidesToSanity((cover) => ({ _type: 'image', alt: cover.alt })).forEach((doc, index) =>
      visit(doc, `doc${index}`),
    );
    expect(unknown).toEqual([]);
  });
});

describe('the guide library', () => {
  const [first] = parsedRepo();
  if (!first || first.type !== 'guide')
    throw new Error('The first repo card is expected to be a guide');

  it('is the repo guides when Sanity has nothing', () => {
    const library = buildGuideLibrary();
    expect(library.articles).toEqual(guideArticles);
    expect(library.cards.map(({ cover: _cover, ...card }) => card)).toEqual(guideList);
  });

  it('lets a Sanity document replace the repo guide of the same address', () => {
    const changed: ParsedGuideDocument = {
      ...first,
      article: { ...first.article, title: 'Changed in Sanity' },
    };
    const library = buildGuideLibrary([changed]);
    expect(findGuideIn(library, first.article.slug)?.title).toBe('Changed in Sanity');
    expect(library.articles).toHaveLength(guideArticles.length);
  });

  it('adds a new Sanity guide and orders the index by rank', () => {
    const added: ParsedGuideDocument = {
      ...first,
      rank: 15,
      article: { ...first.article, slug: 'new-guide' },
      card: { ...first.card, id: 'new-guide', href: '/guides/new-guide' },
    };
    const library = buildGuideLibrary([added]);
    expect(findGuideIn(library, 'new-guide')).toBeDefined();
    expect(library.cards.map((card) => card.id).slice(0, 3)).toEqual([
      guideList[0]?.id,
      'new-guide',
      guideList[1]?.id,
    ]);
  });

  it('shows the placeholder when the Sanity document has no cover', () => {
    const { cover: _cover, ...withoutCover } = first;
    const library = buildGuideLibrary([withoutCover]);
    expect(library.covers.has(first.card.id)).toBe(false);
    expect(library.cards[0]?.cover).toBeUndefined();
  });
});

describe('parseGuideDocument', () => {
  const [doc] = repoGuidesToSanity(coverToSanity);
  if (!doc) throw new Error('No repo guides');

  it('reports a document that does not fit by address and field, never by value', () => {
    const broken = { ...asQueried(doc), title: '', blocks: [{ _type: 'guideTip' }] };
    const result = parseGuideDocument(broken);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.slug).toBe(guideList[0]?.id);
    expect(result.problems).toEqual(expect.arrayContaining(['title', 'blocks.0.label']));
  });

  it('refuses a cover that is not on the Sanity CDN', () => {
    const queried = asQueried(doc);
    const result = parseGuideDocument({
      ...queried,
      cover: { ...record(queried['cover']), src: 'https://example.com/cover.png' },
    });
    expect(result.ok).toBe(false);
  });

  it('refuses a card that opens another site', () => {
    const link = repoGuidesToSanity(coverToSanity).find((item) => item['_type'] === 'guideLink');
    if (!link) throw new Error('No guide card for another page');
    expect(parseGuideDocument(asQueried(link)).ok).toBe(true);
    for (const href of ['//example.com', 'https://example.com', 'javascript:alert(1)']) {
      expect(parseGuideDocument({ ...asQueried(link), href }).ok).toBe(false);
    }
  });

  it('never trusts unknown block types', () => {
    const result = parseGuideDocument({
      ...asQueried(doc),
      blocks: [{ _type: 'html', html: '<script>' }],
    });
    expect(result.ok).toBe(false);
  });
});
