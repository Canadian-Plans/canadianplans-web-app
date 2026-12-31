import type { FaqItemContent } from '@canadian-plans/ui/canadian-plans';
import type { RedesignAssetKey } from './home-redesign';

/**
 * Category landing kit (24 October 2026): the content shape every category landing page
 * (home internet, mobile, pre-arrival) fills. Research, blueprint and card pattern are in
 * docs/LANDING_PAGES.md. Prices in this content are display copies of the catalogue; the
 * order flow re-reads every price from the backend.
 */

export type LandingFaq = FaqItemContent;

export interface LandingLink {
  readonly label: string;
  readonly href: string;
}

/**
 * One plan card (Mobbin pricing pattern): tag on the top edge for the highlighted card,
 * name, one line of context, price, sub-line, button, then an "Includes" tick list.
 */
export interface LandingPlanCard {
  readonly id: string;
  readonly href: string;
  readonly featured: boolean;
  readonly tag?: string;
  readonly eyebrow?: string;
  readonly name: string;
  readonly context: string;
  readonly fromLabel?: string;
  readonly currency: string;
  readonly price: string;
  readonly period: string;
  readonly priceNote: string;
  readonly action: string;
  readonly includesTitle: string;
  readonly includes: readonly string[];
}

/** Everything a category's landing pages share. */
export interface LandingKitShared {
  readonly key: string;
  readonly skip: string;
  readonly mainId: string;
  readonly breadcrumbLabel: string;
  readonly separator: string;
  readonly faqIntro: {
    readonly id: string;
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly helpTitle: string;
    readonly helpBody: string;
    readonly helpAction: LandingLink;
    readonly symbols: { readonly expand: string; readonly collapse: string };
  };
  readonly final: { readonly icon: RedesignAssetKey; readonly secondary: LandingLink };
  readonly stickyButton: string;
  readonly related: { readonly title: string; readonly links: readonly LandingLink[] };
}

/** What one page (the category page, or a province page) decides for itself. */
export interface LandingKitPage {
  readonly path: string;
  readonly title: string;
  readonly description: string;
  readonly breadcrumb: readonly { readonly label: string; readonly href?: string }[];
  readonly hero: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    /** Offer bullets under the lead; empty when the page has none. */
    readonly bullets: readonly string[];
    readonly primary: LandingLink;
    readonly secondary: LandingLink;
    readonly price: string;
    readonly chips: readonly string[];
    readonly badge: { readonly top: string; readonly price: string; readonly suffix: string };
  };
  /** The plans block's heading and the rows under the cards; the cards come from the page. */
  readonly plans: {
    readonly eyebrow: string;
    readonly title: string;
    readonly lead: string;
    readonly date: string;
    readonly cardsLabel: string;
    readonly promoLabel?: string;
    readonly promo?: string;
    readonly includesTitle: string;
    readonly includes: readonly string[];
    readonly aside?: {
      readonly title: string;
      readonly body: string;
      readonly action: LandingLink;
    };
  };
  readonly faq: readonly LandingFaq[];
  readonly final: {
    readonly title: string;
    readonly subtitle: string;
    readonly primary: LandingLink;
  };
  readonly sticky: { readonly title: string; readonly detail: string };
  /** Extra link row above the shared related links (other provinces, other categories). */
  readonly moreLinks?: { readonly title: string; readonly links: readonly LandingLink[] };
}

export const landingFaqIntro = (title: string) =>
  ({
    id: 'faq',
    eyebrow: 'FAQ',
    title,
    lead: 'Still unsure? An advisor can answer in a quick call, at no cost.',
    helpTitle: 'Prefer to ask a person?',
    helpBody: 'Call, email or send us a message and an advisor replies the same day.',
    helpAction: { label: 'Talk to an advisor', href: '/contact' },
    symbols: { expand: '+', collapse: '×' },
  }) as const;

export const landingChrome = {
  skip: 'Skip to main content',
  mainId: 'landing-main',
  breadcrumbLabel: 'Breadcrumb',
  separator: '/',
} as const;
