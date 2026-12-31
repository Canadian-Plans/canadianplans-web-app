import type { ReactNode } from 'react';
import { CpButton, CpFaqAccordion } from '@canadian-plans/ui/canadian-plans';
import type { LandingKitPage, LandingKitShared } from '@content/landing-kit';
import { Tick } from './plan-cards';
export { PlanCard, PlanCards, Tick } from './plan-cards';

export function SectionHead({
  id,
  eyebrow,
  title,
  lead,
  align = 'start',
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  align?: 'start' | 'center';
}) {
  return (
    <div className="cp-lp-head" data-align={align}>
      <p className="cp-lp-eyebrow">{eyebrow}</p>
      <h2 id={`${id}-title`} className="cp-lp-h cp-lp-title">
        {title}
      </h2>
      {lead ? <p className="cp-lp-lead">{lead}</p> : null}
    </div>
  );
}

/** The plans block: heading, the page's cards, the date and what every plan includes. */
export function ProvincePlans({ page, children }: { page: LandingKitPage; children: ReactNode }) {
  const p = page.plans;
  return (
    <section id="plans" className="cp-lp-section cp-lp-plans" aria-labelledby="plans-title">
      <div className="cp-lp-inner cp-lp-plans-block">
        <SectionHead id="plans" eyebrow={p.eyebrow} title={p.title} lead={p.lead} />
        {p.promo ? (
          <p className="cp-lp-promo">
            <strong>{p.promoLabel}</strong>
            <span>{p.promo}</span>
          </p>
        ) : null}
        {children}
        <p className="cp-lp-plans-date">{p.date}</p>
        <div className="cp-lp-includes">
          <strong>{p.includesTitle}</strong>
          <ul>
            {p.includes.map((item) => (
              <li key={item}>
                <Tick />
                {item}
              </li>
            ))}
          </ul>
        </div>
        {p.aside ? (
          <div className="cp-lp-aside-card">
            <div>
              <strong>{p.aside.title}</strong>
              <span>{p.aside.body}</span>
            </div>
            <CpButton asChild tone="outline">
              <a href={p.aside.action.href}>{p.aside.action.label}</a>
            </CpButton>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function LandingFaqSection({
  shared,
  page,
}: {
  shared: LandingKitShared;
  page: LandingKitPage;
}) {
  const f = shared.faqIntro;
  return (
    <section id={f.id} className="cp-lp-section cp-lp-faq" aria-labelledby={`${f.id}-title`}>
      <div className="cp-lp-inner cp-lp-faq-layout">
        <div className="cp-lp-faq-intro">
          <SectionHead id={f.id} eyebrow={f.eyebrow} title={f.title} lead={f.lead} />
          <div className="cp-lp-faq-help">
            <strong>{f.helpTitle}</strong>
            <span>{f.helpBody}</span>
            <CpButton asChild tone="primary">
              <a href={f.helpAction.href}>{f.helpAction.label}</a>
            </CpButton>
          </div>
        </div>
        <div className="cp-lp-faq-list">
          <CpFaqAccordion
            items={page.faq}
            name={`${shared.key}-faq`}
            defaultOpenId={page.faq[0]?.id}
            symbols={f.symbols}
          />
        </div>
      </div>
    </section>
  );
}
