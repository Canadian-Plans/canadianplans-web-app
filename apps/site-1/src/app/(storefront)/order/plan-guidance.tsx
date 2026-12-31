'use client';

import Link from 'next/link';
import { useRef, useState, type ReactNode } from 'react';
import {
  isOfferSoldIn,
  provinceCodeSchema,
  provinceNames,
  type ProvinceCode,
} from '@canadian-plans/contracts';
import type { WebsiteOffer } from '@/lib/offers';
import { Button } from '@canadian-plans/ui';
import { MAX_LINES, orderFlowContent as copy } from '@content/order-forms';
import type { OrderCategory } from './details';
import { WaitlistForm } from './waitlist-form';

const provinces = provinceCodeSchema.options.map((code) => ({
  value: code,
  label: provinceNames[code],
}));

function options(labels: readonly string[]) {
  return labels.map((label, index) => ({ label, value: String(index) }));
}

const questions = {
  sim: [
    { title: copy.guide.audience, options: options(copy.guide.audiences) },
    { title: copy.guide.duration, options: options(copy.guide.durations) },
  ],
  mobile: [
    { title: copy.guide.province, options: provinces },
    {
      title: copy.guide.lines,
      options: Array.from({ length: MAX_LINES }, (_, index) => ({
        label: String(index + 1),
        value: String(index + 1),
      })),
    },
    { title: copy.guide.priority, options: options(copy.guide.priorities) },
  ],
  internet: [
    { title: copy.guide.province, options: provinces },
    { title: copy.guide.internetPriority, options: options(copy.guide.internetPriorities) },
  ],
} as const;

function valueScore(offer: WebsiteOffer, category: 'mobile' | 'internet') {
  const { offerName, productTitle, presentation } = offer.commercial;
  const description = [offerName, productTitle, ...(presentation?.features ?? [])].join(' ');
  if (category === 'mobile') {
    const allowance = /([\d.]+)\s*GB\b/i.exec(description);
    return allowance ? Number(allowance[1]) : 0;
  }
  const speed = /(\d+(?:\.\d+)?)\s*(Gbps|Gigs?|Mbps)\b/i.exec(description);
  return speed ? Number(speed[1]) * (speed[2]?.toLowerCase().startsWith('g') ? 1000 : 1) : 0;
}

function pickOffer(
  offers: readonly WebsiteOffer[],
  category: OrderCategory,
  answers: readonly string[],
) {
  if (category === 'sim') {
    // Visitors and stays under one month need a short-term option. Other
    // newcomers can see a monthly option when one is available.
    const short = answers[0] === '3' || answers[1] === '0';
    const billing = short || answers[1] === '1' ? '30_days' : 'month';
    const preferred = offers.filter((offer) => offer.commercial.billingPeriod === billing);
    if (short) return cheapest(preferred);
    return cheapest(preferred.length ? preferred : offers);
  }
  return [...offers].sort((a, b) => {
    const byCost =
      a.commercial.recurringChargeAmountMinor - b.commercial.recurringChargeAmountMinor;
    return answers.at(-1) === '1'
      ? valueScore(b, category) - valueScore(a, category) || byCost
      : byCost;
  })[0];
}

function cheapest(offers: readonly WebsiteOffer[]) {
  return [...offers].sort(
    (a, b) => a.commercial.recurringChargeAmountMinor - b.commercial.recurringChargeAmountMinor,
  )[0];
}

interface Props {
  category: OrderCategory;
  offers: readonly WebsiteOffer[];
  chooserHref: string;
  browseHref: (province?: ProvinceCode) => string;
  renderOffer: (offer: WebsiteOffer, province?: ProvinceCode, lines?: string) => ReactNode;
}

export function PlanGuidance({ category, offers, chooserHref, browseHref, renderOffer }: Props) {
  const [answers, setAnswers] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const focus = useRef<HTMLHeadingElement>(null);
  const steps = questions[category];
  const question = steps[index];

  function goTo(nextIndex: number) {
    setIndex(nextIndex);
    window.setTimeout(() => focus.current?.focus(), 0);
  }

  const parsed = category === 'sim' ? undefined : provinceCodeSchema.safeParse(answers[0]);
  const province = parsed?.success ? parsed.data : undefined;
  const eligible = province
    ? offers.filter((offer) => isOfferSoldIn(offer.commercial.regions, province))
    : offers;
  const match = question ? undefined : pickOffer(eligible, category, answers);

  if (!question) {
    return (
      <div className="space-y-6">
        <header>
          <h1 ref={focus} tabIndex={-1}>
            {copy.guide.match}
          </h1>
          <p>{match ? copy.guide.matchDescription : copy.guide.noMatch}</p>
        </header>
        {match ? (
          <ul className="cp-order-recommendation">
            {renderOffer(match, province, category === 'mobile' ? answers[1] : undefined)}
          </ul>
        ) : null}
        {category === 'internet' && province && eligible.length === 0 ? (
          <WaitlistForm key={province} province={province} />
        ) : null}
        <div className="flex flex-wrap gap-3">
          <Button type="button" variant="outline" onClick={() => goTo(index - 1)}>
            {copy.back}
          </Button>
          <Button asChild variant="outline">
            <Link href={browseHref(province)}>{copy.choose.browse}</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="space-y-6"
      onSubmit={(event) => {
        event.preventDefault();
        if (answers[index] !== undefined) goTo(index + 1);
      }}
    >
      <header>
        <p className="cp-order-eyebrow">{copy.guide.progress(index + 1, steps.length)}</p>
        <h1 ref={focus} tabIndex={-1} id="order-question">
          {question.title}
        </h1>
      </header>
      <fieldset className="cp-order-options" aria-labelledby="order-question">
        {question.options.map(({ value, label }) => (
          <label key={value} className="cp-order-option">
            <input
              name="order-question-answer"
              type="radio"
              value={value}
              checked={answers[index] === value}
              onChange={() => setAnswers((current) => [...current.slice(0, index), value])}
            />
            {label}
          </label>
        ))}
      </fieldset>
      <div className="flex flex-wrap gap-3">
        {index === 0 ? (
          <Button asChild variant="outline">
            <Link href={chooserHref}>{copy.back}</Link>
          </Button>
        ) : (
          <Button type="button" variant="outline" onClick={() => goTo(index - 1)}>
            {copy.back}
          </Button>
        )}
        <Button type="submit" disabled={answers[index] === undefined}>
          {copy.next}
        </Button>
      </div>
    </form>
  );
}
