# Canadian Plans storefront design system

Use the **Final Degsin** page of the Canadian Plans Figma file for storefront layout, type hierarchy, section order and artwork placement. The spelling below matches Figma so the page is easy to find. [Open Final Degsin](https://www.figma.com/design/g4O4uTv3SELlZFBCUw6HTh/Canadian-Plans?node-id=207-359)

## Find a page

| Storefront route              | Final Figma frame                                                                                                                                                          |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                           | [Home](https://www.figma.com/design/g4O4uTv3SELlZFBCUw6HTh/Canadian-Plans?node-id=207-360)                                                                                 |
| `/pre-arrival-sim`            | [Pre-arrival SIM](https://www.figma.com/design/g4O4uTv3SELlZFBCUw6HTh/Canadian-Plans?node-id=251-2)                                                                        |
| `/home-internet`              | [Home Internet](https://www.figma.com/design/g4O4uTv3SELlZFBCUw6HTh/Canadian-Plans?node-id=327-794)                                                                        |
| `/mobile-plans`               | [Mobile Plans](https://www.figma.com/design/g4O4uTv3SELlZFBCUw6HTh/Canadian-Plans?node-id=330-911)                                                                         |
| `/business-internet`          | [Business Internet](https://www.figma.com/design/g4O4uTv3SELlZFBCUw6HTh/Canadian-Plans?node-id=335-785)                                                                    |
| `/guides`                     | [Guides](https://www.figma.com/design/g4O4uTv3SELlZFBCUw6HTh/Canadian-Plans?node-id=339-776)                                                                               |
| `/pre-arrival-sim/students`   | [International students](https://www.figma.com/design/g4O4uTv3SELlZFBCUw6HTh/Canadian-Plans?node-id=359-767)                                                               |
| `/pre-arrival-sim/from-india` | [From India](https://www.figma.com/design/g4O4uTv3SELlZFBCUw6HTh/Canadian-Plans?node-id=377-907)                                                                           |
| `/pre-arrival-sim/plans`      | [Pre-arrival SIM Plans](https://www.figma.com/design/g4O4uTv3SELlZFBCUw6HTh/Canadian-Plans?node-id=379-902)                                                                |
| `/guides/[slug]`              | [Guide detail](https://www.figma.com/design/g4O4uTv3SELlZFBCUw6HTh/Canadian-Plans?node-id=386-854), implemented with the example slug `foreign-phone-compatibility-canada` |
| `/faq`                        | [FAQ](https://www.figma.com/design/g4O4uTv3SELlZFBCUw6HTh/Canadian-Plans?node-id=408-2185)                                                                                 |

## Foundations

The [storefront theme](../../../packages/ui/src/styles/canadian-plans.css) defines the CSS values. Edit the token for a shared design change. The [frame tokens](../../../packages/ui/src/styles/canadian-plans-frames.css) group measurements for shared chrome, heroes and individual pages. Add a page-specific value there when a frame needs its own dimensions.

| Role             | Implementation                                                                                                                                                                                                                      |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Action and focus | `--cp-color-blue` (#2457FF) for primary actions and links. `--cp-focus-color` for keyboard focus.                                                                                                                                   |
| Text and borders | `--cp-color-ink` (#111827) for headings, `--cp-color-muted` (#5B6170) for secondary text, `--cp-color-line` (#E5E7EB) for separators. Use `--cp-color-control-border` for interactive boundaries.                                   |
| Section surfaces | Use the frame’s white, grey, blue, mint or amber surface. The `--cp-figma-tint-*` tokens include matching border colors. Feedback has separate text, border and background tokens.                                                  |
| Typography       | [Google Sans Flex](../src/lib/fonts.ts). The `--text-cp-figma-*` families group size, line height, weight and tracking by display, headline, title, body and label. Frame-specific headings can have their own metrics.             |
| Layout           | `cp-figma-container` centers content. Its 74rem maximum gives 128px side margins at 1440px. Phone gutters are 20px at 360px and 390px, then widen with the viewport. Article text and full-width backgrounds have their own widths. |
| Controls         | Reuse the shared button, link and disclosure styles. `--cp-figma-control` is 44px and `--cp-figma-radius-input` is 12px. Keep visible focus and the component’s disabled, selected and error states.                                |

## Components and content

- Start with the [Canadian Plans UI exports](../../../packages/ui/src/canadian-plans.ts) for buttons, chips, breadcrumbs, plan cards and FAQ disclosures. Their [component styles](../../../packages/ui/src/styles/canadian-plans-components.css) load with the theme through the [storefront CSS entry](<../src/app/(storefront)/globals.css>).
- Compose site navigation, the footer, split heroes and closing callouts from the [shared storefront components](../src/components/shared/). For example, [FinalFrameHero](../src/components/shared/final-frame-hero.tsx) accepts typed copy, a media slot and an optional price badge. Home and the guide article have distinct hero compositions.
- Keep route-specific sections with their [App Router route group](../src/app/) or [feature components](../src/components/). Keep shared UI independent of page copy. Use [typed content](../content/) and the guide CMS for text and the catalogue for commercial terms.
- Fit original artwork to the slot in the relevant final frame. Final Degsin artwork, the Home Internet map and badge icons are exported to `public/design/final` and listed in the [final artwork content](../content/final-artwork.ts) with their Figma node ids. Render them with `FinalArt` (slot-filling art) or `FinalIcon` (badge icons) from the [shared component](../src/components/shared/final-art.tsx), inside a slot that carries `cp-final-art-slot`. Keep the working province links. Publish testimonials when verified reviews are available.

## Verify a change

Compare the rendered route at **1440px** with its linked frame, checking the section sequence, content edges, typography and media dimensions. The final page supplies desktop frames. Check the implemented responsive layout at **390px and 360px**, including long headings, card stacking, navigation, and horizontal scrolling inside comparison tables. Exercise controls with the keyboard and check focus, text contrast and document overflow.
