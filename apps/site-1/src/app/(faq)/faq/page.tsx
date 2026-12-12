import { pageMetadata } from '@/lib/page-metadata';
import { publicRobots } from '@/lib/seo';
import type { Metadata } from 'next';
import { SkipLink } from '@canadian-plans/ui';
import { CpButton } from '@canadian-plans/ui/canadian-plans';
import { faqAssets, faqCopy, faqGroups } from '@content/faq';
import { siteChrome, siteFooter } from '@content/site-chrome';
import { buildFaqPageSchema, serializeFaqPageSchema } from '@/lib/faq-content';
import { Footer } from '@/components/shared/chrome';
import { SiteHeader } from '@/components/shared/site-header';
import {
  FaqEmptyState,
  FaqFilteredGroup,
  FaqSearchControls,
  FaqSearchProvider,
  FaqTopicNavigation,
} from '@/components/faq/interactive';

export const metadata: Metadata = pageMetadata('/faq', {
  title: faqCopy.title,
  description: faqCopy.description,
  robots: publicRobots('/faq'),
});

export default function FaqPage() {
  return (
    <FaqSearchProvider>
      <script
        id="faq-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeFaqPageSchema(buildFaqPageSchema(faqGroups)) }}
      />
      <SkipLink href="#faq-main" className="cp-faq-page-skip">
        {faqCopy.skip}
      </SkipLink>
      <SiteHeader
        planHref="/pre-arrival-sim#plans"
        content={{
          ...siteChrome,
          help: { ...siteChrome.help, href: '#faq-main' },
          promoLink: { ...siteChrome.promoLink, href: '/pre-arrival-sim#plans' },
        }}
      />
      <main id="faq-main" tabIndex={-1}>
        <section className="cp-faq-page-hero" aria-labelledby="faq-page-title">
          <div className="cp-figma-container cp-faq-page-hero-inner">
            <div className="cp-faq-page-introduction">
              <p className="cp-faq-page-eyebrow">{faqCopy.hero.eyebrow}</p>
              <h1 id="faq-page-title">{faqCopy.hero.title}</h1>
              <p className="cp-faq-page-intro">{faqCopy.hero.description}</p>
            </div>
            <FaqSearchControls />
          </div>
        </section>
        <div className="cp-figma-container cp-faq-page-content">
          <aside className="cp-faq-page-sidebar">
            <FaqTopicNavigation />
            <div className="cp-faq-page-guide-card">
              <p>{faqCopy.guides.description}</p>
              <a href={faqCopy.guides.href}>{faqCopy.guides.label}</a>
            </div>
          </aside>
          <div id="faq-results" tabIndex={-1}>
            {faqGroups.map((group, index) => (
              <FaqFilteredGroup key={group.id} group={group} initiallyOpen={index === 0} />
            ))}
            <FaqEmptyState />
          </div>
        </div>
        <section className="cp-faq-page-cta" aria-labelledby="faq-support-title">
          <div className="cp-figma-container cp-faq-page-cta-inner">
            <div>
              <h2 id="faq-support-title">{faqCopy.final.title}</h2>
              <p>{faqCopy.final.subtitle}</p>
            </div>
            <CpButton asChild scale="large">
              <a href={faqCopy.final.primary.href}>{faqCopy.final.primary.label}</a>
            </CpButton>
          </div>
        </section>
      </main>
      <Footer brand="Canadian Plans" content={siteFooter} assets={faqAssets} brandHref="/" />
    </FaqSearchProvider>
  );
}
