import type { ReactNode } from 'react';
import { CpFeatureRow, type FaqItemContent } from '@canadian-plans/ui/canadian-plans';
import type { RedesignCategory } from '@content/home-redesign';
import { businessAudiences } from '@content/business-internet';
import { finalFrameHeroes } from '@content/final-frame-heroes';
import { FinalFrameCallout } from '@/components/shared/final-frame-callout';
import { FinalFrameHero } from '@/components/shared/final-frame-hero';
import type { CategoryPageContent } from '@content/category-redesign';
import { buildLandingSchema, serializeLandingSchema } from '@/lib/landing-schema';
import { siteBaseUrl } from '@/lib/seo';
import { RedesignFaqSection } from './faq';
import { CategorySupport, categoryAsset } from './support';

/**
 * Electric Blue category page template (14 October 2026). One composition for every
 * category: banner hero → quick answer → feature row → steps/cards → the page's own plan
 * block → optional extras → FAQ → CTA band. Category copy is shared with the homepage
 * explorer; the plan block keeps each page's existing behaviour and preview data.
 */
export function CategoryTemplate({
  category,
  page,
  faqItems,
  plans,
  afterPlans,
}: {
  category: RedesignCategory;
  page: CategoryPageContent;
  faqItems: readonly FaqItemContent[];
  /** The category's plan list / finder. Prices stay backend-authoritative. */
  plans: ReactNode;
  afterPlans?: ReactNode;
}) {
  // Same FAQPage + BreadcrumbList JSON-LD as the landing pages (SEO rewrite, 23 October 2026).
  const schema = buildLandingSchema(siteBaseUrl(), page.breadcrumb.items, faqItems);
  return (
    <main id={page.mainId} tabIndex={-1}>
      <script
        id={`${category.key}-schema`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeLandingSchema(schema) }}
      />
      {finalFrameHeroes['/business-internet'] ? (
        <FinalFrameHero
          copy={finalFrameHeroes['/business-internet']}
          media={categoryAsset(category.art)}
        />
      ) : null}
      <section className="cp-final-business-audiences" aria-labelledby="business-audiences-title">
        <div className="cp-figma-container">
          <p>{businessAudiences.eyebrow}</p>
          <h2 id="business-audiences-title">{businessAudiences.title}</h2>
          <p>{businessAudiences.description}</p>
          <ul>
            {businessAudiences.items.map((item) => (
              <li key={item.title}>
                <div className="cp-final-business-audience-image">{item.imageLabel}</div>
                <div className="cp-final-business-audience-copy">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {plans}
      <div className="cp-container cp-cat-page-intro">
        <CpFeatureRow
          art={categoryAsset(category.art)}
          title={category.feature.title}
          body={category.feature.body}
          headingLevel="h2"
        />
        <CategorySupport category={category} headingLevel="h2" />
      </div>
      {afterPlans}
      <RedesignFaqSection
        intro={page.faq}
        items={faqItems}
        name={`${category.key}-faq`}
        titleId={`${category.key}-faq-title`}
      />
      <div className="cp-container cp-cat-page-cta">
        <FinalFrameCallout
          content={{ ...category.cta, primary: { ...category.cta.primary, href: page.planHref } }}
        />
      </div>
    </main>
  );
}
