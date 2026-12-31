import { arrivalCopy } from './pre-arrival';
import { preArrivalLandingPage, preArrivalLandingShared } from './pre-arrival-landing';
import type { FinalFrameHeroCopy } from './final-frame-heroes';

const plans = { label: 'See plans and prices', href: '#plans' };
const advisor = { label: 'Talk to an advisor', href: '/contact' };
const { hero, faq } = preArrivalLandingPage;
const shared = preArrivalLandingShared;

export const preArrivalFinalHero = {
  eyebrow: 'Pre-arrival SIM and eSIM · Rogers, Fido and Chatr',
  title: 'Arrange your Canadian number before you fly',
  description:
    'An advisor confirms your plan, SIM format and activation date. We email eSIM setup instructions. Ordering from Bangladesh? You can also choose a physical SIM.',
  primary: plans,
  secondary: { label: 'Check my phone', href: '#compatibility' },
  points: [
    'Nothing to pay on this website',
    'Free cancellation before your service is activated',
    'No credit check needed',
  ],
} satisfies FinalFrameHeroCopy;

export const preArrivalFinal = {
  planCard: {
    unlimited: 'Unlimited Data',
    currency: 'CAD',
    payment: 'No upfront payment',
    usaBadge: 'USA + Canada',
    terms: { monthly: 'Monthly · Postpaid', prepaid: 'Prepaid' },
  },
  plans: {
    eyebrow: 'Plans and prices',
    title: 'Pick the plan for your stay',
    lead: 'Monthly plans for students, workers and new permanent residents staying more than 90 days. Prepaid plans for shorter visits.',
    ordering: {
      form: 'The online order form is for eSIM only.',
      physical: 'Ordering from Bangladesh and need a physical SIM?',
      advisor,
      confirmation: 'to confirm your options before ordering.',
    },
    date: 'Prices in Canadian dollars, before tax. Nothing is paid on this website. For monthly plans, billing starts on the day your line activates.',
    action: 'Get plan',
    details: 'See full details',
    catalogLabel: 'Compare all pre-arrival plans',
    groupLabels: {
      monthly: { label: 'Postpaid', context: '(Student / PR / Work Permit)' },
      prepaid: { label: 'Prepaid', context: '(Tourist / Super Visa)' },
    },
  },
  badge: { label: 'Monthly plans from', price: `${hero.price}/mo`, note: 'Taxes extra' },
  included: {
    eyebrow: 'Included from day one',
    title: 'What comes with your plan',
    lead: 'The basics are on every monthly plan. Some plans add a few extras.',
    talk: {
      label: 'Every monthly plan',
      title: 'Unlimited Canada-wide talk and text',
      body: 'Call and text anywhere in Canada without counting minutes. Fido and Rogers plans use the Rogers network.',
    },
    international: {
      label: 'Call home',
      title: '1,000',
      subtitle: 'international minutes a month',
      body: 'Destinations include India, China, Bangladesh, Mexico and the UK. Check your plan for included countries.',
    },
    hotspot: {
      label: 'Rogers 100 GB and 120 GB',
      title: 'Hotspot',
      body: 'Share your data with a laptop for study or work.',
    },
    esim: {
      title: 'How you get your SIM',
      label: 'SIM format',
      points: [
        'Setup instructions emailed for eSIM orders',
        'Physical SIM also available for orders from Bangladesh',
        'Check that your phone supports your SIM format',
      ],
    },
    usa: {
      label: 'Rogers 120 GB',
      title: 'USA included',
      body: 'Roaming plus unlimited Canada and USA calling.',
    },
    advisor: {
      title: 'One advisor, start to finish',
      body: 'Questions about your plan, phone or arrival? Call or email us before you order or after you land.',
      initials: ['A', 'S', 'R'],
      action: advisor,
    },
  },
  how: {
    title: 'How to get your Canadian number before you fly',
    lead: 'Your advisor confirms the SIM format, setup steps and activation date before you travel.',
    label: 'Step',
    actions: [plans, advisor],
    steps: [
      {
        title: 'Choose how to start',
        body: 'For eSIM, choose a plan and send your details and arrival date through the online form. No payment and no documents to upload. For a physical SIM in Bangladesh, ask an advisor to confirm your options before ordering.',
      },
      {
        title: 'Confirm your SIM and setup',
        body: 'Your advisor confirms eligibility and explains how to get and set up your eSIM or, for orders from Bangladesh, your physical SIM.',
      },
      {
        title: 'Check your activation date',
        body: 'We usually activate your line around departure, before your flight. If you choose a monthly plan, billing starts that day, even if you wait until you land to use it.',
      },
    ],
  },
  phone: {
    eyebrow: 'Before you order',
    title: 'Check that your phone supports your SIM',
    lead: 'Use an unlocked phone. For eSIM, check eSIM support below. If you choose a physical SIM in Bangladesh, check for a compatible SIM slot.',
    checks: [
      {
        icon: 'unlocked' as const,
        title: 'It is unlocked',
        body: 'Not tied to a carrier in your home country. Ask your current provider if you are not sure.',
      },
      {
        icon: 'esim' as const,
        title: 'For eSIM: check for support',
        body: 'Dial *#06# on your phone. If you see an EID number, it supports eSIM.',
      },
    ],
    action: { label: 'Not sure? Send us your phone model', href: '/contact' },
    guide: {
      title: 'Quick check: dial *#06#',
      lead: 'Works on iPhone and most Android phones. It takes ten seconds.',
      code: '*#06#',
      keys: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'],
      device: 'Device info',
      eid: 'EID',
      number: '8904 9032 •••• 0000',
      examples: ['IMEI: 3500 0000 0000 000', 'IMEI2: 3500 0000 0000 000'],
      steps: ['Open Phone, dial *#06#', 'Look for an EID number'],
      result: 'See an EID? Your phone supports eSIM. No EID? Send us your model and we will check.',
    },
  },
  why: {
    eyebrow: 'Why now',
    title: 'Why order your SIM before you fly',
    lead: 'You can buy a SIM after you land. Here is why many students and newcomers arrange it first.',
    items: [
      {
        label: 'Stay in touch',
        title: 'Get your phone ready before your flight.',
        points: [
          'Moving to a new country is a big step.',
          'Follow the setup instructions for your SIM or eSIM.',
          'Confirm your activation date and check coverage at your destination.',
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
        title: 'Get a pre-arrival price before you fly.',
        points: [
          `Pre-arrival plans from ${hero.price}/mo, taxes extra.`,
          'This pricing is for pre-arrival orders only. Nothing is payable to Canadian Plans when you order.',
          'For monthly plans, billing starts on the day your line activates.',
        ],
      },
    ],
    action: { label: 'Get connected now', href: '#plans' },
    note: 'Prices, availability and activation timing are confirmed by your advisor before you order.',
  },
  comparison: {
    eyebrow: 'Why order before you fly',
    title: 'Ordering before you fly vs. buying after you land',
    lead: 'Everything in Canada asks for a Canadian number first: your bank, landlord, employer and school.',
    label: 'Pre-arrival SIM comparison',
    feature: 'Feature',
    columns: [
      'Canadian Plans, before you fly',
      'Airport SIM kiosk',
      'Carrier store after you land',
    ],
    rows: [
      { label: 'Canadian number before you fly', values: [true, false, false] },
      {
        label: 'Phone works as soon as you land',
        values: [
          'If your line is active, your phone is set up and coverage is available',
          'After you buy at the kiosk',
          'After you visit a store',
        ],
      },
      { label: 'Paid when ordering', values: ['$0', 'Pay at the counter', 'Pay in store'] },
      { label: 'Exact monthly price shown before you order', values: [true, 'Varies', true] },
      {
        label: 'Who helps you',
        values: ['One advisor, by phone or email', 'Kiosk staff', 'Store staff'],
      },
    ],
    yes: 'Yes',
    no: 'No',
    note: arrivalCopy.comparison.note,
  },
  audience: {
    eyebrow: 'Who it is for',
    title: 'Plans for every way of moving to Canada',
    items: [
      {
        title: 'International students',
        body: 'Have your number before orientation week, so your school and bank can reach you.',
        action: { label: 'Student plans', href: '/pre-arrival-sim/students' },
      },
      {
        title: 'Work permit holders',
        body: 'Give your employer, landlord and bank a Canadian number from your first day.',
        action: { label: 'Worker plans', href: '/pre-arrival-sim/workers' },
      },
      {
        title: 'New permanent residents',
        body: 'Arrange your number before you fly, then add home internet once you have an address.',
        action: { label: 'Plans for new PRs', href: '/pre-arrival-sim/new-immigrants' },
      },
      {
        title: 'Visitors and Super Visa',
        body: 'Prepaid plans for 30 or 90 days. Confirm timing with your advisor.',
        action: { label: 'Visitor plans', href: '/pre-arrival-sim/visitors' },
      },
    ],
    india: {
      label: 'Moving from India? See our guide for Indian students and workers',
      href: '/pre-arrival-sim/from-india',
    },
  },
  faq: faq
    .filter(({ id }) => !['airport', 'change', 'unlocked'].includes(id))
    .map((item) =>
      item.id === 'before-arrival'
        ? {
            ...item,
            question: 'Can I get a Canadian number before I arrive?',
            answer:
              'Yes. Arrange your Canadian number before your flight. We email setup instructions for eSIM orders. If you order from Bangladesh, you can also choose a physical SIM. Ask your advisor to confirm your activation date.',
          }
        : item,
    ),
  faqIntro: {
    ...shared.faqIntro,
    title: 'Pre-arrival SIM questions',
    lead: 'Short answers first. For anything else, a real advisor can walk you through it.',
    helpTitle: 'Still have questions?',
    helpBody:
      'Call or email us and an advisor will walk you through it. Our help costs nothing extra.',
  },
  final: {
    eyebrow: 'Ready when you are',
    title: ['Get your Canadian number', 'before you fly'],
    subtitle: 'Pick a plan, send one short form, and an advisor does the rest.',
    primary: plans,
    secondary: advisor,
  },
};
