import type { FaqItemContent } from '@canadian-plans/ui/canadian-plans';
import type { ChromeContent } from './components';
import { legalAssets } from './legal';
import { organizationContent } from './organization';
import { siteChrome } from './site-chrome';

/**
 * Business Internet preview page (Electric Blue, 14 October 2026). Noindex design preview.
 * Bracketed values are open business inputs (pricing, install timelines, static IP
 * availability) and must be confirmed before publication. The quote form is a UI stub:
 * nothing is stored or sent.
 */
export const businessCopy = {
  title: 'Business Internet | Canadian Plans',
  skip: 'Skip to main content',
  quote: {
    eyebrow: 'GET A QUOTE',
    title: 'Request a business internet quote',
    description:
      'Share your business postal code and what you need. An advisor checks the available services and confirms the price and terms with you.',
    helpTitle: 'Prefer to talk it through?',
    helpBody: 'An advisor can help you work out what to include in your quote request.',
    previewNote: 'Design preview: this form is not connected yet and sends nothing.',
    businessName: { label: 'Business name *', placeholder: 'Your business name' },
    name: { label: 'Contact name *', placeholder: 'First and last name' },
    email: { label: 'Work email *', placeholder: 'you@business.com' },
    phone: {
      label: 'Phone (optional)',
      placeholder: 'Include country code',
    },
    postalCode: { label: 'Business postal code *', placeholder: 'e.g. V3T 0G9' },
    need: { label: 'Service needed *', placeholder: 'Choose a service' },
    serviceArea: 'Ask about business internet in BC, Alberta, Saskatchewan and Manitoba.',
    notes: {
      label: 'Anything else? (optional)',
      placeholder: 'Tell us about your team, opening hours or preferred installation date.',
    },
    updates:
      'Email me occasional updates from Canadian Plans (optional). You can unsubscribe at any time.',
    privacyLead: 'We use these details to respond to your quote request. Read our ',
    privacyLink: { label: 'Privacy Policy', href: '/privacy' },
    submit: 'Request a quote',
    pending: 'Checking…',
    result:
      'Preview only: your details look complete, but this form is not connected yet and nothing was sent. Call or email us for a real quote.',
    retry: 'Something went wrong. Please try again, or call or email us.',
    errors: {
      businessName: 'Enter your business name.',
      name: 'Enter your name.',
      email: 'Enter a valid email address, like you@business.ca.',
      phone: 'Enter a valid phone number, or leave it empty.',
      postalCode: 'Enter a Canadian postal code, like V3T 1Z2.',
      need: 'Choose what you need.',
      notes: 'Keep this under 2,000 characters.',
    },
  },
} as const;

export const businessAudiences = {
  eyebrow: 'Who it’s for',
  title: 'Internet for the way you work',
  description: 'Tell us how your team uses the connection so we can discuss suitable options.',
  items: [
    {
      label: 'Shops & restaurants',
      title: 'Payments and guest WiFi',
      art: 'business' as const,
      body: 'Tell us about your payment terminals, online orders and guest WiFi so we can discuss suitable options.',
    },
    {
      label: 'Offices & clinics',
      title: 'Calls and shared tools',
      art: 'phoneTalk' as const,
      body: 'Compare options for video calls, cloud tools and shared systems across your workplace.',
    },
    {
      label: 'Home-based business',
      title: 'Service at your home address',
      art: 'advisorDesk' as const,
      body: 'Share what you need to run your business from home. An advisor can check your address.',
    },
  ],
} as const;

export const businessAdvisor = {
  label: 'Talk to an advisor',
  href: 'mailto:info@canadianplans.com',
} as const;

export const businessQuoteContact = {
  instructions: 'Include your business name, postal code and the service you need in your email.',
  email: {
    label: 'Email to request a quote',
    href: `mailto:${organizationContent.email}?subject=Business%20internet%20quote`,
  },
  phone: {
    label: `Call ${organizationContent.telephone}`,
    href: `tel:${organizationContent.telephone.replaceAll('-', '')}`,
  },
} as const;

export const businessFeatures = {
  eyebrow: 'What to ask about',
  title: 'Business internet features to check',
  description: 'An advisor can confirm which options are available and what they cost.',
  items: [
    {
      icon: 'chat' as const,
      title: 'Business support',
      body: 'Ask about the provider’s business support channels, hours and response commitments.',
    },
    {
      icon: 'globe' as const,
      title: 'Static IP options',
      body: 'Tell us if you need a static IP for remote access, cameras or business systems.',
    },
    {
      icon: 'calendar' as const,
      title: 'Installation scheduling',
      body: 'Share your opening hours and preferred dates. We check available installation appointments.',
    },
    {
      icon: 'phone' as const,
      title: 'Internet and team phones',
      body: 'Ask about arranging mobile plans alongside internet. Billing depends on the selected services.',
    },
  ],
} as const;

export const businessProcess = {
  title: 'From quote request to installation',
  description: 'We help coordinate your request with the supplying dealer.',
  step: 'Step',
  items: [
    {
      title: 'Share what you need',
      body: 'Tell us your location, business type and any equipment or scheduling requirements.',
    },
    {
      title: 'Review your quote',
      body: 'Confirm the provider, monthly cost, equipment, contract and any additional features.',
    },
    {
      title: 'Arrange installation',
      body: 'Once you approve the quote, we coordinate the next steps and confirm installation arrangements.',
    },
  ],
} as const;

export const businessFaqIntro = {
  eyebrow: 'FAQ',
  title: 'Business internet questions',
  description: 'Find answers about pricing, installation and service options.',
  helpTitle: 'Still have questions?',
  helpBody:
    'Ask an advisor about availability at your location or what to include in your request.',
  symbols: { expand: '+', collapse: '×' },
} as const;

export const businessCallout = {
  eyebrow: 'Business internet',
  title: ['Find internet for your business', 'address'],
  description: 'Tell us what you need, and an advisor will review your options.',
  primary: { label: 'Request a quote', href: '#quote' },
  secondary: businessAdvisor,
} as const;

export const businessNeeds = [
  { value: 'internet', label: 'Business internet' },
  { value: 'internet-phones', label: 'Internet and team phones' },
  { value: 'not-sure', label: 'Not sure yet' },
] as const;
export type BusinessNeed = (typeof businessNeeds)[number]['value'];

export const businessFaq: readonly FaqItemContent[] = [
  {
    id: 'business-faq-price',
    question: 'How much does business internet cost?',
    answer:
      'An advisor checks your address and requirements, then confirms the available price before you proceed.',
  },
  {
    id: 'business-faq-install',
    question: 'How soon can you install?',
    answer:
      'Timing depends on your address and the provider’s installation schedule. An advisor confirms the earliest available date before anything is booked.',
  },
  {
    id: 'business-faq-static-ip',
    question: 'Can I get a static IP?',
    answer:
      'Some business plans may offer a static IP. Tell us you need one and an advisor will check whether it is available at your address.',
  },
  {
    id: 'business-faq-phones',
    question: 'Can you arrange phones for my team?',
    answer:
      'We can ask about mobile plans alongside internet. Availability and billing depend on the provider and your eligibility, and an advisor confirms the details.',
  },
];

/** Business preview uses the shared site chrome (15 October 2026). */
export const businessChrome: ChromeContent = {
  ...siteChrome,
  promoLink: { ...siteChrome.promoLink, href: '/pre-arrival-sim#plans' },
};
export const businessAssets = legalAssets;
