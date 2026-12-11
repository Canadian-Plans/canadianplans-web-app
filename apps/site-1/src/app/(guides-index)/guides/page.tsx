import { pageMetadata } from '@/lib/page-metadata';
import { publicRobots } from '@/lib/seo';
import type { Metadata } from 'next';
import { SkipLink } from '@canadian-plans/ui';
import { guidesIndexAssets, guidesIndexCopy } from '@content/guides';
import { getGuideLibrary } from '@/lib/guides/sanity-source';
import { siteChrome, siteFooter } from '@content/site-chrome';
import { Footer } from '@/components/shared/chrome';
import { SiteHeader } from '@/components/shared/site-header';
import { FinalFrameCallout } from '@/components/shared/final-frame-callout';
import { GuidesIndexList } from '@/components/guides-index/guide-list';
import { GuideIndexCard } from '@/components/guides-index/guide-card';
export const metadata: Metadata = pageMetadata('/guides', {
  title: guidesIndexCopy.title,
  description: guidesIndexCopy.description,
  robots: publicRobots('/guides'),
});
/** Guides come from Sanity, falling back to the repo (src/lib/guides); refreshed every 5 minutes. */
export const revalidate = 300;
export default async function GuidesPage() {
  const { cards } = await getGuideLibrary();
  const featured = cards.find((guide) => guide.featured);
  return (
    <>
      <SkipLink href="#guides-main" className="cp-guides-skip">
        {guidesIndexCopy.skip}
      </SkipLink>
      <SiteHeader
        planHref="/pre-arrival-sim#plans"
        content={{
          ...siteChrome,
          promoLink: { ...siteChrome.promoLink, href: '/pre-arrival-sim#plans' },
        }}
      />
      <main id="guides-main" tabIndex={-1}>
        <GuidesIndexList
          entries={cards}
          featured={featured ? <GuideIndexCard guide={featured} featured /> : null}
        />
        <section className="cp-guides-questions" aria-labelledby="guides-questions">
          <div className="cp-container">
            <h2 id="guides-questions">{guidesIndexCopy.peopleHeading}</h2>
            <ul>
              {guidesIndexCopy.questions.map((question) => (
                <li key={question.id}>
                  <a href={question.href}>
                    <span>{question.text}</span>
                    <span aria-hidden="true">{guidesIndexCopy.arrow}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <div className="cp-container cp-guides-cta">
          <FinalFrameCallout content={guidesIndexCopy.final} />
        </div>
      </main>
      <Footer
        brand="Canadian Plans"
        content={siteFooter}
        assets={guidesIndexAssets}
        brandHref="/"
      />
    </>
  );
}
