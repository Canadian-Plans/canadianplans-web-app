# This repository is the Canadian Plans storefront only

Written 2026-11-12. Keep it current.

## What changed

Until 2026-11-12 this repository held the whole platform: backend, admin,
storefront, jobs and shared packages. The owner split it:

- **Backend and admin** now live in `Canadian-Plans/canadianplans-crm` (a copy
  of the GT Sales CRM, renamed for Canadian Plans). That repository is the only
  place backend and admin work happens.
- **This repository** keeps the storefront `apps/site-1` and the shared
  packages it uses: `packages/contracts`, `packages/ui`, `packages/types` and
  `packages/config`.

Removed here: `apps/backend`, `apps/admin`, `jobs`, `packages/db`,
`packages/adapters`, `packages/observability`, `railway.json`, the three backup
workflows and the backup and recovery scripts. They remain in this
repository's git history.

## How the storefront talks to the CRM (rewired 2026-11-12)

`apps/site-1` calls the CRM's website API through the typed client in
`@canadian-plans/crm-contracts` (`packages/crm-contracts`, a copy of the CRM's
`packages/contracts`; see its README for how to refresh it). The old
`packages/contracts` stays only for the province helpers and the Sanity schema
types; its client and API schemas are no longer used.

| Storefront                 | CRM                                                                                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Plan list on `/order`      | `GET /website/plans`, turned into the form's offers by `src/lib/offers.ts`.                                                                 |
| Pre-arrival SIM order      | Lead type `sim_order`: a draft that is saved, resumed, takes document uploads and is submitted with the same `PATCH` (`submit: true`).      |
| Internet order             | Lead type `internet`: sent once, on submit (`POST /website/leads` with `submit: true`).                                                     |
| Mobile order               | The CRM saves one `mobility` lead and accepts a licence upload or SIN for its credit check.                                                 |
| Price on the review step   | The plan's current price from the plan list. There is no quote: the CRM reads the price again and freezes it on the order at submit.        |
| "Request a callback"       | A `contact_message` lead, `payload.kind = 'callback_request'`.                                                                              |
| Contact form on `/contact` | A submitted `contact_message` with `payload.kind = 'website_contact'`. The CRM queues mail to the site’s `WEBSITE_CONTACT_INBOXES` address. |
| Province wish list         | A `contact_message` lead, `payload.kind = 'region_waitlist'`.                                                                               |
| `/track`                   | The CRM's tracking routes: email code, the customer's orders, a change request, passport and visa uploads.                                  |
| Consent                    | `consentVersion` on the lead: the privacy version on a draft; privacy, terms and (mobile) credit-check versions joined by `;` on submit.    |

What a plan needs in the CRM admin (Settings → Plans) for the storefront to show
it fully: custom plan properties marked "Show on website" with the keys
`custom_product_key` (the key the static pages link with), `custom_regions`
(province codes, comma-separated; absent = everywhere), `custom_product_title`,
`custom_best_for`, `custom_features` (one per line) and `custom_promotion`. A
plan without them still lists and orders, under its name.

The site key needs the scopes `leads:write`, `uploads:customer` and `tracking`.
The backend's bot check is Cloudflare Turnstile; the widget's action names are
the CRM's (`lead-save`, `upload-intent`, `upload-finalize`, `tracking-request`,
`tracking-verify`, `identity-submit`).

### Checkout and tracking limits

- **Marketing opt-in**: no website route records it, so the checkbox was
  removed from the review step.
- **Plan-specific documents for internet and mobile** are collected by staff.
  By default an advisor arranges mobile verification. Leave the server variable
  `SITE_1_ONLINE_IDENTITY` unset until the revised consent and policies ship.
  With that variable set to `true`, mobile customers can send a driver's licence or SIN for the credit check
  after the CRM saves their order. A short-lived grant tied to the current
  order cookie authorizes that step. The licence uses a signed upload and
  checksum verification. The SIN is sent to the CRM's encrypted identity
  store. Customers can finish and provide their ID through an advisor later.
  The CRM needs identity storage and document storage configured for both
  methods to work. The published terms and privacy policy currently describe
  government-issued ID. Before releasing this flow, approve the wording for
  optional SIN and date-of-birth collection and release the matching consent
  version.
- **"We need something from you" requests and their answers**, the order
  progress steps, payment state and "last updated" on `/track`: the CRM does
  not send them. `/track` shows the status in the CRM's words and lets the
  customer change name, phone, arrival date and address in Canada.
- **Internet province** is not a field of the CRM's internet form; the postal
  code and the plan chosen carry it.

## What the browser suites cover

`pnpm run test:e2e` builds the storefront and runs its Playwright suites
(`apps/site-1/e2e`, see the README there) at a desktop and a mobile width, then
the client-bundle security check (`test:security`). CI runs both after the
build. They need no database and no secret.

The storefront in these runs talks to a **stub of the CRM's website API**
(`apps/site-1/e2e/crm-stub`), not to the real CRM. The stub validates every
request with the schemas of `@canadian-plans/crm-contracts` and checks its own
answers against the same package, enforces the site key, the draft and customer
grants, `Idempotency-Key` replay and conflict, and the lead-type rules the
storefront depends on. Covered:

- **SIM order**: plan, details, documents (a real PDF and PNG through the signed
  upload; a wrong file type refused), the plan's price on the review step, the
  `MS-` reference on the confirmation, and what the CRM received (lead type,
  plan, form, consent versions, attribution from the URL).
- **Resume**: a reload mid-draft restores the details; changing the plan.
- **Internet and mobile orders**: nothing is sent before submit, then exactly
  one `POST /website/leads` with `submit: true` and an `Idempotency-Key`.
  Mobile checkout then sends licence or SIN to the same lead, and a retry of
  that step leaves the original order in place.
- **When it goes wrong**: field errors, a plan withdrawn or repriced before
  submit, a lost answer retried under the same key (one order),
  `idempotency_conflict`, a 503, an expired, unknown, submitted or forged
  draft, the province wish list, "Request a callback", the CRM down.
- **`/track`**: code, order list, order details, a change request (the four
  allowed details only), a passport upload, a wrong code, an expired session, an
  order that can no longer change.
- **Accessibility** (axe, no serious or critical findings) on every step of the
  order form and of tracking, the security headers, and that the site key never
  reaches the browser.

What they cannot show is that the real CRM behaves as the stub does: its
database, emails, rate limits, real Turnstile verification and real storage are
not in these runs.

## What is not done yet

- **Tried against the live CRM on 2026-11-26:** one SIM order (`MS-1`), one
  internet and one mobile order went from the live site
  into the CRM with their campaign attribution, each sent its Order received
  email once the owner switched that automation on, and `/track` sent its
  codes. See [LAUNCH_NEXT.md](LAUNCH_NEXT.md).
- **`/order/pre-arrival` and `/order/home-internet`** were preview-only pages
  before the split and still are.
- **The old `packages/contracts`** can be cut down to the province helpers and
  `cms/` once nothing else imports it.
- **Campaign attribution** (`utm_*`, partner code), since 2026-11-26: a
  campaign link to any page is remembered for the visit in the essential session
  cookie `cp_campaign` (`src/proxy.ts`, disclosed in privacy version 3), and the
  order form carries it across choosing a plan type, a province and a plan
  (`orderHref` in `src/lib/attribution.ts`). The lead records the campaign and
  the page it landed on. The CRM keeps a landing page only if it is on its
  route list (`apps/backend/src/leads/attribution.ts` there).

## What comes next

The plan for the next session is [LAUNCH_NEXT.md](LAUNCH_NEXT.md) (written
2026-11-26): test orders of all three kinds passed on the live site; next are
search engine registration, the credit-check consent version, Resend delivery
reports and the launch posts.

## Reading the older documents

`PLATFORM_CONTEXT.md`, `docs/REQUIREMENTS.md`, `docs/IMPLEMENTATION_PLAN.md`,
`docs/BUILD_TASKS.md`, the ADRs, runbooks and evidence describe the whole
platform as it was. Their backend, admin, database and backup sections are
history; the storefront sections and the invariants that bind a website (no
database access, no price trusted from the browser, no PII in logs, no secrets
in the browser) still apply.

## Guides in Sanity (since 2026-12-02)

The 19 guides, the 8 guide cards for other pages and their 16 covers are in the
Sanity project `rzso02w8`, dataset `production`, as `guide` and `guideLink`
documents. The storefront reads them once `NEXT_PUBLIC_SANITY_PROJECT_ID` and
`NEXT_PUBLIC_SANITY_DATASET` are set on Vercel, and falls back to the repo copies in
`apps/site-1/content/guides*.ts` when Sanity is unset, unreachable or a document
does not fit. Editors work in the Studio at `/studio`, which also needs the site's
address as a Sanity CORS origin. Design, fallback rules and the remaining owner
steps: [the guides spec](superpowers/specs/2026-12-02-guides-in-sanity.md).

**Sanity is now behind the code (2 December 2026).** The guides in Sanity are the
19 articles as they stood on 2 December 2026 before the SEO pass. The repo
copies in `apps/site-1/content/guides*.ts` now have new titles, descriptions, links and
facts for those 19 guides, plus 10 new guides (`guides-dec-2026.ts`) and their index
cards. The owner must **not** add `NEXT_PUBLIC_SANITY_PROJECT_ID` and
`NEXT_PUBLIC_SANITY_DATASET` on Vercel until a session has copied these guides
into Sanity (the repo-to-Sanity export in `src/lib/guides/sanity-export.ts` does
the conversion), or the live site would go back to the old text. Until then
the site keeps serving the repo copies.
