import type { LandingLink } from './landing-kit';
import { businessAdvisor } from './business-internet';

export interface FinalFrameHeroCopy {
  readonly eyebrow?: string;
  readonly title: string;
  readonly titleAccent?: string;
  readonly description: string;
  readonly primary: LandingLink;
  readonly secondary?: LandingLink;
  readonly points: readonly string[];
  readonly pointsBeforeActions?: boolean;
}

const payment = 'Nothing payable to Canadian Plans when you order';
const billing = 'Your provider bills you after activation';

export const finalFrameHeroes: Readonly<Record<string, FinalFrameHeroCopy | undefined>> = {
  '/pre-arrival-sim': {
    eyebrow: 'Pre-arrival eSIM · Rogers, Fido and Chatr',
    title: 'Land in Canada with your number already working',
    description:
      'Order from any country 1 to 3 weeks before your flight. An advisor sets up your Canadian number and emails your eSIM.',
    primary: { label: 'See plans and prices', href: '#plans' },
    secondary: { label: 'Check my phone', href: '#compatibility' },
    points: [payment, billing],
  },
  '/home-internet': {
    eyebrow: 'Home internet · BC, AB, SK and MB',
    title: 'Home internet plans for your address',
    description:
      'Compare plans in your province. We’ll confirm what’s available at your address and help arrange installation.',
    primary: { label: 'Find plans in my province', href: '#plans' },
    secondary: { label: 'Talk to an advisor', href: '/contact' },
    points: [payment, billing],
  },
  '/mobile-plans': {
    eyebrow: 'Mobile plans · Bring your own phone',
    title: 'Keep your phone.\nKeep your number.',
    description:
      'Compare 5G+ plans by data and coverage. Choose an eSIM or a physical SIM, and get help transferring your existing number.',
    primary: { label: 'Compare plans', href: '#plans' },
    secondary: { label: 'Check my phone', href: '#esim' },
    points: ['$0 to submit a request', billing],
  },
  '/business-internet': {
    eyebrow: 'Business internet',
    title: 'Business internet for your location',
    description:
      'Tell us what your shop, office or home business needs. An advisor checks service availability and explains the options at your address.',
    primary: { label: 'Request a quote', href: '#quote' },
    secondary: businessAdvisor,
    points: ['$0 to submit a request', 'Availability checked at your address'],
  },
  '/pre-arrival-sim/students': {
    title: 'Canada SIM for international students',
    description:
      'Arrange a Canadian mobile plan before you fly. An advisor can check your phone, confirm what you qualify for, and coordinate activation around your arrival.',
    primary: { label: 'See plans and prices', href: '#plans' },
    secondary: { label: 'Check my phone', href: '#compatibility' },
    points: [payment, billing, 'Help checking phone compatibility'],
    pointsBeforeActions: true,
  },
  '/pre-arrival-sim/from-india': {
    title: 'Canadian SIM from',
    titleAccent: 'India',
    description:
      'Arrange a Canadian eSIM before you fly from India. Check your phone, choose a plan with the features you need, and confirm activation around your arrival.',
    primary: { label: 'See plans and prices', href: '#plans' },
    secondary: { label: 'Why order before you fly', href: '#guide' },
    points: [payment, billing, 'Help checking phone compatibility'],
    pointsBeforeActions: true,
  },
};
