import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));
const fetchMock = vi.fn();
const createClientMock = vi.fn(() => ({ fetch: fetchMock }));
vi.mock('@sanity/client', () => ({ createClient: createClientMock }));

const { fetchSanityGuides } = await import('./sanity-source');
const { repoGuidesToSanity } = await import('./sanity-export');

/** One repo guide as the query returns it, without a cover. */
function queriedGuide(): Record<string, unknown> {
  const [doc] = repoGuidesToSanity(() => ({ _type: 'image' }));
  if (!doc) throw new Error('No repo guides');
  const copy: unknown = JSON.parse(JSON.stringify(doc));
  if (!copy || typeof copy !== 'object') throw new Error('Expected an object');
  const { slug, cover: _cover, ...rest } = Object.fromEntries(Object.entries(copy));
  const current =
    slug && typeof slug === 'object'
      ? Object.fromEntries(Object.entries(slug))['current']
      : undefined;
  return { ...rest, slug: current, cover: null };
}

describe('fetchSanityGuides', () => {
  let warn: ReturnType<typeof vi.spyOn>;
  beforeEach(() => {
    warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    vi.stubEnv('NEXT_PUBLIC_SANITY_PROJECT_ID', 'rzso02w8');
    vi.stubEnv('NEXT_PUBLIC_SANITY_DATASET', 'production');
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    fetchMock.mockReset();
    createClientMock.mockClear();
    warn.mockRestore();
  });

  it('asks nothing of Sanity when it is not configured', async () => {
    vi.stubEnv('NEXT_PUBLIC_SANITY_PROJECT_ID', '');
    await expect(fetchSanityGuides()).resolves.toEqual([]);
    expect(createClientMock).not.toHaveBeenCalled();
  });

  it('reads published documents only, cached for five minutes', async () => {
    fetchMock.mockResolvedValue([queriedGuide()]);
    const docs = await fetchSanityGuides();
    expect(docs).toHaveLength(1);
    expect(createClientMock).toHaveBeenCalledWith(
      expect.objectContaining({
        projectId: 'rzso02w8',
        dataset: 'production',
        perspective: 'published',
      }),
    );
    expect(fetchMock).toHaveBeenCalledWith(
      expect.any(String),
      {},
      {
        next: { revalidate: 300, tags: ['sanity-guides'] },
      },
    );
  });

  it('falls back to the repo guides when Sanity cannot be reached', async () => {
    fetchMock.mockRejectedValue(new TypeError('fetch failed'));
    await expect(fetchSanityGuides()).resolves.toEqual([]);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('guides_sanity_unavailable'));
  });

  it('skips a document that does not fit, naming its address and fields but no content', async () => {
    const broken: Record<string, unknown> = { ...queriedGuide(), quickAnswer: '', title: '   ' };
    fetchMock.mockResolvedValue([broken, queriedGuide()]);
    const docs = await fetchSanityGuides();
    expect(docs).toHaveLength(1);
    const [message] = warn.mock.calls.at(-1) ?? [];
    expect(JSON.parse(String(message))).toEqual({
      event: 'guides_sanity_document_skipped',
      slug: broken['slug'],
      fields: expect.arrayContaining(['title', 'quickAnswer']),
    });
  });

  it('ignores an answer that is not a list', async () => {
    fetchMock.mockResolvedValue({ unexpected: true });
    await expect(fetchSanityGuides()).resolves.toEqual([]);
  });
});
