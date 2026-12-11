import type { ReactNode } from 'react';
import { CpBreadcrumb, CpButton, CpFaqAccordion } from '@canadian-plans/ui/canadian-plans';
import { finalFrameHeroes } from '@content/final-frame-heroes';
import { studentsLanding } from '@content/landing/students';
import { studentPlanCards, studentsFinal as copy } from '@content/students-final';
import { FinalFrameHero } from '@/components/shared/final-frame-hero';
import { FinalAudienceSteps } from '@/components/landing/final-audience-steps';
import { buildLandingSchema, serializeLandingSchema } from '@/lib/landing-schema';
import { siteBaseUrl } from '@/lib/seo';
import './final-page.css';
import { finalArtwork } from '@content/final-artwork';
import { FinalArt, FinalIcon } from '@/components/shared/final-art';

const hero = finalFrameHeroes[studentsLanding.path];

export function FinalStudentsPage() {
  if (!hero) throw new Error('Missing international students hero content');
  const schema = buildLandingSchema(siteBaseUrl(), copy.breadcrumb.items, copy.faq.items);

  return (
    <main id={studentsLanding.mainId} tabIndex={-1} className="cp-students-frame">
      <script
        id="landing-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeLandingSchema(schema) }}
      />
      <div className="cp-figma-container cp-students-crumb">
        <CpBreadcrumb {...copy.breadcrumb} />
      </div>
      <FinalFrameHero copy={hero} artwork={finalArtwork.studentTall} />
      <StudentPlans />
      <FinalAudienceSteps copy={copy.steps} />
      <section
        id="documents"
        className="cp-students-section cp-students-essentials"
        aria-labelledby="student-essentials-title"
      >
        <div className="cp-figma-container">
          <StudentHeading id="student-essentials-title" copy={copy.essentials} />
          <ul className="cp-students-essentials-grid">
            {copy.essentials.items.map(({ icon, title, description }) => (
              <li key={title}>
                <div className="cp-students-icon-slot" aria-hidden="true">
                  <FinalIcon asset={icon} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section
        id="compatibility"
        className="cp-students-compatibility"
        aria-labelledby="student-compatibility-title"
      >
        <div className="cp-figma-container">
          <div
            className="cp-students-compatibility-art cp-final-art-slot cp-final-art-inset"
            aria-hidden="true"
          >
            <FinalArt asset={finalArtwork.wifiDevices} sizes="320px" />
          </div>
          <div className="cp-students-compatibility-copy">
            <StudentHeading id="student-compatibility-title" copy={copy.compatibility} />
            <CpButton asChild>
              <a href={copy.compatibility.primary.href}>{copy.compatibility.primary.label}</a>
            </CpButton>
            <a className="cp-students-text-link" href={copy.compatibility.secondary.href}>
              {copy.compatibility.secondary.label}
            </a>
          </div>
        </div>
      </section>
      <section
        id="guide"
        className="cp-students-checklist"
        aria-labelledby="student-checklist-title"
      >
        <div className="cp-figma-container">
          <StudentHeading id="student-checklist-title" copy={copy.checklist} />
          <ol className="cp-students-checklist-grid">
            {copy.checklist.items.map(({ label, title, description }) => (
              <li key={title}>
                <p className="cp-students-kicker">{label}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <div className="cp-students-checklist-links">
            {copy.checklist.links.map(({ href, label }) => (
              <a className="cp-students-text-link" key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>
      <StudentFaq />
      <section className="cp-students-final" aria-labelledby="student-final-title">
        <div className="cp-figma-container">
          <div className="cp-students-final-panel">
            <StudentHeading id="student-final-title" copy={copy.final} />
            <div className="cp-students-final-actions">
              <CpButton asChild tone="white">
                <a href={copy.final.primary.href}>{copy.final.primary.label}</a>
              </CpButton>
              <CpButton asChild tone="white">
                <a href={copy.final.secondary.href}>{copy.final.secondary.label}</a>
              </CpButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function StudentHeading({
  id,
  copy: section,
}: {
  id: string;
  copy: { eyebrow: string; title: string; description: string };
}) {
  return (
    <header className="cp-students-section-heading">
      <p className="cp-students-kicker">{section.eyebrow}</p>
      <h2 id={id}>{section.title}</h2>
      <p>{section.description}</p>
    </header>
  );
}

function StudentPlans() {
  return (
    <section
      id="plans"
      className="cp-students-section cp-students-plans"
      aria-labelledby="student-plans-title"
    >
      <div className="cp-figma-container">
        <StudentHeading id="student-plans-title" copy={copy.plans} />
        <div className="cp-students-plan-grid">
          {studentPlanCards.map((plan) => (
            <article
              key={plan.id}
              className="cp-students-plan"
              data-featured={plan.popular || undefined}
            >
              <div className="cp-students-plan-brand">
                <span>{plan.brand}</span>
                {plan.badgeLabel ? <span>{plan.badgeLabel}</span> : null}
              </div>
              <header>
                <h3>{plan.name}</h3>
                <p>{plan.dataNote}</p>
              </header>
              <p className="cp-students-price">
                <strong>{plan.amount}</strong>
                <span>{copy.plans.priceTerm}</span>
              </p>
              <ul>
                <PlanFeature>{copy.plans.payment}</PlanFeature>
                {plan.features.map((feature) => (
                  <PlanFeature key={feature}>{feature.replace(/^✓\s*/u, '')}</PlanFeature>
                ))}
              </ul>
              <div className="cp-students-plan-actions">
                <CpButton asChild tone={plan.popular ? 'primary' : 'white'}>
                  <a href={plan.orderHref}>{copy.plans.action}</a>
                </CpButton>
                <a className="cp-students-text-link" href={copy.plans.details.href}>
                  {copy.plans.details.label}
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="cp-students-plan-notes">
          <p>{copy.plans.note}</p>
          <a className="cp-students-text-link" href={copy.plans.inCanada.href}>
            {copy.plans.inCanada.label}
          </a>
          <a className="cp-students-text-link" href={copy.plans.compare.href}>
            {copy.plans.compare.label}
          </a>
        </div>
      </div>
    </section>
  );
}

function PlanFeature({ children }: { children: ReactNode }) {
  return (
    <li>
      <span aria-hidden="true">✓</span>
      {children}
    </li>
  );
}

function StudentFaq() {
  return (
    <section
      id="faq"
      className="cp-students-section cp-students-faq"
      aria-labelledby="student-faq-title"
    >
      <div className="cp-figma-container">
        <div>
          <StudentHeading id="student-faq-title" copy={copy.faq} />
          <aside className="cp-students-faq-help">
            <h3>{copy.faq.helpTitle}</h3>
            <p>{copy.faq.helpBody}</p>
            <CpButton asChild>
              <a href={copy.faq.helpAction.href}>{copy.faq.helpAction.label}</a>
            </CpButton>
          </aside>
        </div>
        <CpFaqAccordion
          name="students-faq"
          items={copy.faq.items}
          defaultOpenIds={copy.faq.items.map(({ id }) => id)}
          symbols={copy.faq.symbols}
        />
      </div>
    </section>
  );
}
