import { chromeContent, footerContent, type ChromeContent, type FooterContent } from './components';

/**
 * One header for every redesigned page (15 October 2026). `planHref` and the promo are the
 * only per-page parts; everything else links to real pages.
 */
export const siteChrome: ChromeContent = {
  ...chromeContent,
  phone: { ...chromeContent.phone, href: '/contact' },
  track: { ...chromeContent.track, href: '/track' },
  contact: { ...chromeContent.contact, href: '/contact' },
  help: { ...chromeContent.help, href: '/faq' },
  promoLink: { ...chromeContent.promoLink, href: '/pre-arrival-sim#plans' },
  navigationLabel: 'Main navigation',
  mobileNavigationLabel: 'Canadian Plans menu',
  navigation: [
    { label: 'Pre-arrival Plans', href: '/pre-arrival-sim' },
    { label: 'Home Internet', href: '/home-internet' },
    { label: 'Mobile Plans', href: '/mobile-plans' },
    { label: 'Business Internet', href: '/business-internet' },
    { label: 'Guides', href: '/guides' },
  ],
};

/** Header with a page-specific promo strip. */
export const siteChromeWithPromo = (
  promo: string,
  link: { readonly label: string; readonly href: string },
): ChromeContent => ({
  ...siteChrome,
  promo,
  promoLink: link,
  promoMobileLabel: link.label,
});

/**
 * One footer for every page, as in the final homepage design (16 October 2026):
 * Plans / Help / Company columns and the email sign-up (preview only, nothing is sent).
 * Only real destinations: Careers waits for a careers page, and there are no social links
 * until a WhatsApp business number is published (owner decision 22 Oct 2026).
 */
export const siteFooter: FooterContent = {
  ...footerContent,
  description:
    'Canadian SIM cards, phone plans and home internet for newcomers. Authorized Rogers, Fido and Chatr reseller for eSIM plans you order before you arrive, and authorized sales agent for home internet and mobile. Nothing is paid online.',
  contactLines: ['+1 778-682-3771', 'info@canadianplans.com', '9981 Whalley Blvd, Surrey, BC'],
  social: [],
  groups: [
    {
      title: 'Plans',
      links: [
        { label: 'Pre-arrival Plans', href: '/pre-arrival-sim' },
        { label: 'Home Internet', href: '/home-internet' },
        { label: 'Mobile Plans', href: '/mobile-plans' },
        { label: 'Business Internet', href: '/business-internet' },
      ],
    },
    {
      title: 'Before you arrive',
      links: [
        { label: 'International students', href: '/pre-arrival-sim/students' },
        { label: 'Work permit holders', href: '/pre-arrival-sim/workers' },
        { label: 'New permanent residents', href: '/pre-arrival-sim/new-immigrants' },
        { label: 'Visitors and Super Visa', href: '/pre-arrival-sim/visitors' },
        { label: 'Moving from India', href: '/pre-arrival-sim/from-india' },
      ],
    },
    {
      title: 'Help',
      links: [
        { label: 'Find my plan', href: '/pre-arrival-sim#plans', finder: true },
        { label: 'FAQ', href: '/faq' },
        { label: 'Guides', href: '/guides' },
        { label: 'Contact us', href: '/contact' },
        { label: 'Track order', href: '/track' },
        { label: 'Search', href: '/search' },
        { label: 'About us', href: '/about' },
        { label: 'Who you buy from', href: '/about#carriers' },
      ],
    },
  ],
  newsletter: {
    title: 'Get plan deals by email',
    body: 'Occasional offers, no spam. Unsubscribe anytime.',
    label: 'Your email',
    placeholder: 'you@email.com',
    action: 'Sign up',
    invalid: 'Enter a valid email address.',
    preview: 'Thanks! Email sign-ups open soon. Nothing was sent or saved.',
    failed: "We couldn't complete that request. Please try again.",
  },
  copyright:
    '© 2026 Canadian Plans. Rogers, Fido and Chatr are trademarks of their respective owners.',
  legalLabel: 'Legal links',
  legal: [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Accessibility', href: '/accessibility' },
    { label: 'Sitemap', href: '/sitemap.xml' },
    { label: 'Cookie settings', href: '#cookie-settings' },
  ],
};

/** `/plans` has no catalogue of its own: it sends the visitor to the plan pages. */
export const plansHub = {
  title: 'Plans',
  description: 'Choose a plan type to see every plan and its monthly price.',
  planTitle: 'Plan details',
  planDescription: 'Plans are listed by type. Choose one to see every plan and its monthly price.',
  links: siteChrome.navigation.filter((link) => link.href !== '/guides'),
} as const;
