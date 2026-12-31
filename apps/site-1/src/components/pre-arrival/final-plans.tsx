import type { ReactNode } from 'react';
import { CpButton } from '@canadian-plans/ui/canadian-plans';
import { arrivalPlans } from '@content/pre-arrival';
import { preArrivalFinal as copy } from '@content/pre-arrival-final';
import { preArrivalLandingPage as page, preArrivalPlanGroups } from '@content/pre-arrival-landing';
import { preArrivalPlansPage } from '@content/pre-arrival-plans';
import { SectionHead } from '@/components/landing-kit/landing';
import { Tick } from '@/components/landing-kit/plan-cards';
import { PlanTabs } from '@/components/landing-kit/plan-tabs';

export function FinalPreArrivalPlans({
  content = copy.plans,
  afterLinks,
}: {
  content?: Pick<
    typeof copy.plans,
    'eyebrow' | 'title' | 'lead' | 'date' | 'action' | 'details'
  > & {
    readonly browseLabel?: string;
    readonly ordering?: typeof copy.plans.ordering;
  };
  afterLinks?: ReactNode;
} = {}) {
  const { action, details, date, browseLabel, eyebrow, title, lead, ordering } = content;
  const { groupLabels } = copy.plans;
  const catalogHref = `${preArrivalPlansPage.path}#plans`;
  const tabLabels = Object.fromEntries(
    Object.entries(groupLabels).map(([id, item]) => [
      id,
      <>
        <strong>{item.label}</strong> {item.context}
      </>,
    ]),
  );
  const cardPanels = Object.fromEntries(
    preArrivalPlanGroups.map((group) => [
      group.id,
      <ul className="cp-arrival-plans-grid" aria-label={group.title} key={group.id}>
        {group.cards.map((card) => {
          const plan = arrivalPlans.find((item) => item.id === card.id);
          if (!plan) return null;
          const unlimited = plan.features[0]?.includes('then unlimited');
          const badge =
            plan.badge ??
            (plan.id === 'preview-rogers-unlimited' ? copy.planCard.usaBadge : undefined);
          return (
            <li key={card.id} className="cp-arrival-plan" data-featured={card.featured}>
              <div className="cp-arrival-plan-carrier">
                <p>{plan.carrier.split(' · ')[0]}</p>
                {badge ? <span>{badge}</span> : null}
              </div>
              <div>
                <h3>{unlimited ? copy.planCard.unlimited : plan.allowance}</h3>
                <p>{unlimited ? card.includes[0] : copy.planCard.terms[group.id]}</p>
              </div>
              <p className="cp-arrival-plan-price">
                <strong>{plan.amount}</strong> {copy.planCard.currency}
                {plan.period}
              </p>
              <ul className="cp-arrival-plan-features">
                <li>
                  <Tick /> {copy.planCard.payment}
                </li>
                {(unlimited ? card.includes.slice(1) : card.includes).map((feature) => (
                  <li key={feature}>
                    <Tick /> {feature}
                  </li>
                ))}
              </ul>
              <div className="cp-arrival-plan-actions">
                <CpButton asChild tone={card.featured ? 'primary' : 'white'} scale="large">
                  <a
                    href={card.href}
                    aria-label={`${action} — ${plan.summaryName} ${plan.allowance}`}
                  >
                    {action}
                  </a>
                </CpButton>
                <a href={catalogHref}>
                  {details} <span aria-hidden="true">→</span>
                </a>
              </div>
            </li>
          );
        })}
      </ul>,
    ]),
  );
  return (
    <section
      id="plans"
      className="cp-arrival-section cp-arrival-final-plans"
      aria-labelledby="plans-title"
    >
      <div className="cp-figma-container cp-arrival-stack">
        <SectionHead id="plans" eyebrow={eyebrow} title={title} lead={lead} align="center" />
        {ordering ? (
          <p className="cp-arrival-note">
            {ordering.form} {ordering.physical}{' '}
            <a className="cp-arrival-link" href={ordering.advisor.href}>
              {ordering.advisor.label}
            </a>{' '}
            {ordering.confirmation}
          </p>
        ) : null}
        <PlanTabs
          groups={preArrivalPlanGroups}
          label={page.plans.cardsLabel}
          tabLabels={tabLabels}
          cardPanels={cardPanels}
          showDescription={false}
        />
        <p className="cp-arrival-note">{date}</p>
        <a className="cp-arrival-link" href={preArrivalPlansPage.path}>
          {browseLabel ?? copy.plans.catalogLabel}
        </a>
        {afterLinks}
      </div>
    </section>
  );
}
