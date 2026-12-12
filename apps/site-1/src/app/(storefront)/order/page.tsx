import type { WebsiteOffer } from '@/lib/offers';
import { pageMetadata } from '@/lib/page-metadata';
import type { Metadata } from 'next';
import { cookies, headers } from 'next/headers';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@canadian-plans/ui';
import { productTypeSchema, provinceFromName } from '@canadian-plans/contracts';

import { getBackendClient } from '@/lib/backendClient';
import {
  CAMPAIGN_COOKIE,
  captureRawAttribution,
  rememberedCampaign,
  type SearchParams,
} from '@/lib/attribution';
import { offersFromPlans } from '@/lib/offers';
import { hasSavedLead, readOrderDraft } from './draft';
import { onlineIdentityEnabled, readIdentityGrant } from './identity-grant';
import { OrderFormHost } from './order-form-host';
import { selectOrderDraft, type SavedOrderDraft } from './resume';
import './order.css';

export const metadata: Metadata = pageMetadata('/order', {
  title: 'Order a plan',
  robots: { index: false, follow: false },
  // Preview/non-production noindex is applied centrally in the root layout (REQ 10).
});

/**
 * Step 1 (server side). The plan list comes from the CRM (`GET /website/plans`)
 * through the typed client, so the browser never holds the site's key. The
 * price shown is display only: the CRM looks it up again and freezes it when
 * the order is submitted. Attribution is captured here, from the URL and the
 * referrer header, and passed to the form for the lead save.
 */
export default async function OrderPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const headerList = await headers();
  const host = headerList.get('host');
  const origin = host ? `${headerList.get('x-forwarded-proto') ?? 'http'}://${host}` : undefined;
  // The campaign remembered from the page the visitor landed on earlier in the
  // visit (src/proxy.ts), unless this URL names a different one.
  const remembered = rememberedCampaign(params, (await cookies()).get(CAMPAIGN_COOKIE)?.value);
  const attribution = captureRawAttribution({
    searchParams: remembered ? { ...params, ...remembered.searchParams } : params,
    referrer: headerList.get('referer') ?? undefined,
    origin,
    landingPath: remembered?.landingPath,
  });
  const draft = await readOrderDraft();
  let savedDraft: SavedOrderDraft | undefined;
  // Only a SIM order has a draft in the CRM to read back.
  if (hasSavedLead(draft)) {
    try {
      const saved = (
        await getBackendClient().leads.read(draft.leadId, { draftGrant: draft.draftGrant })
      ).draft;
      savedDraft = {
        productId: saved.order?.planId ?? draft.productId,
        contact: saved.contact,
        form: saved.form,
      };
    } catch {
      // Expired, revoked and submitted drafts never prefill personal details.
      // Keep the cookie so an uncertain submission can still retry its exact key.
    }
  }

  let offers: WebsiteOffer[] = [];
  let loadFailed = false;
  try {
    const response = await getBackendClient().plans.list();
    offers = offersFromPlans(response.plans);
  } catch {
    loadFailed = true;
  }

  // Internet and TV are priced by province, chosen by name (or code) in the picker.
  const requestedProvince = typeof params['province'] === 'string' ? params['province'] : undefined;
  const province = requestedProvince ? provinceFromName(requestedProvince) : undefined;
  const category = productTypeSchema.safeParse(params['category']);
  const requestedPlan = typeof params['plan'] === 'string' ? params['plan'] : undefined;
  const restored = selectOrderDraft({
    offers,
    draft: params['mode'] || params['service'] ? undefined : savedDraft,
    requestedPlan,
    province,
    category: category.success ? category.data : undefined,
  });
  const selected = restored.selected;
  const pending = draft?.pendingIdentity;
  const identity =
    draft && pending && requestedPlan && selected?.productId === draft.productId
      ? readIdentityGrant(pending, draft.idempotencyKey)
      : undefined;
  const requestedLines = typeof params['lines'] === 'string' ? params['lines'] : undefined;
  const mode =
    params['mode'] === 'choose' || params['mode'] === 'guide' ? params['mode'] : undefined;

  return (
    <div className="cp-order-flow">
      <div className="cp-figma-container">
        {loadFailed ? (
          <Card>
            <CardHeader>
              <CardTitle>
                <h1>Plans are unavailable right now</h1>
              </CardTitle>
              <CardDescription>
                We couldn&apos;t load the current plans. Please try again in a moment. No order has
                been created.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button asChild>
                <a href="/order">Try again</a>
              </Button>
              <Button asChild variant="outline">
                <a href="/contact">Contact us</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <OrderFormHost
            offers={offers}
            selected={selected}
            province={restored.province}
            category={category.success ? category.data : undefined}
            attribution={attribution}
            mode={mode}
            requestedLines={requestedLines}
            onlineIdentity={onlineIdentityEnabled()}
            pendingIdentity={
              identity && pending ? { grant: pending, reference: identity.reference } : undefined
            }
            restoredDetails={restored.details}
          />
        )}
      </div>
    </div>
  );
}
