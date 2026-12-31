# Storefront plans and lead flow

See the [design system](DESIGN_SYSTEM.md) for the current page layouts.

## How plans work across the site

One source, three readers, no hand-copied prices in page code:

```
packages/adapters/src/static-catalogue/site-1-plans.ts   (ADR 0005: the catalogue)
        │  catalogue sync every 300 s → products + immutable offer_versions (backend)
        ├──► /api/v1/website/offers  ──► /order (plan list, quote, lead, order)
        │
apps/site-1/content/home-internet.ts  (display copy of the internet plans; ids = productKey)
        ├──► content/home-internet-landing.ts ──► /home-internet, /home-internet/<province>
        └──► content/landing/internet.ts      ──► /home-internet/vancouver, /ontario
apps/site-1/content/mobile-plans.ts   (display copy of the mobile plans)  ──► /mobile-plans
apps/site-1/content/pre-arrival.ts    (display copy of the eSIM plans)    ──► /pre-arrival-sim
```

Rules:

- A plan's `id` in storefront content equals its `productKey` in the catalogue. The
  storefront links `/order?plan=<id>&category=<type>&province=<code>`; `/order` resolves
  the plan from the backend's published offers, never from the page (invariant 4).
- Region = province (`SK`, `MB`, `BC`, `AB`) for internet and TV; `CA` for mobile and
  pre-arrival. Promotions are per province and frozen into each offer version (D3).
- Display content is checked against the catalogue by tests
  (`static-catalogue.test.ts` pins every price; `internet-order-summary.test.ts` and
  `plan-finder-flow.test.ts` read the content). A price change is one commit that
  touches the catalogue, the content file and `docs/LAUNCH_PLANS.md`.
- Verified against canadawideinternet.com on 23 October 2026: internet and TV match in
  every province (BC/AB $70/$80/$115/$140, SK $50/$60/$90, MB $90/$100/$150) with the
  same offers (SK two months free; MB/BC/AB no upfront payment, first bill 15 days after
  install, 2-year price lock, 15-day trial). **Mobile did not match** and was updated:
  5G+ Complete 100 GB $55, 175 GB $60 (limited time), Unlimited $90, all with a $10
  pre-authorised payment discount included, 5-year price lock and AI scam protection.
  Canada Wide also says "connected in as little as 2 days" and "we call within 24 hours";
  the storefront keeps "about 3 days" for installation (owner's earlier copy) and now
  says "within 24 hours" for the call. Confirm the install claim with the owner.

## How a lead reaches the database

```
storefront /order (server action, never the browser)
   1. POST /api/v1/website/leads        → leads row: workspace_id, status=incomplete,
      contact (name, email, phone, country), form.payload (versioned, per category),
      attribution (sanitised UTM/partner/landing path), consent_version, product_id
      → response: draftGrant (lets this visitor resume their own draft)
   2. PATCH /api/v1/website/leads/:id   → same row updated on every save
   3. POST /api/v1/website/quotes       → server-priced quote for the chosen offer version + province
   4. POST /api/v1/website/orders       → order with frozen commercial snapshot, lead → submitted,
      acknowledgement email + analytics events through the outbox (invariant 7)
```

What each category's `form.payload` carries (ADR 0005 D7, mirrored from Canada Wide):

| Category         | Fields sent                                                                                                                                                                                            | Documents                         |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------- |
| Internet and TV  | full name, date of birth (18+), email, phone, service street address, apt/unit, city, postal code (must belong to the chosen province), current provider, preferred installation time, contact consent | none; advisor confirms address    |
| Mobile BYOD      | plan, number of lines (1–10), full name, email, phone, current provider, keep my number, eSIM or SIM, address, city, postal code; then ID type + ID file + credit-check consent                        | `government_id` via signed upload |
| Pre-arrival eSIM | full name, email, phone with country, current country, destination, arrival date                                                                                                                       | none                              |

Province a visitor looked at is counted PII-free (`region_selected`), and a visitor in a
province without plans leaves an email in `region_waitlist` (D5). No price travels from
the browser; no payment is taken on any plan.

## Open for the owner

- Photos for the three image rows and the hero (slots are labelled in the page).
- The "connected in 2 days" versus "about 3 days" install claim.
- Real, consented customer reviews before any rating or testimonial appears.
