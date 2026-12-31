# Guides in Sanity

Owner decision, 2 December 2026: move every guide (articles, index cards and covers)
into the site's Sanity project so guides can be written and changed in the Studio at
`/studio` without a code change.

## What moves

- **`guide`** documents: the 19 articles at `/guides/<slug>`. Every field of
  `GuideArticle` (`content/guide-shared.ts`) except the author and reviewer, which stay
  the team credit in code (owner decision 22 Oct 2026, SEC-18). The article body is an
  array of nine block types, one per `ArticleBlock` kind, so the pages render exactly as
  now. The index card is part of the same document: topic, keywords, featured, the card
  line (`cardDetail`) and optional card overrides for title, category, caption and
  description.
- **`guideLink`** documents: index cards that open another page (the eight audience and
  city pages such as `/pre-arrival-sim/students`).
- **Covers**: an image field with alternative text on both types. Images are served from
  the Sanity CDN through `next/image`.
- **Order** of the index: `orderRank`, ascending.

The Studio schema lives with the other shared types in
`packages/contracts/src/cms/guide-schema-types.ts`.

## How the site reads them

`src/lib/guides/` builds a guide library: the repo guides, with any valid Sanity
document replacing the repo guide of the same slug and new Sanity guides added.

- Sanity not configured, unreachable or erroring: the repo guides, unchanged.
- An invalid Sanity document: skipped with a warning naming its slug; the repo copy of
  that slug, if any, is shown.
- Published documents only (`perspective: 'published'`), never drafts.
- Pages and the sitemap refresh every 5 minutes (`revalidate = 300`). A Sanity webhook
  for instant refresh can follow.

While the repo copies remain, deleting a guide in Sanity brings its repo copy back.
Removing the repo copies is a follow-up once the Sanity copies are confirmed live.

## Proof that the pages do not change

- Round-trip test: every repo guide and card converted to a Sanity document and parsed
  back equals the original (`src/lib/guides/*.test.ts`).
- The same converter writes the import file, so the imported documents are those the
  test checked.
- After the import, every guide page and the index rendered from Sanity are compared
  with the repo rendering.

## Imported 2 December 2026

`scripts/export-guides-to-sanity.ts` wrote 27 documents (19 `guide`, 8 `guideLink`),
imported with `sanity dataset import` into `production` together with the 16 covers.
Built once with the repo guides and once with Sanity, all 19 guide pages and `/guides`
gave the same HTML and structured data, apart from cover addresses and one cover whose
real height is 940 px (the repo declared 941).

## Owner steps

1. Vercel (storefront project): `NEXT_PUBLIC_SANITY_PROJECT_ID=rzso02w8`,
   `NEXT_PUBLIC_SANITY_DATASET=production`, then redeploy.
2. Sanity CORS origin `https://canadianplans.com` with credentials, for the Studio.
3. Studio editors sign in with their Sanity account.

## Follow-ups

- Remove the repo copies once the Sanity guides are confirmed live, so a guide deleted
  in Sanity stays deleted.
- A Sanity webhook to refresh a guide as soon as it is published, instead of within
  5 minutes.
