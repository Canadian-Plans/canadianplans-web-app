import type { WebsiteOffer } from '@/lib/offers';
import { orderFlowContent as copy, orderFormContent } from '@content/order-forms';
import Link from 'next/link';
import type { OrderCategory } from './details';
import type { PriceSummary } from './types';

export function formatMoney(amountMinor: number, currency: string): string {
  return new Intl.NumberFormat('en-CA', { style: 'currency', currency }).format(amountMinor / 100);
}

export function OrderProgress({ current }: { current: number }) {
  return (
    <nav className="cp-order-progress" aria-label={copy.progressLabel}>
      <p>{copy.progress(current + 1, copy.steps.length)}</p>
      <ol aria-label={copy.progressLabel}>
        {copy.steps.map((step, index) => (
          <li
            key={step}
            aria-current={index === current ? 'step' : undefined}
            data-done={index < current}
          >
            {step}
          </li>
        ))}
      </ol>
    </nav>
  );
}

interface SummaryProps {
  selected?: WebsiteOffer;
  quote?: PriceSummary;
  category?: OrderCategory;
  serviceHref: string;
  onChange: () => void;
}

export function OrderSummary({ selected, quote, category, serviceHref, onChange }: SummaryProps) {
  const commercial = selected?.commercial;
  const price = commercial
    ? formatMoney(
        quote?.totalMinor ?? commercial.recurringChargeAmountMinor,
        quote?.currency ?? commercial.currency,
      )
    : undefined;
  return (
    <aside className="cp-order-summary" aria-label={copy.summary.title}>
      <details className="cp-order-summary-mobile">
        <summary>
          <span>
            {copy.summary.title}
            <small>
              {commercial?.offerName ??
                (category ? copy.services[category].title : copy.summary.empty)}
            </small>
          </span>
          {price ? <strong>{price}</strong> : null}
        </summary>
        <div className="cp-order-summary-body">
          <SummaryDetails
            selected={selected}
            onChange={onChange}
            price={price}
            category={category}
            serviceHref={serviceHref}
          />
        </div>
      </details>
      <div className="cp-order-summary-desktop">
        <h2>{copy.summary.title}</h2>
        <SummaryDetails
          selected={selected}
          onChange={onChange}
          price={price}
          category={category}
          serviceHref={serviceHref}
        />
      </div>
    </aside>
  );
}

function SummaryDetails({
  selected,
  onChange,
  price,
  category,
  serviceHref,
}: Omit<SummaryProps, 'quote'> & { price?: string }) {
  const commercial = selected?.commercial;
  return (
    <>
      <div className="cp-order-summary-plan">
        {category ? (
          <p className="cp-order-summary-service">{copy.services[category].title}</p>
        ) : null}
        <p className="font-semibold">{commercial?.offerName ?? copy.summary.empty}</p>
        {commercial ? (
          <>
            <p>
              <strong>{price}</strong>{' '}
              <small>
                {commercial.currency}{' '}
                {commercial.billingPeriod
                  ? orderFormContent.planStep.perPeriod[commercial.billingPeriod]
                  : ''}
              </small>
            </p>
            {commercial.presentation?.bestFor ? (
              <p className="text-sm">{commercial.presentation.bestFor}</p>
            ) : null}
            {commercial.promotion ? (
              <p className="text-sm font-medium">{commercial.promotion.headline}</p>
            ) : null}
            {commercial.presentation?.features.length ? (
              <ul className="cp-order-summary-features">
                {commercial.presentation.features.slice(0, 5).map((feature, index) => (
                  <li key={`${index}-${feature}`}>{feature}</li>
                ))}
              </ul>
            ) : null}
            <button type="button" className="cp-order-text-action" onClick={onChange}>
              {copy.change}
            </button>
          </>
        ) : category ? (
          <Link href={serviceHref} className="cp-order-text-action">
            {copy.change}
          </Link>
        ) : null}
      </div>
      <p className="cp-order-reassurance">{copy.summary.reassurance}</p>
      <Link href="/contact" className="cp-order-text-action">
        {copy.summary.help}
      </Link>
    </>
  );
}
