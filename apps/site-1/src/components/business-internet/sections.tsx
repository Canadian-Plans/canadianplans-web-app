import type { ReactNode } from 'react';
import { CpButton, CpFaqAccordion, type FaqItemContent } from '@canadian-plans/ui/canadian-plans';
import type { RedesignCategory } from '@content/home-redesign';
import {
  businessAdvisor,
  businessAudiences,
  businessCallout,
  businessFaqIntro,
  businessFeatures,
  businessProcess,
} from '@content/business-internet';
import { finalFrameHeroes } from '@content/final-frame-heroes';
import { FinalFrameHero } from '@/components/shared/final-frame-hero';
import type { CategoryPageContent } from '@content/category-redesign';
import { buildLandingSchema, serializeLandingSchema } from '@/lib/landing-schema';
import { siteBaseUrl } from '@/lib/seo';
import { finalArtwork, finalIcons } from '@content/final-artwork';
import { FinalArt, FinalIcon } from '@/components/shared/final-art';

function BusinessSectionHeading({
  id,
  title,
  description,
  eyebrow,
}: {
  id: string;
  title: string;
  description: string;
  eyebrow?: string;
}) {
  return (
    <div className="cp-final-business-section-heading">
      {eyebrow ? <p className="cp-final-business-eyebrow">{eyebrow}</p> : null}
      <h2 id={id}>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export function BusinessInternetSections({
  category,
  page,
  faqItems,
  plans,
}: {
  category: RedesignCategory;
  page: CategoryPageContent;
  faqItems: readonly FaqItemContent[];
  plans: ReactNode;
}) {
  const schema = buildLandingSchema(siteBaseUrl(), page.breadcrumb.items, faqItems);
  const hero = finalFrameHeroes['/business-internet'];
  return (
    <main id={page.mainId} tabIndex={-1}>
      <script
        id={`${category.key}-schema`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeLandingSchema(schema) }}
      />
      {hero ? <FinalFrameHero copy={hero} artwork={finalArtwork.business} /> : null}
      <section className="cp-final-business-audiences" aria-labelledby="business-audiences-title">
        <div className="cp-figma-container">
          <BusinessSectionHeading id="business-audiences-title" {...businessAudiences} />
          <ul className="cp-final-business-cards">
            {businessAudiences.items.map((item) => (
              <li key={item.title}>
                <div
                  className="cp-final-business-audience-image cp-final-art-slot"
                  aria-hidden="true"
                >
                  <FinalArt
                    asset={finalArtwork[item.art]}
                    sizes="(max-width: 768px) 100vw, 380px"
                  />
                </div>
                <div className="cp-final-business-audience-copy">
                  <p className="cp-final-business-eyebrow">{item.label}</p>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {plans}
      <section className="cp-final-business-features" aria-labelledby="business-features-title">
        <div className="cp-figma-container">
          <BusinessSectionHeading id="business-features-title" {...businessFeatures} />
          <ul className="cp-final-business-cards">
            {businessFeatures.items.map((item) => (
              <li key={item.title}>
                <span className="cp-final-business-feature-icon" aria-hidden="true">
                  <FinalIcon asset={finalIcons[item.icon]} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section
        className="cp-figma-container cp-final-business-process"
        aria-labelledby="business-process-title"
      >
        <BusinessSectionHeading id="business-process-title" {...businessProcess} />
        <ol className="cp-final-business-cards">
          {businessProcess.items.map((item, index) => (
            <li key={item.title}>
              <div className="cp-final-business-step" aria-hidden="true">
                <span>{businessProcess.step}</span>
                <span>{index + 1}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section
        id="faq"
        className="cp-figma-container cp-final-business-faq"
        aria-labelledby="business-faq-title"
      >
        <div className="cp-final-business-intro">
          <p className="cp-final-business-eyebrow">{businessFaqIntro.eyebrow}</p>
          <h2 id="business-faq-title">{businessFaqIntro.title}</h2>
          <p>{businessFaqIntro.description}</p>
          <div className="cp-final-business-help">
            <strong>{businessFaqIntro.helpTitle}</strong>
            <p>{businessFaqIntro.helpBody}</p>
            <CpButton asChild>
              <a href={businessAdvisor.href}>{businessAdvisor.label}</a>
            </CpButton>
          </div>
        </div>
        <CpFaqAccordion
          name="business-faq"
          items={faqItems}
          defaultOpenIds={faqItems.map((item) => item.id)}
          symbols={businessFaqIntro.symbols}
        />
      </section>
      <section
        className="cp-figma-container cp-final-business-cta"
        aria-labelledby="business-cta-title"
      >
        <div className="cp-final-business-cta-box">
          <div className="cp-final-business-cta-copy">
            <p className="cp-final-business-eyebrow">{businessCallout.eyebrow}</p>
            <h2 id="business-cta-title">
              {businessCallout.title[0]} <br />
              {businessCallout.title[1]}
            </h2>
            <p>{businessCallout.description}</p>
          </div>
          <div className="cp-final-business-cta-actions">
            <CpButton asChild tone="white">
              <a href={businessCallout.primary.href}>
                {businessCallout.primary.label}
                <span aria-hidden="true">→</span>
              </a>
            </CpButton>
            <CpButton asChild tone="white">
              <a href={businessCallout.secondary.href}>
                {businessCallout.secondary.label}
                <span aria-hidden="true">→</span>
              </a>
            </CpButton>
          </div>
        </div>
      </section>
    </main>
  );
}
