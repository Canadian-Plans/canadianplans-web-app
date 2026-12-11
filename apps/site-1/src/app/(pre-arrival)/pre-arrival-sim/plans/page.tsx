import {
  preArrivalLandingPage,
  preArrivalLandingShared,
  preArrivalPlanGroups,
} from '@content/pre-arrival-landing';
import { preArrivalComparison, preArrivalPlansPage as page } from '@content/pre-arrival-plans';
import { siteChrome, siteFooter } from '@content/site-chrome';
import { pageMetadata } from '@/lib/page-metadata';
import { publicRobots } from '@/lib/seo';
import { SiteHeader } from '@/components/shared/site-header';
import { Footer } from '@/components/shared/chrome';
import { PlanTabs } from '@/components/landing-kit/plan-tabs';
import { LandingFaqSection, PlanComparison, SectionHead } from '@/components/landing-kit/landing';

export const metadata = pageMetadata(page.path, {
  title: page.title,
  description: page.description,
  robots: publicRobots(page.path),
});

export default function PreArrivalPlansPage() {
  const shared = preArrivalLandingShared;
  return (
    <>
      <a href="#arrival-plans-main" className="cp-lp-skip">
        {shared.skip}
      </a>
      <SiteHeader content={siteChrome} planHref="#plans" promo={false} />
      <main id="arrival-plans-main" tabIndex={-1} className="cp-lp-main cp-lp-plan-detail">
        <section
          id="plans"
          className="cp-lp-section cp-lp-plans"
          aria-labelledby="arrival-plans-title"
        >
          <div className="cp-lp-inner">
            <div className="cp-lp-head" data-align="center">
              <p className="cp-lp-eyebrow">{page.eyebrow}</p>
              <h1 id="arrival-plans-title" className="cp-lp-h cp-lp-hero-title">
                {page.heading}
              </h1>
              <p className="cp-lp-lead">{page.description}</p>
            </div>
            <PlanTabs
              groups={preArrivalPlanGroups}
              label={preArrivalLandingPage.plans.cardsLabel}
              comparisons={Object.fromEntries(
                preArrivalPlanGroups.map((group) => [
                  group.id,
                  <PlanComparison key={group.id} table={preArrivalComparison(group)} />,
                ]),
              )}
            />
          </div>
        </section>
        <section className="cp-lp-section cp-lp-plan-options" aria-labelledby="plan-options-title">
          <div className="cp-lp-inner">
            <SectionHead
              id="plan-options"
              eyebrow={page.groupsLabel}
              title={page.groupsTitle}
              align="center"
            />
            <ul className="cp-lp-included-grid">
              {preArrivalPlanGroups.map((group) => (
                <li key={group.id} className="cp-lp-included-card">
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </li>
              ))}
            </ul>
            <a className="cp-lp-link" href={page.overviewLink.href}>
              {page.overviewLink.label}
            </a>
          </div>
        </section>
        <LandingFaqSection shared={shared} page={preArrivalLandingPage} />
        <div className="cp-lp-section cp-lp-plan-related">
          <nav className="cp-lp-inner cp-lp-related" aria-label={page.relatedTitle}>
            <strong>{page.relatedTitle}</strong>
            <ul>
              {page.relatedLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <Footer brand={siteChrome.brand} content={siteFooter} brandHref="/" />
    </>
  );
}
