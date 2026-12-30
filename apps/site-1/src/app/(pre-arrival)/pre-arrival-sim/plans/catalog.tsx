'use client';

import { useState, type KeyboardEvent } from 'react';
import { CpButton } from '@canadian-plans/ui/canadian-plans';
import {
  catalogPlans,
  preArrivalPlansPage as copy,
  type CatalogPlanGroup,
} from '@content/pre-arrival-plans';
import { preArrivalLandingPage } from '@content/pre-arrival-landing';
import { Tick } from '@/components/landing-kit/plan-cards';
import { finalArtwork } from '@content/final-artwork';
import { FinalArt } from '@/components/shared/final-art';

const groups = ['monthly', 'prepaid'] as const;

function plansFor(kind: CatalogPlanGroup) {
  return catalogPlans.find((group) => group.id === kind)?.cards ?? [];
}

function PlanSwitch({
  id,
  kind,
  setKind,
  compact = false,
}: {
  id: string;
  kind: CatalogPlanGroup;
  setKind: (kind: CatalogPlanGroup) => void;
  compact?: boolean;
}) {
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === 'Home'
        ? 'monthly'
        : event.key === 'End'
          ? 'prepaid'
          : kind === 'monthly'
            ? 'prepaid'
            : 'monthly';
    setKind(next);
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-plan-group="${next}"]`)?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={compact ? copy.comparison.title : preArrivalLandingPage.plans.cardsLabel}
      className="cp-catalog-switch"
      data-compact={compact}
      onKeyDown={onKeyDown}
    >
      {groups.map((group) => (
        <button
          key={group}
          id={`${id}-${group}`}
          type="button"
          role="tab"
          tabIndex={group === kind ? 0 : -1}
          aria-selected={group === kind}
          aria-controls={`${id}-panel`}
          data-plan-group={group}
          onClick={() => setKind(group)}
        >
          <strong>{copy.labels[group].label}</strong>
          {compact ? null : <span>{copy.labels[group].context}</span>}
        </button>
      ))}
    </div>
  );
}

function PlanCards({ kind, onDetails }: { kind: CatalogPlanGroup; onDetails: () => void }) {
  const label = copy.planCard;
  return (
    <ul className="cp-catalog-cards">
      {plansFor(kind).map((card) => (
        <li className="cp-catalog-card" key={card.id} data-featured={!!card.featured}>
          <div className="cp-catalog-carrier">
            <p>{card.carrier}</p>
            {card.tag ? <span>{card.tag}</span> : null}
          </div>
          <div className="cp-catalog-offer">
            <h3>{card.unlimited ? label.unlimited : card.name}</h3>
            <p>{card.unlimited ? card.includes[0] : label.terms[kind]}</p>
          </div>
          <div className="cp-catalog-price">
            <strong>
              {card.currency}
              {card.price}
            </strong>
            <span>
              {label.currency}
              {card.period}
              {label.tax}
            </span>
          </div>
          <ul className="cp-catalog-features">
            <li>
              <Tick />
              {label.payment}
            </li>
            {(card.unlimited ? card.includes.slice(1) : card.includes).map((feature) => (
              <li key={feature}>
                <Tick />
                {feature}
              </li>
            ))}
          </ul>
          <div className="cp-catalog-card-actions">
            <CpButton asChild tone={card.featured ? 'primary' : 'white'}>
              <a
                href={card.href}
                aria-label={`${label.action} — ${card.carrier} ${card.name} ${card.period}`}
              >
                {label.action}
              </a>
            </CpButton>
            <a href="#compare-plans" onClick={onDetails}>
              {label.details} <span aria-hidden="true">→</span>
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}

function CompareTable({ kind }: { kind: CatalogPlanGroup }) {
  const comparison = copy.comparison;
  const cards = plansFor(kind);
  const rows = [
    { label: comparison.data, values: cards.map((card) => card.name) },
    {
      label: comparison.reduced,
      values: cards.map((card) => (card.reduced ? comparison.limited : comparison.unknown)),
    },
    ...(
      [
        [comparison.calls, 'calls'],
        [comparison.usa, 'usa'],
        [comparison.hotspot, 'hotspot'],
      ] as const
    ).map(([label, feature]) => ({
      label,
      values: cards.map((card) => (card[feature] ? comparison.included : comparison.unknown)),
    })),
  ];

  return (
    <div
      className="cp-catalog-table-wrap"
      tabIndex={0}
      role="region"
      aria-labelledby="catalog-compare"
    >
      <table className="cp-catalog-table">
        <thead>
          <tr>
            <th scope="col">{comparison.feature}</th>
            {cards.map((card) => (
              <th scope="col" key={card.id} data-featured={!!card.featured}>
                <span>
                  {card.carrier} · {card.name}
                  {kind === 'prepaid' ? ` (${card.period})` : ''}
                </span>
                <strong>
                  {card.currency}
                  {card.price}
                </strong>
                <span>
                  {copy.planCard.currency}
                  {card.period}
                  {copy.planCard.tax}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {row.values.map((value, i) => (
                <td key={cards[i]?.id} data-featured={!!cards[i]?.featured}>
                  {value === comparison.included ? <Tick /> : null}
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PlanSelection() {
  const [kind, setKind] = useState<CatalogPlanGroup>('monthly');
  const [compareKind, setCompareKind] = useState<CatalogPlanGroup>('monthly');
  const selectKind = (group: CatalogPlanGroup) => {
    setKind(group);
    setCompareKind(group);
  };

  return (
    <>
      <section className="cp-catalog-hero" id="plans" aria-labelledby="catalog-title">
        <div className="cp-figma-container cp-catalog-hero-inner">
          <div className="cp-catalog-intro">
            <p className="cp-catalog-eyebrow">{copy.eyebrow}</p>
            <h1 id="catalog-title">{copy.heading}</h1>
            <p>{copy.lead}</p>
            <p>
              {copy.ordering.form} {copy.ordering.physical}{' '}
              <a className="underline" href={copy.ordering.advisor.href}>
                {copy.ordering.advisor.label}
              </a>{' '}
              {copy.ordering.confirmation}
            </p>
          </div>
          <PlanSwitch id="catalog-cards-tab" kind={kind} setKind={selectKind} />
          <div
            id="catalog-cards-tab-panel"
            role="tabpanel"
            aria-labelledby={`catalog-cards-tab-${kind}`}
          >
            <PlanCards kind={kind} onDetails={() => setCompareKind(kind)} />
          </div>
          <p className="cp-catalog-fine-print">{copy.finePrint}</p>
        </div>
      </section>
      <section
        className="cp-catalog-compare"
        id="compare-plans"
        aria-labelledby="catalog-compare"
        tabIndex={-1}
      >
        <div className="cp-figma-container">
          <header>
            <h2 id="catalog-compare">{copy.comparison.title}</h2>
            <PlanSwitch
              id="catalog-compare-tab"
              kind={compareKind}
              setKind={setCompareKind}
              compact
            />
          </header>
          <div
            id="catalog-compare-tab-panel"
            role="tabpanel"
            aria-labelledby={`catalog-compare-tab-${compareKind}`}
          >
            <CompareTable kind={compareKind} />
          </div>
        </div>
      </section>
      <section className="cp-catalog-options" aria-labelledby="catalog-options">
        <div className="cp-figma-container">
          <div className="cp-catalog-intro">
            <p className="cp-catalog-eyebrow">{copy.options.eyebrow}</p>
            <h2 id="catalog-options">{copy.options.title}</h2>
            <p>{copy.options.lead}</p>
          </div>
          <div className="cp-catalog-option-cards">
            {groups.map((group) => {
              const item = copy.options.byGroup[group];
              return (
                <article key={group} data-group={group}>
                  <p>{copy.labels[group].label}</p>
                  <h3>{item.title}</h3>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <CpButton asChild tone={group === 'monthly' ? 'white' : 'primary'}>
                    <a href="#plans" onClick={() => selectKind(group)}>
                      {item.action}
                    </a>
                  </CpButton>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="cp-catalog-fit" aria-labelledby="catalog-fit">
        <div className="cp-figma-container">
          <div className="cp-catalog-fit-photo cp-final-art-slot" aria-hidden="true">
            <FinalArt asset={finalArtwork.studentWide} />
          </div>
          <div className="cp-catalog-fit-copy">
            <h2 id="catalog-fit">{copy.fit.title}</h2>
            <ul>
              {copy.fit.points.map(({ title, description }) => (
                <li key={title}>
                  <Tick />
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="cp-catalog-short-stay">
              <div>
                <h3>{copy.fit.shortStay.title}</h3>
                <p>{copy.fit.shortStay.description}</p>
              </div>
              <a href="#plans" onClick={() => selectKind('prepaid')}>
                {copy.options.byGroup.prepaid.action}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
