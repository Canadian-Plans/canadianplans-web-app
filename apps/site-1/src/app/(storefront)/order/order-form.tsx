'use client';

import type { WebsiteOffer } from '@/lib/offers';
import Link from 'next/link';
import Image from 'next/image';
import { useHumanChallenge } from '@/components/shared/human-challenge';
import { OrderConfirmation } from '@/components/shared/order-confirmation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  isOfferSoldIn,
  provinceCodeSchema,
  provinceNames,
  type ProvinceCode,
} from '@canadian-plans/contracts';
import type { RawAttribution } from '@canadian-plans/crm-contracts';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  FormField,
  NativeSelect,
  ReviewCard,
} from '@canadian-plans/ui';

import {
  MAX_LINES,
  MIN_LINES,
  orderFlowContent as flow,
  orderFormContent,
} from '@content/order-forms';
import { campaignQueryParams, orderHref } from '@/lib/attribution';

import { trackPlanSelected, trackRegionSelected } from '../../../lib/analytics';
import { requestCallback, requestQuote, saveDetails, saveDocuments, submitOrder } from './actions';
import {
  ORDER_DETAIL_FIELDS,
  initialDetails,
  parseOrderDetails,
  reviewRows,
  type ArrivalDetails,
  type InternetDetails,
  type MobileDetails,
  type OrderCategory,
} from './details';
import { DocumentUploads } from './document-uploads';
import {
  ArrivalFields,
  FIELD_IDS,
  InternetFields,
  MobileFields,
  OrderDetailsFieldState,
} from './fields';
import type { ActionResult, OrderDetailsInput, OrderFieldErrors, PriceSummary } from './types';
import { WaitlistForm } from './waitlist-form';

import { IdentityForm } from './identity-form';
import { OrderProgress, OrderSummary, formatMoney } from './order-progress';
import { PlanGuidance } from './plan-guidance';

export interface OrderFormProps {
  offers: readonly WebsiteOffer[];
  selected: WebsiteOffer | undefined;
  /** The province chosen to see internet and TV plans, if any. */
  province: ProvinceCode | undefined;
  /** The plan type chosen on the plan step, if any. */
  category: OrderCategory | undefined;
  mode?: 'choose' | 'guide';
  requestedLines?: string;
  onlineIdentity: boolean;
  pendingIdentity?: { grant: string; reference: string };
  attribution: RawAttribution;
  restoredDetails: OrderDetailsInput | undefined;
}

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const longDate = new Intl.DateTimeFormat('en-CA', { dateStyle: 'long', timeZone: 'UTC' });

/** A review value as the customer reads it: a typed date becomes "January 15, 2027". */
function reviewValue(value: string): string {
  const match = ISO_DATE.exec(value);
  if (!match) return value;
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  return Number.isNaN(date.getTime()) ? value : longDate.format(date);
}

function checklistLabel(key: string): string {
  return orderFormContent.checklistLabels[key] ?? key.replace(/_/g, ' ');
}

function needsDocuments(keys: readonly string[]): boolean {
  return keys.length > 0 && !keys.every((key) => key === 'none');
}

export function OrderForm({
  offers,
  selected,
  province,
  category,
  mode,
  requestedLines,
  onlineIdentity,
  pendingIdentity,
  attribution,
  restoredDetails,
}: OrderFormProps) {
  const human = useHumanChallenge();
  const [stepIndex, setStepIndexState] = useState(pendingIdentity ? 5 : selected ? 1 : 0);
  const [service, setService] = useState<OrderCategory>();
  const [details, setDetails] = useState<OrderDetailsInput>(() => {
    const initial =
      restoredDetails ??
      initialDetails(selected?.commercial ?? { productType: 'sim', regions: ['CA'] }, province);
    const lines = Number(requestedLines);
    return initial.category === 'mobile' &&
      Number.isInteger(lines) &&
      lines >= MIN_LINES &&
      lines <= MAX_LINES
      ? { ...initial, lines: String(lines) }
      : initial;
  });
  const [fieldErrors, setFieldErrors] = useState<OrderFieldErrors>({});
  const [acknowledged, setAcknowledged] = useState(false);
  const [quote, setQuote] = useState<PriceSummary | undefined>(undefined);
  const [quoteFailed, setQuoteFailed] = useState<string | undefined>(undefined);
  const [callbackRequested, setCallbackRequested] = useState(false);
  const [reference, setReference] = useState<string | undefined>(pendingIdentity?.reference);
  const [identityGrant, setIdentityGrant] = useState<string | undefined>(pendingIdentity?.grant);
  const [identitySent, setIdentitySent] = useState(false);
  const [orderError, setOrderError] = useState<{ code: string; message: string } | undefined>(
    undefined,
  );
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const stepRef = useRef<HTMLDivElement>(null);

  const selectedProductId = selected?.productId;
  const active =
    category ?? selected?.commercial.productType ?? (province ? 'internet' : undefined);
  const serviceHref = orderHref({ service: 'change' }, attribution);
  const progress = stepIndex === 0 ? (active ? 1 : 0) : stepIndex < 3 ? 2 : 3;

  // One `plan_selected` per chosen plan. The conversion events are server-side
  // only, so the browser never double-counts an order.
  useEffect(() => {
    if (selectedProductId) trackPlanSelected(selectedProductId);
  }, [selectedProductId]);

  const provinceServed =
    province !== undefined &&
    offers.some(
      (offer) =>
        offer.commercial.productType === 'internet' &&
        isOfferSoldIn(offer.commercial.regions, province),
    );

  // One `region_selected` per province looked at, served or not: the count of
  // unserved provinces is what decides where to expand next.
  useEffect(() => {
    if (province && active === 'internet') trackRegionSelected(province, provinceServed);
  }, [active, province, provinceServed]);

  /** Moves to a step and focuses its content, so keyboard users follow the flow. */
  function goToStep(index: number): void {
    setStepIndexState(index);
    window.setTimeout(() => stepRef.current?.focus(), 0);
  }

  const documentKeys = selected?.commercial.documentChecklist ?? [];
  const documentsRequired = needsDocuments(documentKeys);

  function focusSummary(): void {
    // The summary is rendered by this same state update; focus on the next tick.
    window.setTimeout(() => summaryRef.current?.focus(), 0);
  }

  /** Editing a field clears its message, so a corrected field never keeps a stale error. */
  function clearErrorsFor(patch: object): void {
    const edited = ORDER_DETAIL_FIELDS.filter((field) => field in patch);
    setFieldErrors((current) => {
      if (!edited.some((field) => current[field] !== undefined)) return current;
      const next = { ...current };
      for (const field of edited) delete next[field];
      return next;
    });
  }

  // Each form edits only its own category's fields; an edit for another
  // category (a stale event after the plan changed) is ignored.
  function patchArrival(patch: Partial<ArrivalDetails>): void {
    setDetails((current) => (current.category === 'sim' ? { ...current, ...patch } : current));
    clearErrorsFor(patch);
  }
  function patchInternet(patch: Partial<InternetDetails>): void {
    setDetails((current) => (current.category === 'internet' ? { ...current, ...patch } : current));
    clearErrorsFor(patch);
  }
  function patchMobile(patch: Partial<MobileDetails>): void {
    setDetails((current) => (current.category === 'mobile' ? { ...current, ...patch } : current));
    clearErrorsFor(patch);
  }

  function applyFailure(result: Extract<ActionResult<unknown>, { ok: false }>): void {
    if (result.code === 'validation_error' && result.fieldErrors) {
      setFieldErrors(result.fieldErrors);
      setOrderError(undefined);
      focusSummary();
      return;
    }
    setOrderError({ code: result.code, message: result.message });
    focusSummary();
  }

  async function handleDetails(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (!selected) return;
    const checked = parseOrderDetails(details);
    if (!checked.ok) {
      setFieldErrors(checked.errors);
      focusSummary();
      return;
    }
    setBusy(true);
    let result = await human.run('lead-save', (turnstileToken) =>
      saveDetails({
        turnstileToken,
        details,
        productId: selected.productId,
        attribution,
      }),
    );
    if (!result.ok && result.code === 'retry_fresh_draft') {
      result = await human.run('lead-save', (turnstileToken) =>
        saveDetails({
          details,
          productId: selected.productId,
          attribution,
          turnstileToken,
        }),
      );
    }
    setBusy(false);
    if (!result.ok) {
      applyFailure(result);
      return;
    }
    setFieldErrors({});
    setOrderError(undefined);
    // A plan that asks for no documents has nothing to show on that step.
    if (documentsRequired) goToStep(2);
    else await handleDocuments();
  }

  async function handleDocuments(): Promise<void> {
    if (documentsRequired && !acknowledged) {
      setOrderError({
        code: 'validation_error',
        message: 'Confirm that you have read the document checklist to continue.',
      });
      focusSummary();
      return;
    }
    setBusy(true);
    const result = await saveDocuments({ details });
    setBusy(false);
    if (!result.ok) {
      applyFailure(result);
      return;
    }
    await loadQuote();
  }

  async function loadQuote(): Promise<void> {
    setBusy(true);
    setQuoteFailed(undefined);
    setOrderError(undefined);
    const result = await requestQuote({ category: details.category });
    setBusy(false);
    goToStep(3);
    if (result.ok) {
      setQuote(result.data.quote);
      return;
    }
    setQuote(undefined);
    if (result.code === 'draft_expired' || result.code === 'offer_unavailable') {
      setOrderError({ code: result.code, message: result.message });
      return;
    }
    setQuoteFailed(result.message);
  }

  async function performSubmit(): Promise<void> {
    if (!quote) return;
    setBusy(true);
    setOrderError(undefined);
    const attempt = (turnstileToken: string) =>
      submitOrder({
        turnstileToken,
        termsVersion: quote.termsVersion,
        details,
        attribution,
      });
    let result = await human.run('lead-save', attempt);
    if (!result.ok && result.code === 'transport_retry')
      result = await human.run('lead-save', attempt);
    setBusy(false);
    if (result.ok) {
      // The only path to the confirmation step: a server-issued reference.
      setReference(result.data.reference);
      setIdentityGrant(result.data.identityGrant);
      goToStep(result.data.identityGrant ? 5 : 4);
      return;
    }
    if (result.code === 'validation_error' && result.fieldErrors) {
      setFieldErrors(result.fieldErrors);
      focusSummary();
      return;
    }
    setOrderError({ code: result.code, message: result.message });
    focusSummary();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (!termsAccepted) {
      setFieldErrors({ terms: 'Please accept the terms to place the order.' });
      focusSummary();
      return;
    }
    await performSubmit();
  }

  async function handleCallback(): Promise<void> {
    setBusy(true);
    const result = await human.run('lead-save', (turnstileToken) =>
      requestCallback({ details, turnstileToken }),
    );
    setBusy(false);
    if (result.ok) {
      setCallbackRequested(true);
      setOrderError(undefined);
      return;
    }
    applyFailure(result);
  }

  const summaryItems = ORDER_DETAIL_FIELDS.flatMap((field) => {
    const message = fieldErrors[field];
    return message === undefined ? [] : [{ field, message }];
  });
  const showSummary = summaryItems.length > 0 || orderError !== undefined;
  const reviewCopy = flow.review;
  const reviewedDetails = stepIndex === 3 ? reviewRows(details) : [];

  function renderOfferCard(offer: WebsiteOffer, planProvince = province, lines?: string) {
    const { commercial } = offer;
    const period = commercial.billingPeriod
      ? orderFormContent.planStep.perPeriod[commercial.billingPeriod]
      : '';
    return (
      <li key={offer.productId}>
        <Card className="cp-order-offer">
          <CardHeader>
            <CardTitle>
              <h2 className="text-xl">{commercial.offerName}</h2>
            </CardTitle>
            <CardDescription>
              {commercial.presentation?.bestFor ?? commercial.productTitle}
            </CardDescription>
            <p className="pt-1">
              <span className="text-2xl font-bold tabular-nums">
                {formatMoney(commercial.recurringChargeAmountMinor, commercial.currency)}
              </span>{' '}
              <span className="text-sm text-muted-foreground">
                {commercial.currency} {period}
              </span>
            </p>
          </CardHeader>
          <CardContent className="cp-order-offer-body">
            {commercial.promotion ? (
              <p className="text-sm font-medium">{commercial.promotion.headline}</p>
            ) : null}
            {commercial.presentation?.features.length ? (
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {commercial.presentation.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            ) : null}
            <Button asChild className="w-full mt-auto">
              <Link
                href={orderHref(
                  {
                    plan: offer.productId,
                    category: commercial.productType,
                    province: planProvince,
                    lines,
                  },
                  attribution,
                )}
                onNavigate={(event) => {
                  if (offer.productId !== selectedProductId) return;
                  // Choosing the same plan again keeps the form and its entered details.
                  event.preventDefault();
                  goToStep(1);
                }}
              >
                {orderFormContent.planStep.select}
                <span className="sr-only">: {commercial.offerName}</span>
              </Link>
            </Button>
          </CardContent>
        </Card>
      </li>
    );
  }

  function renderProvincePicker() {
    const copy = orderFormContent.planStep;
    return (
      <Card>
        <CardContent>
          <form method="get" action="/order" className="flex flex-wrap items-end gap-4">
            <input type="hidden" name="category" value="internet" />
            <div className="min-w-0 basis-64 grow">
              <FormField
                id="order-province-picker"
                label={copy.provinceLabel}
                hint={copy.provincePrompt}
              >
                <NativeSelect name="province" required key={province} defaultValue={province ?? ''}>
                  <option value="">{orderFormContent.fields.province.placeholder}</option>
                  {provinceCodeSchema.options.map((code) => (
                    <option key={code} value={code}>
                      {provinceNames[code]}
                    </option>
                  ))}
                </NativeSelect>
              </FormField>
            </div>
            {campaignQueryParams(attribution).map(([key, value]) => (
              <input key={key} type="hidden" name={key} value={value} />
            ))}
            <Button type="submit">{copy.provinceApply}</Button>
          </form>
        </CardContent>
      </Card>
    );
  }

  function renderServiceStep() {
    const present = (['sim', 'mobile', 'internet'] as const).filter((type) =>
      offers.some((offer) => offer.commercial.productType === type),
    );
    return (
      <div className="space-y-6">
        <header>
          <h1>{flow.serviceTitle}</h1>
          <p>{flow.serviceDescription}</p>
        </header>
        <fieldset className="cp-order-services" aria-label={flow.steps[0]}>
          {present.map((type) => {
            const lowest = offers
              .filter((offer) => offer.commercial.productType === type)
              .reduce<WebsiteOffer | undefined>(
                (best, offer) =>
                  !best ||
                  offer.commercial.recurringChargeAmountMinor <
                    best.commercial.recurringChargeAmountMinor
                    ? offer
                    : best,
                undefined,
              )?.commercial;
            return (
              <label key={type} className="cp-order-service">
                <span className="cp-order-service-top">
                  <span className="cp-order-icon">
                    <Image
                      src={flow.services[type].icon}
                      width={24}
                      height={24}
                      alt=""
                      unoptimized
                    />
                  </span>
                  <input
                    type="radio"
                    name="service"
                    value={type}
                    checked={service === type}
                    onChange={() => setService(type)}
                  />
                </span>
                <strong>{flow.services[type].title}</strong>
                <span className="cp-order-service-description">
                  {flow.services[type].description}
                </span>
                {lowest ? (
                  <span className="cp-order-starting-price">
                    {flow.startingPrice(
                      formatMoney(lowest.recurringChargeAmountMinor, lowest.currency),
                      lowest.billingPeriod
                        ? orderFormContent.planStep.perPeriod[lowest.billingPeriod]
                        : '',
                    )}
                  </span>
                ) : null}
              </label>
            );
          })}
        </fieldset>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button asChild variant="outline">
            <Link href="/">{flow.back}</Link>
          </Button>
          {service ? (
            <Button asChild>
              <Link href={orderHref({ category: service, mode: 'choose' }, attribution)}>
                {flow.next}
              </Link>
            </Button>
          ) : (
            <Button disabled>{flow.next}</Button>
          )}
        </div>
        <Link href="/contact" className="cp-order-inline-help cp-order-text-action">
          {flow.summary.help}
        </Link>
      </div>
    );
  }

  function renderPlanStep() {
    const copy = orderFormContent.planStep;
    if (offers.length === 0) {
      return (
        <div className="space-y-4">
          <h1>{copy.title}</h1>
          <p>{copy.empty}</p>
          <Button asChild variant="outline">
            <Link href="/contact">{copy.emptyContact}</Link>
          </Button>
        </div>
      );
    }
    if (!active) return renderServiceStep();

    const categoryOffers = offers.filter((offer) => offer.commercial.productType === active);
    const visibleOffers = province
      ? categoryOffers.filter((offer) => isOfferSoldIn(offer.commercial.regions, province))
      : categoryOffers;
    const chooserHref = orderHref({ category: active, mode: 'choose' }, attribution);
    const browseHref = (region?: ProvinceCode) =>
      orderHref({ category: active, province: region, service: 'selected' }, attribution);

    if (mode === 'choose' && !selected) {
      return (
        <div className="space-y-6">
          <header>
            <h1>{flow.choose.title}</h1>
            <p>{flow.choose.description}</p>
          </header>
          <div className="cp-order-options">
            <Link href={browseHref()} className="cp-order-choice cp-order-method">
              <span className="cp-order-icon">
                <Image
                  src="/design/final/icon-document.svg"
                  width={24}
                  height={24}
                  alt=""
                  unoptimized
                />
              </span>
              <strong>{flow.choose.browse}</strong>
              <span>{flow.choose.browseDescription}</span>
              <span className="cp-order-method-arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <Link
              href={orderHref({ category: active, mode: 'guide' }, attribution)}
              className="cp-order-choice cp-order-method"
            >
              <span className="cp-order-icon">
                <Image
                  src="/design/plan-finder/291-62-imgIconSparkle.svg"
                  width={24}
                  height={24}
                  alt=""
                  unoptimized
                />
              </span>
              <strong>{flow.choose.guide}</strong>
              <span>{flow.choose.guideDescription}</span>
              <span className="cp-order-method-arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
          <Button asChild variant="outline">
            <Link href={serviceHref}>{flow.back}</Link>
          </Button>
        </div>
      );
    }
    if (mode === 'guide' && !selected) {
      return (
        <PlanGuidance
          category={active}
          offers={categoryOffers}
          chooserHref={chooserHref}
          browseHref={browseHref}
          renderOffer={renderOfferCard}
        />
      );
    }

    return (
      <div className="space-y-6">
        <header>
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
        </header>
        <Link href={chooserHref} className="cp-order-text-action">
          ← {flow.back}
        </Link>
        {active === 'internet' && categoryOffers.length > 0 ? renderProvincePicker() : null}
        {visibleOffers.length === 0 && active === 'internet' && province ? (
          <div className="space-y-4">
            <p>{copy.noInternetInProvince}</p>
            <WaitlistForm key={province} province={province} />
          </div>
        ) : null}
        {visibleOffers.length === 0 && !(active === 'internet' && province) ? (
          <p>{copy.empty}</p>
        ) : null}
        {active !== 'internet' || province ? (
          <ul className="cp-order-plans">{visibleOffers.map((offer) => renderOfferCard(offer))}</ul>
        ) : null}
      </div>
    );
  }

  function renderDetailsStep() {
    return (
      <div className="space-y-6">
        <header>
          <h1>{flow.detailsTitle}</h1>
          <p>
            {details.category === 'sim'
              ? orderFormContent.detailsStep.savedDraft
              : orderFormContent.detailsStep.sentOnSubmit}
          </p>
        </header>
        <form className="space-y-6" onSubmit={handleDetails} noValidate>
          <OrderDetailsFieldState details={details}>
            {details.category === 'sim' ? (
              <ArrivalFields details={details} errors={fieldErrors} onChange={patchArrival} />
            ) : null}
            {details.category === 'internet' ? (
              <InternetFields
                details={details}
                errors={fieldErrors}
                onChange={patchInternet}
                provinces={provinceCodeSchema.options.filter(
                  (code) => selected && isOfferSoldIn(selected.commercial.regions, code),
                )}
              />
            ) : null}
            {details.category === 'mobile' ? (
              <MobileFields details={details} errors={fieldErrors} onChange={patchMobile} />
            ) : null}
          </OrderDetailsFieldState>
          {restoredDetails ? (
            <p className="text-sm">We found your saved details and will update them.</p>
          ) : null}
          <div className="flex flex-wrap justify-between gap-4">
            <Button type="button" variant="outline" onClick={() => goToStep(0)}>
              {flow.back}
            </Button>
            <Button type="submit" disabled={busy}>
              {busy ? 'Saving…' : flow.next}
            </Button>
          </div>
        </form>
      </div>
    );
  }

  function renderDocumentsStep() {
    return (
      <Card>
        <CardHeader>
          <CardTitle>
            <h1>{flow.detailsTitle}</h1>
            <h2 className="text-xl">Documents</h2>
          </CardTitle>
          <CardDescription>
            {documentsRequired
              ? 'This plan asks for documents before activation. Upload them now, or continue and send them later.'
              : 'This plan does not require any documents.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {documentsRequired ? (
            <DocumentUploads
              documentKeys={documentKeys.filter((key) => key !== 'none')}
              labelFor={checklistLabel}
            />
          ) : (
            <p>Nothing to upload for this plan.</p>
          )}
          {documentsRequired ? (
            <div className="flex items-start gap-3">
              <input
                id="order-documents-ack"
                type="checkbox"
                checked={acknowledged}
                onChange={(event) => setAcknowledged(event.target.checked)}
                className="mt-0.5 size-5 shrink-0 accent-primary"
              />
              <label htmlFor="order-documents-ack">I have read the document checklist.</label>
            </div>
          ) : null}
          <div className="flex flex-wrap gap-4">
            <Button type="button" onClick={handleDocuments} disabled={busy}>
              {busy ? 'Saving…' : 'Continue'}
            </Button>
            <Button type="button" variant="outline" onClick={() => goToStep(1)}>
              Back
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  function renderQuoteFailure() {
    if (callbackRequested) {
      return (
        <Card>
          <CardHeader>
            <CardTitle>
              <h1>Callback requested</h1>
            </CardTitle>
            <CardDescription>
              We&apos;ve saved your details. Our team will contact you with the current price. No
              order has been created.
            </CardDescription>
          </CardHeader>
        </Card>
      );
    }
    return (
      <Card>
        <CardHeader>
          <CardTitle>
            <h1>We couldn&apos;t confirm the price</h1>
          </CardTitle>
          <CardDescription>{quoteFailed}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-4">
          <Button type="button" onClick={handleCallback} disabled={busy}>
            Request a callback
          </Button>
          <Button type="button" variant="outline" onClick={loadQuote} disabled={busy}>
            Try the price again
          </Button>
        </CardContent>
      </Card>
    );
  }

  function renderReviewRows(rows: typeof reviewedDetails) {
    return (
      <dl className="cp-order-field-grid">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-sm text-muted-foreground">{row.label}</dt>
            <dd className="font-medium break-words">{reviewValue(row.value)}</dd>
          </div>
        ))}
      </dl>
    );
  }

  function renderReviewStep() {
    if (!quote) return renderQuoteFailure();
    return (
      <form className="space-y-6" onSubmit={handleSubmit} noValidate>
        <header>
          <h1>{flow.reviewTitle}</h1>
          <p>{orderFormContent.reviewStep.reassurance}</p>
        </header>
        <h2 className="sr-only">{reviewCopy.sectionTitle}</h2>
        <ReviewCard
          title={reviewCopy.plan}
          onEdit={() => goToStep(0)}
          editLabel={reviewCopy.changePlan}
        >
          <p className="font-medium">{selected?.commercial.offerName}</p>
          {selected && selected.commercial.productTitle !== selected.commercial.offerName ? (
            <p className="text-sm text-muted-foreground">{selected.commercial.productTitle}</p>
          ) : null}
        </ReviewCard>
        <ReviewCard
          title={reviewCopy.contact}
          onEdit={() => goToStep(1)}
          editLabel={reviewCopy.editContact}
        >
          {renderReviewRows(reviewedDetails.slice(0, 3))}
        </ReviewCard>
        <ReviewCard
          title={reviewCopy.product[details.category]}
          onEdit={() => goToStep(1)}
          editLabel={reviewCopy.editDetails}
        >
          {renderReviewRows(reviewedDetails.slice(3))}
        </ReviewCard>
        {documentsRequired ? (
          <ReviewCard
            title={reviewCopy.documents}
            onEdit={() => goToStep(2)}
            editLabel={reviewCopy.editDocuments}
          >
            <p>{reviewCopy.documentSummary}</p>
          </ReviewCard>
        ) : null}
        <ReviewCard title={reviewCopy.price}>
          <ul className="space-y-1">
            {quote.lines.map((line) => (
              <li key={line.label} className="flex justify-between gap-4">
                <span>{line.label}</span>
                <span>{formatMoney(line.amountMinor, quote.currency)}</span>
              </li>
            ))}
            <li className="flex justify-between gap-4 font-medium">
              <span>{reviewCopy.total}</span>
              <span>{formatMoney(quote.totalMinor, quote.currency)}</span>
            </li>
          </ul>
          {details.category === 'mobile' && Number(details.lines) > 1 ? (
            <p className="mt-3 text-sm text-muted-foreground">{reviewCopy.linePricing}</p>
          ) : null}
        </ReviewCard>
        <div className="cp-order-consent space-y-3">
          <div className="flex items-start gap-3">
            <input
              id="order-terms"
              type="checkbox"
              checked={termsAccepted}
              onChange={(event) => setTermsAccepted(event.target.checked)}
              aria-invalid={fieldErrors.terms ? true : undefined}
              aria-describedby={fieldErrors.terms ? 'order-terms-error' : undefined}
              className="mt-0.5 size-5 shrink-0 accent-primary"
            />
            <label htmlFor="order-terms">
              I accept the{' '}
              <a href="/terms" target="_blank" rel="noopener" className="underline">
                terms
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              .
            </label>
          </div>
          {details.category === 'mobile' ? (
            <p className="text-sm text-muted-foreground">
              {onlineIdentity ? reviewCopy.mobileId : reviewCopy.advisorId}
            </p>
          ) : null}
          {fieldErrors.terms ? (
            <p id="order-terms-error" role="alert" className="text-sm text-destructive">
              {fieldErrors.terms}
            </p>
          ) : null}
        </div>
        {orderError ? (
          <div role="alert" className="space-y-2 text-destructive">
            <p>{orderError.message}</p>
            {orderError.code === 'not_saved' || orderError.code === 'transport_retry' ? (
              <Button type="button" onClick={performSubmit} disabled={busy}>
                {busy ? 'Trying again…' : 'Try again'}
              </Button>
            ) : null}
          </div>
        ) : null}
        <div className="flex flex-wrap gap-4">
          <Button type="submit" disabled={busy}>
            {busy ? reviewCopy.submitting : reviewCopy.submit}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => goToStep(documentsRequired ? 2 : 1)}
          >
            Back
          </Button>
        </div>
      </form>
    );
  }

  function renderConfirmation() {
    return reference ? (
      <OrderConfirmation
        kind="saved"
        reference={reference}
        email={details.email || undefined}
        identitySent={identitySent}
      />
    ) : (
      <OrderConfirmation kind="missing" />
    );
  }

  if (stepIndex === 4 || stepIndex === 5) {
    return (
      <div ref={stepRef} tabIndex={-1}>
        {stepIndex === 5 && identityGrant ? (
          <IdentityForm
            grant={identityGrant}
            onComplete={(sent) => {
              setIdentitySent(sent);
              setIdentityGrant(undefined);
              goToStep(4);
            }}
          />
        ) : (
          renderConfirmation()
        )}
      </div>
    );
  }

  return (
    <div className="cp-order-grid" data-service-step={progress === 0}>
      <OrderProgress current={progress} />
      <div className="cp-order-main space-y-6">
        <div className="cp-order-human">{human.challenge}</div>
        {showSummary ? (
          <div
            ref={summaryRef}
            role="alert"
            tabIndex={-1}
            aria-labelledby="order-error-summary-title"
            className="rounded-2xl border border-destructive p-4"
          >
            <h2 id="order-error-summary-title" className="font-medium">
              There is a problem
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {summaryItems.map((item) => (
                <li key={item.field}>
                  <a href={`#${FIELD_IDS[item.field]}`} className="underline">
                    {item.message}
                  </a>
                </li>
              ))}
              {orderError ? <li key="order">{orderError.message}</li> : null}
            </ul>
          </div>
        ) : null}

        <div ref={stepRef} tabIndex={-1} className="outline-none">
          {stepIndex === 0 ? renderPlanStep() : null}
          {stepIndex === 1 ? renderDetailsStep() : null}
          {stepIndex === 2 ? renderDocumentsStep() : null}
          {stepIndex === 3 ? renderReviewStep() : null}
        </div>
      </div>
      <OrderSummary
        key={stepIndex}
        selected={stepIndex > 0 ? selected : undefined}
        quote={stepIndex === 3 ? quote : undefined}
        category={active}
        serviceHref={serviceHref}
        onChange={() => goToStep(0)}
      />
    </div>
  );
}
