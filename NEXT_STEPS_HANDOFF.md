# Next steps for the Canadian Plans website: handoff for an AI assistant

## How to work (read first)

- **One task at a time, in the order below.** Before starting a task, tell the owner which task it is, what you plan to change, and ask "Shall I start?". Wait for a yes.
- **Stop after each task.** Report what changed, how you checked it, and anything left open. Ask for confirmation before the next task.
- **Ask, don't guess.** Some tasks need something only the owner has: Figma designs, real reviews, social account links, wording decisions. Ask for it and wait; never invent reviews, prices, claims or links.
- **Read the project rules first:** `AGENTS.md` (repo root), `apps/site-1/AGENTS.md` and `PLATFORM_CONTEXT.md`. They override this note.
- **Git:**
  - Start each task from the latest `main` on a new branch (for example `fix/footer-social-links`).
  - Never push to `main` directly.
  - Open a pull request only when the owner asks.
  - `main` requires the GitHub check `verify` to pass before merging.

## Project facts you will need

- **Code layout:** pnpm monorepo. The website is `apps/site-1` (Next.js 16, React 19, Tailwind v4). Shared UI and design tokens are in `packages/ui` (`packages/ui/src/styles/canadian-plans.css`).
- **Copy lives in `apps/site-1/content/*.ts`,** never written directly in components.
- **Figma file:** https://www.figma.com/design/g4O4uTv3SELlZFBCUw6HTh/Canadian-Plans
  - Page **"Final Degsin"** (node `12:2`) has the 10 designed desktop pages: Home, Home Internet, Mobile, Business, Pre-arrival, Students, From India, Plans, Guides and Guide detail.
  - The developer guide is node `394:388`: type uses only Regular (400) and Medium (500), section labels are blue and sentence case, cards have 24–28px corners, sections are 96px apart and alternate white and `#F2F4F7`.
- **Artwork:** each image and its Figma layer are listed in `apps/site-1/content/final-artwork.ts`. Use the `FinalArt` and `FinalIcon` components (`src/components/shared/final-art.tsx`).
- **Shared page parts:** `FinalFrameHero` and `FinalFrameCallout` in `src/components/shared/`. Reuse them; report any new shared component you create.
- **Run locally:** `cd apps/site-1 && npx next dev --port 3001`.
  - The dev server rewrites `apps/site-1/AGENTS.md` and `apps/site-1/next-env.d.ts`. Restore them with `git checkout -- <file>` before committing.
- **Checks before every commit (run from the repo root):**
  ```bash
  pnpm run typecheck
  ```
  ```bash
  pnpm run lint
  ```
  ```bash
  pnpm run format
  ```
  ```bash
  pnpm run test
  ```
  All four must pass; CI's `verify` job runs the same checks.
- **Visual checks:** look at every page you change at 1440px, 390px and 360px wide. Make sure there is no sideways scrolling, no broken images, and that text and buttons are readable and easy to tap.

---

## Task 1: Delete the finished branches

- **What:** delete the GitHub branches `claude/determined-allen-skugaa` and `new-frontend-design`.
- **Why:** both are fully merged into `main` (pull request #46). Keeping them invites someone to work on an old copy.
- **How:**
  - Ask the owner to click "Delete branch" on https://github.com/Canadian-Plans/canadianplans-web-app/pull/46, and to delete `new-frontend-design` on the repository's Branches page.
  - If you have permission yourself, run `git push origin --delete <branch>`.
- **Done when:** neither branch appears in the repository's branch list.

## Task 2: Deploy the Sanity editor (guide "Page heading" field)

- **What:** deploy the Sanity Studio and schema so editors see the new optional guide field "Page heading" (`heading`).
- **Why:** the field was added in `packages/contracts/src/cms/guide-schema-types.ts`. The site already reads it, but editors can't fill it in until the Studio is redeployed. When it is empty, the page uses the title as its heading, so nothing is broken meanwhile.
- **How:**
  - Find how the Studio is deployed (search the repo and docs for `sanity deploy` or `deploy-schema`).
  - Ask the owner to confirm the project and dataset before deploying. A deploy affects the live editor.
- **Done when:** opening a guide in the Studio shows "Page heading" under the Article tab.

## Task 3: Check the live site after the redesign deploys

- **What:** a full review of the production site after `main` has deployed.
- **Why:** the redesign changed almost every page. Local checks passed, but the live site can differ (real images, real data, caching).
- **How:**
  - Visit each page in the list below at 1440px and 390px; Playwright with Chromium works for this.
  - Check for broken images, horizontal scrolling, overlapping text and broken links.
  - Submit nothing on order forms; only check that they load.
  - Compare the 10 designed pages with their Figma frames.
- **Pages to check:**
  - `/`
  - `/home-internet`, plus `/home-internet/british-columbia`, `/alberta`, `/saskatchewan`, `/manitoba`, `/ontario` and `/vancouver`
  - `/mobile-plans`
  - `/business-internet`
  - `/pre-arrival-sim` and its pages `students`, `from-india`, `plans`, `workers`, `visitors`, `new-immigrants` and `toronto-pearson`
  - `/plans`
  - `/guides` and one guide article
  - `/about`, `/contact`, `/faq`, `/track-order`, `/accessibility`, `/privacy`, `/terms`
  - `/order` and a page that doesn't exist (to see the 404 page)
- **Done when:** you have given the owner a short list of problems, each with the page, the screen width and a screenshot. Fix them only after the owner confirms.

## Task 4: Bring the pages without Figma frames fully in line with the design

- **What:** these pages have no Figma frame of their own: About, Contact, FAQ, Track order, Accessibility, the province and city internet pages, and the pre-arrival audience pages (workers, visitors, new-immigrants, toronto-pearson). They currently reuse the final hero, callout and type styles.
- **Why:** reusing existing parts gets them close, but only a real design makes them match exactly.
- **How:**
  1. Ask the owner whether Figma frames exist or will be made for these pages.
  2. If yes, implement each frame one page at a time. Use the Figma tools `get_design_context` and `get_screenshot`, and reuse the existing components and tokens.
  3. If no, propose small, specific improvements per page, each with a before/after screenshot, and wait for approval.
- **Done when:** every page the owner approved matches its frame, or the approved proposal, at 1440, 390 and 360.

## Task 5: Mobile designs

- **What:** the Figma file has no mobile layouts. The developer guide says "Mobile layouts are not designed yet".
- **Why:** current phone layouts were worked out from the desktop designs. A designed mobile version gives a clear target to check against.
- **How:**
  - Ask the owner whether a designer will produce mobile frames.
  - When they exist, compare each page at 390px against its frame and fix the differences one page at a time.
  - Until then, take no action on this task.
- **Done when:** each page with a mobile frame matches it at 390px.

## Task 6: Real customer reviews (testimonial sections)

- **What:** Figma has testimonial sections on Home, Pre-arrival and From India. They are hidden on purpose.
- **Why:** project rules require verified, consented reviews; fake or placeholder reviews are not allowed. Real reviews help visitors trust the site enough to order.
- **How:**
  - Ask the owner for real reviews: name or initials, the quote, consent, and a photo if any.
  - Store them in content. The home list was removed as unused, so add a typed list back in `content/home-redesign.ts` or a new `content/testimonials.ts`.
  - Build the section from the Figma frame and show it only when the list is not empty.
- **Done when:** the sections show real reviews and nothing renders when the list is empty.

## Task 7: Settle wording differences between Figma and the site

- **What:** a few lines on the site differ from Figma, for example:
  - "Nothing payable to Canadian Plans…" on the site vs "$0 to submit" in Figma;
  - "Internet up to 2 Gbps" vs "Canada's fastest internet";
  - the Plans heading, where Figma has the typo "Canadas Best Pre Arrival plans".
- **Why:** the site wording was likely changed on purpose for legal or compliance reasons. The owner must decide which wording is correct.
- **How:**
  - Make a table: page, Figma text, site text, and a recommendation (keep the site's wording where it is a claim that can't be proven).
  - Change only what the owner approves, in the `content/*.ts` files.
- **Done when:** the owner has decided each line and the approved changes are made.

## Task 8: Footer social links

- **What:** the Figma footer has social media icons; the site footer has none.
- **Why:** there were no real account links, so they were left out on purpose.
- **How:**
  - Ask the owner for the exact account URLs.
  - Add them to the footer content in `content/site-chrome.ts` and render the icons from Figma, using links that open the account.
  - Skip any network without a real account.
- **Done when:** the footer shows icons only for real accounts, and each link works.

## Task 9: Small text and small tap targets on phones

- **What:** a mobile audit found:
  - 11px labels: step numbers on the From India and Students pages, plan card labels and tags on the province internet pages, and "USA + CANADA" on Students;
  - links only 20px tall: in the footer and breadcrumbs.
- **Why:** text under 12px is hard to read, and tap targets under about 44px are hard to hit on phones. This is an accessibility issue (WCAG 2.2 target size).
- **How:**
  - Raise these labels to at least 12px.
  - Give the footer and breadcrumb links at least 44px of tappable height (padding, not a larger font), keeping the Figma look on desktop.
  - Change only the elements listed, then re-check at 390px and 360px.
- **Done when:** a re-run of the audit shows no text under 12px and no listed link under 44px tall on phones, and desktop still matches Figma.
