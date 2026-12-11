import { CpButton, CpFaqAccordion } from '@canadian-plans/ui/canadian-plans';
import { preArrivalLandingShared as shared } from '@content/pre-arrival-landing';
import { preArrivalPlansPage as page } from '@content/pre-arrival-plans';
import { finalSiteFooter, siteChrome } from '@content/site-chrome';
import { Footer } from '@/components/shared/chrome';
import { SiteHeader } from '@/components/shared/site-header';
import { pageMetadata } from '@/lib/page-metadata';
import { publicRobots } from '@/lib/seo';
import { PlanSelection } from './catalog';
import './catalog.css';

export const metadata = pageMetadata(page.path, {
  title: page.title,
  description: page.description,
  robots: publicRobots(page.path),
});

export default function PreArrivalPlansPage() {
  return (
    <>
      <a href="#arrival-plans-main" className="cp-lp-skip">
        {shared.skip}
      </a>
      <SiteHeader content={siteChrome} planHref="#plans" promo={false} />
      <main id="arrival-plans-main" tabIndex={-1} className="cp-catalog">
        <PlanSelection />
        <section className="cp-catalog-faq" aria-labelledby="catalog-faq">
          <div className="cp-figma-container">
            <div className="cp-catalog-faq-intro">
              <p className="cp-catalog-eyebrow">{page.faq.eyebrow}</p>
              <h2 id="catalog-faq">{page.faq.title}</h2>
              <p>{page.faq.lead}</p>
              <div className="cp-catalog-faq-help">
                <h3>{page.faq.help.title}</h3>
                <p>{page.faq.help.description}</p>
                <CpButton asChild>
                  <a href={page.faq.help.href}>{page.faq.help.action}</a>
                </CpButton>
              </div>
            </div>
            <CpFaqAccordion
              items={page.faq.items}
              name="catalog-faq"
              defaultOpenId={page.faq.items[0].id}
              symbols={{ expand: '+', collapse: '−' }}
            />
          </div>
        </section>
        <section className="cp-catalog-related" aria-labelledby="catalog-related">
          <div className="cp-figma-container">
            <h2 id="catalog-related">{page.relatedTitle}</h2>
            <ul>
              {page.relatedLinks.map((link) => (
                <li key={link.href}>
                  <CpButton asChild tone="white">
                    <a href={link.href}>{link.label}</a>
                  </CpButton>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer brand={siteChrome.brand} content={finalSiteFooter} brandHref="/" />
    </>
  );
}
