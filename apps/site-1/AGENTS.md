# Canadian Plans design tasks

These instructions apply to Figma foundation and page implementation work in
this app. Keep the repository architecture and tenant/security invariants from
[PLATFORM_CONTEXT.md](../../PLATFORM_CONTEXT.md). Use the
[storefront design system](docs/DESIGN_SYSTEM.md) for frame IDs, shared styles,
component ownership and visual checks.

1. Work on the routes requested. Use the corresponding final frame for each route.
2. Retrieve the Figma frame and its screenshot using the design-to-code skill.
   Inspect visible child frames when the parent context is sparse.
3. Compare desktop at 1440 pixels. Check responsive behavior at 390 and 360 pixels.
   Keep keyboard-accessible horizontal scrolling inside the relevant component.
4. Reuse the storefront tokens and shared components documented in the design system.
5. **Rendering.** Server components by default. Introduce client components
   only for browser state, events or forms; keep server-only data/credentials
   outside browser bundles.
6. **Content.** All new page copy, labels, messages, alt text and local plan
   fixtures live in typed files under this app's `/content`, imported through
   `@content/*`. Pass content into components; never embed page copy in JSX.
   Derive offer shapes from existing contracts. Fixtures are marked
   `previewOnly`; real commercial values remain backend-authoritative. Move
   legacy inline copy only when that page is explicitly requested.
7. **Reuse.** Inspect and compose existing `@canadian-plans/ui` primitives and
   app components before adding one. Keep generic primitives in the shared
   package and page compositions in this app. List every new shared component
   in the completion report; say "none" when none were added.
8. **Preview forms.** New forms in design tasks are UI only for now: validate
   client-side, retain input/errors, and submit to a typed stub server action.
   The stub performs no persistence, email or real order operation and reports
   a preview result, never a real order confirmation. Existing integrated
   `/order` and `/track` behavior stays intact unless explicitly tasked to
   change it. Real integration is a separate authorized task with server-side
   validation and the platform's existing contracts.
9. **Completion.** For an implemented page, screenshot it at 390 and 1440,
   compare desktop against its final frame and inspect mobile reflow, fix every in-scope
   visual/asset mismatch, then report any remaining ambiguity or blocker.
   Verify interaction states, keyboard use, contrast, asset geometry and no
   horizontal scroll. Run checks appropriate to the change. If screenshot
   access is blocked, report it and leave visual verification outstanding.
   Foundation-only work reports tokens and checks, without claiming a page was
   built or screenshot-verified.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
