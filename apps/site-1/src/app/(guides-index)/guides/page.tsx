import { pageMetadata } from '@/lib/page-metadata';
import { publicRobots } from '@/lib/seo';
import type { Metadata } from 'next';
import { SkipLink } from '@canadian-plans/ui';
import { CpButton } from '@canadian-plans/ui/canadian-plans';
import { guidesIndexAssets, guidesIndexCopy } from '@content/guides';
import { getGuideLibrary } from '@/lib/guides/sanity-source';
import { siteChrome, finalSiteFooter } from '@content/site-chrome';
import { Footer } from '@/components/shared/chrome';
import { SiteHeader } from '@/components/shared/site-header';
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
            <div className="cp-guides-questions-heading">
              <p>{guidesIndexCopy.peopleEyebrow}</p>
              <h2 id="guides-questions">{guidesIndexCopy.peopleHeading}</h2>
              <p>{guidesIndexCopy.peopleDescription}</p>
            </div>
            <ul>
              {guidesIndexCopy.questions.map((question) => (
                <li key={question.id}>
                  <a href={question.href}>{question.text}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="cp-container cp-guides-cta" aria-labelledby="guides-next-step">
          <div className="cp-guides-cta-panel">
            <div className="cp-guides-cta-copy">
              <p>{guidesIndexCopy.closing.eyebrow}</p>
              <h2 id="guides-next-step">{guidesIndexCopy.closing.title}</h2>
              <p>{guidesIndexCopy.closing.subtitle}</p>
            </div>
            <div className="cp-guides-cta-actions">
              <CpButton asChild tone="white">
                <a href={guidesIndexCopy.closing.primary.href}>
                  {guidesIndexCopy.closing.primary.label}
                  <span aria-hidden="true">{guidesIndexCopy.arrow}</span>
                </a>
              </CpButton>
              <CpButton asChild tone="outline-inverse">
                <a href={guidesIndexCopy.closing.secondary.href}>
                  {guidesIndexCopy.closing.secondary.label}
                  <span aria-hidden="true">{guidesIndexCopy.arrow}</span>
                </a>
              </CpButton>
            </div>
          </div>
        </section>
      </main>
      <Footer
        brand="Canadian Plans"
        content={finalSiteFooter}
        assets={guidesIndexAssets}
        brandHref="/"
      />
    </>
  );
}
