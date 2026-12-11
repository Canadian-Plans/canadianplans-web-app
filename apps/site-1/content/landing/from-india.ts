import { preArrivalFinal } from '../pre-arrival-final';
import { landingBreadcrumb, landingFaqIntro, landingSkip } from './shared';

const advisor = { label: 'Talk to an advisor', href: '/contact' };
const plans = { label: 'See plans and prices', href: '#plans' };

export const fromIndiaLanding = {
  path: '/pre-arrival-sim/from-india',
  title: 'Canadian SIM Card in India: Get Your Canada eSIM Before You Fly | Canadian Plans',
  description:
    'Moving from India to Canada? Order a Rogers, Fido or Chatr eSIM from India, get your number before you fly and keep your Indian SIM for OTPs. From $35/month.',
  mainId: 'india-main',
  skip: landingSkip,
  breadcrumb: {
    ...landingBreadcrumb,
    items: [{ label: 'Pre-arrival SIM', href: '/pre-arrival-sim' }, { label: 'From India' }],
  },
  plans: {
    ...preArrivalFinal.plans,
    title: 'Compare pre-arrival plans from India',
    lead: 'Compare the available monthly plans before your flight. Check what’s included for calls to India and choose the data allowance you need.',
    browseLabel: 'Browse all pre-arrival plans',
    students: {
      label: 'Moving to Canada for school? See options for international students.',
      href: '/pre-arrival-sim/students',
    },
  },
  steps: {
    title: 'Get connected in three steps',
    description:
      'Ordering from India: choose your plan before you fly and follow your eSIM setup instructions.',
    primary: plans,
    secondary: advisor,
    cards: [
      {
        label: 'Step 1',
        title: 'Send your request',
        description:
          'Choose your plan and send your request with your arrival date and phone model. An advisor follows up.',
        screenLabel: 'Plan selection',
        screenTitle: 'Choose a plan',
        options: ['Fido · 75 GB', 'Rogers · 100 GB at high speed'],
        screenAction: 'Continue',
        color: 'white',
      },
      {
        label: 'Step 2',
        title: 'Get your eSIM by email',
        description:
          'Your eSIM QR code is emailed once your order is confirmed. Nothing is delivered to India.',
        screenLabel: 'Inbox',
        screenTitle: 'Your eSIM setup',
        options: ['Confirm your phone supports eSIM', 'Save your QR code'],
        screenAction: 'View instructions',
        color: 'mint',
      },
      {
        label: 'Step 3',
        title: 'Scan and connect',
        description:
          'Install your eSIM, follow your provider’s activation instructions, then test a call, a text and mobile data.',
        screenLabel: 'Mobile network',
        screenTitle: 'Test your line',
        options: ['Make a call', 'Send a text', 'Check mobile data'],
        screenAction: 'Setup check',
        color: 'blue',
      },
    ],
  },
  why: {
    eyebrow: 'Why now',
    title: 'Why order your SIM before you fly',
    lead: 'You can buy a SIM after you land. Here is why many students and newcomers arrange it first.',
    cards: [
      {
        label: 'Stay in touch',
        title: 'Call your family the moment you land.',
        points: [
          'Moving to a new country is a big step.',
          'Set up your eSIM before you fly.',
          'Connect when you land. Your advisor confirms activation timing.',
        ],
      },
      {
        label: 'Ready for local use',
        title: 'Land with a Canadian number ready for banks, jobs and rentals.',
        points: [
          'Banks, employers and landlords often ask for a Canadian number.',
          'Use one number for applications and calls.',
          'Keep your Indian SIM for bank OTPs if your phone supports two SIMs.',
        ],
      },
      {
        label: 'Pre-arrival price',
        title: 'Pre-arrival plans from $35/mo, taxes extra.',
        points: [
          'This pricing is for pre-arrival orders only.',
          'Nothing is payable to Canadian Plans when you order.',
          'Your provider bills you after activation.',
        ],
      },
    ],
    action: { label: 'Get connected now', href: '#plans' },
    note: 'Prices, availability and activation timing are confirmed by your advisor before you order.',
  },
  phone: {
    eyebrow: 'Phone compatibility',
    title: 'Will a phone bought in India work in Canada?',
    body: 'Confirm your exact model, carrier lock and Canadian network compatibility. If you plan to keep your Indian line for SMS, check whether your phone can run both lines at once and which SIM combination it supports.',
    action: {
      label: 'Ask us to check your phone',
      href: 'mailto:info@canadianplans.com?subject=Pre-arrival%20phone%20compatibility',
    },
    guide: {
      label: 'Apple’s dual SIM and eSIM guide',
      href: 'https://support.apple.com/en-us/118227',
    },
  },
  faq: {
    intro: {
      ...landingFaqIntro({
        eyebrow: 'FAQ',
        title: 'SIM questions for travellers from India',
        description: 'Check eSIM support, device compatibility and timing before you fly.',
      }),
      helpTitle: 'Still have questions?',
      helpBody: 'Ask us about your phone, destination or arrival date.',
      helpAction: advisor,
    },
    items: [
      {
        id: 'india-buy',
        question: 'Can I order a Canadian SIM while I’m in India?',
        answer:
          'Yes. Place your order before you fly. Your advisor confirms plan eligibility, whether an eSIM suits your phone and the activation timing for your trip.',
      },
      {
        id: 'india-physical',
        question: 'Can I get a physical SIM in India?',
        answer:
          'No. We cannot deliver a physical SIM to India. Before you fly, your option is an eSIM, if your phone supports it.',
      },
      {
        id: 'india-keep',
        question: 'Can I keep my Indian SIM for one-time passwords?',
        answer:
          'Often yes, if your phone supports dual SIM or eSIM. Keep your Indian SIM active if you need it for one-time passwords, and ask us to check your exact phone model. Your Indian provider sets its own roaming charges.',
      },
      {
        id: 'india-voice',
        question: 'Does a data-only travel eSIM give me a Canadian number?',
        answer:
          'Usually not. Data-only travel eSIMs typically give you mobile data but no phone number. The plans on this page are Canadian voice and data plans, and your advisor confirms what each one includes.',
      },
      {
        id: 'india-inr',
        question: 'Will I be charged in INR when I order a plan?',
        answer:
          'Nothing is payable to Canadian Plans when you order. Your provider bills you after activation, and prices on this page are in Canadian dollars. Ask your advisor which payment methods your provider accepts.',
      },
      {
        id: 'india-activation',
        question: 'When will my Canadian line start working?',
        answer:
          'Your advisor confirms the activation timing once your order is confirmed. Tell us your arrival date so activation can be planned around it. Follow your provider’s setup instructions and test a call, a text and mobile data.',
      },
      {
        id: 'india-dates',
        question: 'What if my travel dates change?',
        answer:
          'Tell your advisor as soon as your dates change, ideally before your order is confirmed. Whether the start date can be moved depends on the plan and the provider.',
      },
    ],
  },
  final: {
    eyebrow: 'Travelling from India',
    title: 'Sort out your Canadian phone plan before departure',
    subtitle: 'Compare the plans and choose one before you fly.',
    primary: { label: 'Choose your plan', href: '#plans' },
    secondary: advisor,
  },
} as const;
