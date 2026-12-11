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

/**
 * The Final Degsin site footer, used on every page. Routes outside the Final Degsin
 * frames keep the support links Figma's footer leaves out (track, search, about and
 * cookie settings), so those pages stay reachable.
 */
export const siteFooter: FooterContent = {
  ...footerContent,
  layout: 'final',
  description:
    'SIM cards, phone plans and home internet for newcomers to Canada. Get connected before you arrive, with no online payment.',
  contactLinks: [
    { label: '+1 778-682-3771', href: 'tel:+17786823771' },
    { label: 'info@canadianplans.com', href: 'mailto:info@canadianplans.com' },
    { label: '9981 Whalley Blvd, Surrey, BC', href: '/contact' },
  ],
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

/** Footer links exactly as on the Final Degsin frames. Privacy includes the cookie settings control. */
export const finalSiteFooter: FooterContent = {
  ...siteFooter,
  groups: siteFooter.groups.map((group) => ({
    ...group,
    links: group.links.filter(({ href }) => !['/track', '/search', '/about'].includes(href)),
  })),
  legal: siteFooter.legal.filter(({ href }) => href !== '#cookie-settings'),
};

/** `/plans` has no catalogue of its own: it sends the visitor to the plan pages. */
export const plansHub = {
  title: 'Plans',
  description: 'Choose a plan type to see every plan and its monthly price.',
  planTitle: 'Plan details',
  planDescription: 'Plans are listed by type. Choose one to see every plan and its monthly price.',
  links: siteChrome.navigation.filter((link) => link.href !== '/guides'),
} as const;
