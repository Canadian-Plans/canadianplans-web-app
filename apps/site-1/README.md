# Canadian Plans storefront (site-1)

Canadian Plans uses the Next.js App Router for its storefront, catalogue, order and tracking flows.

Pre-arrival preview files are local to the browser, with a 24-hour restore window
from the last file change. Opening preview storage removes expired or undated legacy
records across all tab keys; fresh records from other tabs survive. Cleanup runs
when the preview is used, not in the background while the site is closed. This
technical preview-cache window does not set retention for real customer documents.

Use `pnpm --filter site-1 dev` from the repository root (port 3001). Shared strict
TypeScript, ESLint, design tokens and UI primitives apply. The site never imports
DB packages, backend implementation or server-only adapters.

## Configuration boundaries

`src/site.config.ts` is public: site ID/slug, the confirmed name Canadian Plans,
CAD, en-CA and public Umami configuration. The app/package/workspace identifier
stays `site-1`; branding does not rename tenant IDs, environment variables or
deployment resources. The storefront domain is `canadianplans.com`
(`docs/OPEN_INPUTS.md` #2). Production sets `NEXT_PUBLIC_SITE_URL=https://canadianplans.com`
(22 October 2026), which drives canonical URLs, the sitemap and `robots.txt`. It is read at
build time, so changing it needs a new site-1 build; a plain redeploy of the same commit is
skipped by the `affected-builds` ignore step.

## Storefront design system

Use the [design system](docs/DESIGN_SYSTEM.md) to find a route’s final Figma frame, theme tokens, components and responsive checks. The development sandbox at `/dev/components` exercises individual UI primitives. The routes listed in the design system show their current storefront compositions.

`src/backend.config.ts` is server-only. It reads `SITE_1_BACKEND_URL` (an HTTPS
origin, or HTTP localhost for development) and `SITE_1_SERVICE_CREDENTIAL` lazily.
Never prefix these names with NEXT_PUBLIC, export them from public configuration,
or pass their values into React props or Studio. Placeholder pages need no secrets.
In production `SITE_1_BACKEND_URL` points at the Railway-hosted backend
(`https://backend-production-ebbb6.up.railway.app`).

`src/lib/backendClient.ts` is a server-only fetch transport until the shared typed
client exists. It attaches scoped Bearer authorization and a fresh request ID,
disables caching and redirects, and only accepts paths under `/api/v1/`. The health
helper validates through the existing contracts schema. It is not a browser proxy.

## Studio and analytics

`/studio/[[...tool]]` uses the official NextStudio wrapper and noindex metadata.
With no public Sanity project ID/dataset it renders a disconnected setup shell,
without attempting a fake project connection. T9 must configure this site's own
project, shared CMS schema types and editor access before editing is operational.
Noindex is not access control. Studio has its own layout, without storefront
navigation, Tailwind resets or analytics.

Sanity 6's local CLI reads `sanity.cli.ts`, which shares the Studio's public
project/dataset settings. With those identifiers configured,
`pnpm --filter site-1 exec sanity schema extract --path schema.json` validates
and extracts the shared schema without changing the remote project. Keep the
generated schema outside the checkout when it is only a local verification
artifact. Provider login, remote provisioning and live editor access are separate
operational checks.

Umami loads only when both `NEXT_PUBLIC_UMAMI_SCRIPT_URL` and
`NEXT_PUBLIC_UMAMI_WEBSITE_ID` are nonempty at build time. Automatic tracking is
disabled until T20 implements sanitized events; the configured script still loads.
This prevents raw paths/referrers from being collected by the placeholder scaffold.
Search/hash exclusion and Do Not Track attributes are set as additional safeguards.

Production uses the owner's self-hosted Umami at `https://umami.canadianplans.com`
(OPEN_INPUTS #12, 25 October 2026): `NEXT_PUBLIC_UMAMI_SCRIPT_URL` is
`https://umami.canadianplans.com/script.js` on the Vercel project, and the
security policy allows that origin automatically (`next.config.ts`). The backend
sends lead and order events to `https://umami.canadianplans.com/api/send`
(`UMAMI_EVENTS_URL`, `UMAMI_WORKSPACE_WEBSITES` on Railway; see `docs/ENV.md`).

## Order form (T13)

`/order` is a five-step journey: Plan → Details → Documents → Review + terms →
Confirmation. All commercial and order data goes through the backend typed client
from `@canadian-plans/contracts`; the browser never holds the service credential
and never supplies a price.

- **Step 1** lists the currently available offers from
  `GET /api/v1/website/offers` (the backend's published catalogue with each
  plan's `productId`). Selecting a plan is a link to `/order?plan=<productId>`.
- **Step 2** shows the save notice ("We'll save your details so you can continue
  later") and, on Continue, a server action creates the draft lead via
  `POST /api/v1/website/leads` with attribution captured from the order URL and
  the referrer header (`src/lib/attribution.ts`, mirroring the backend's
  allowlist — the backend remains the enforcer).
- **Step 3** is driven by the offer's `documentChecklist`; `none` skips it.
  `FileDrop` is a labelled placeholder — real R2 uploads are T17.
- Later steps PATCH the same lead through its draft grant. **Step 4** requests a
  server-authoritative quote (`POST /api/v1/quotes`) and then submits
  (`POST /api/v1/orders`) with one idempotency key generated per draft. A network
  timeout is retried once with the SAME key; a real HTTP response is never turned
  into success. A retryable failure shows "Your order was not saved. Please try
  again." and the confirmation step is reachable only with a server-issued
  reference. A quote failure offers "Request a callback" and creates no order.
- The draft grant and idempotency key live in an httpOnly cookie
  (`src/app/(storefront)/order/draft.ts`). Preview deployments are noindex
  (`VERCEL_ENV=preview`).

### Browser suites

`pnpm --filter site-1 run test:e2e` builds site-1 and runs the Playwright suites
in `e2e/` at desktop and mobile widths; `pnpm --filter site-1 run test:security`
scans the client bundle for a synthetic site key and runs the security suites.
Playwright starts two servers, neither needing a database or a secret:

1. `e2e/crm-stub` — a contract-checking stand-in for the Canadian Plans CRM's
   website API (not the real CRM). It validates every request and its own
   answers with `@canadian-plans/crm-contracts`.
2. the built site-1 server, pointed at the stub with a synthetic site key.

The browser fixture replaces Cloudflare's external script; a synthetic public
key is compiled by the test runner, and no live Siteverify call is made. See
[e2e/README.md](e2e/README.md) for what each suite covers and what only a test
order against the live CRM can show.

### Transactional email design previews

Open `/dev/emails` locally, then select Order received, eSIM ready or Install
booked. The route is also available on Vercel previews and returns 404 in
production, matching the existing component lab policy. Fixtures are fictional;
this route does not send messages.

Templates live in `src/emails`, typed copy/fixtures in `content/emails.ts`.
`renderTransactionalEmail` returns subject, hidden-preheader metadata, HTML and
plain text from validated message data. Real delivery belongs to the backend's
existing outbox/EmailAdapter and requires authoritative order values/action URLs.

After editing the central Canadian Plans tokens:

```bash
pnpm --filter site-1 emails:tokens
pnpm --filter site-1 emails:verify
```

The second command checks previews against the running server on port 3127.
See `docs/EVIDENCE/emails/README.md` for source frames, renderer tests, screenshots
and remaining inbox/asset/business-copy review.
