import type { PlanCardContent } from '@canadian-plans/ui/canadian-plans';

/**
 * A bring-your-own-device mobile plan as sold in /order. `id` is the catalogue productKey
 * (packages/adapters/src/static-catalogue/site-1-plans.ts); keep prices and features in step.
 */
export interface MobilePlan extends PlanCardContent {
  readonly priceCad: number;
  readonly featured: boolean;
}
export const mobileCopy = {
  title: 'Bring Your Own Phone Plans in Canada: 100 GB from $55/mo | Canadian Plans',
  skip: 'Skip to main content',
  breadcrumbLabel: 'Breadcrumb',
  breadcrumb: [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: 'Mobile Plans',
    },
  ],
  separator: '/',
  hero: {
    description:
      'Three postpaid plans, explained in plain words. Bring your own unlocked phone, keep your number, and pay nothing online. An identity and credit check is required, and an advisor confirms your price before anything changes.',
  },
  quick: {
    eyebrow: 'Quick answer · Updated October 2026',
    title: 'Which bring-your-own-phone plan should I choose in Canada?',
    description:
      '5G+ Complete with 100 GB at $55 a month suits most people: unlimited talk and text in Canada and the US, 5G+ data at speeds up to 2 Gbps, and up to 5 GB a day of roaming in the US. For a limited time, 175 GB is $60 a month, or choose the unlimited plan at $90 for a 50 GB hotspot and Mexico. All three are postpaid with no contract, no connection fee, and the $10 pre-authorized payment discount included. Prices are CAD, taxes extra.',
  },
  plans: {
    eyebrow: 'Mobile plans',
    title: 'All three plans and prices',
    date: 'Prices as of October 2026 · CAD, taxes extra',
    includesTitle: 'Every plan:',
    includes:
      'unlimited talk and text, bring your own unlocked phone, eSIM or SIM card, no connection fee and nothing paid online. An advisor calls to confirm before anything is switched.',
    note: 'An advisor confirms your exact price, and the provider is confirmed when your order is approved.',
  },
  comparison: {
    title: 'Compare the three plans',
    description:
      'Same unlimited talk and text. The difference is how much data you get and where you can use it.',
    columns: ['100 GB', '175 GB', 'Unlimited'],
    rows: [
      {
        label: 'Price',
        values: ['$55/mo', '$60/mo', '$90/mo'],
      },
      {
        label: 'Data',
        values: [
          '100 GB 5G+, up to 2 Gbps',
          '175 GB 5G+, up to 2 Gbps',
          'Unlimited, up to 2 Gbps*',
        ],
      },
      {
        label: 'Use it in',
        values: ['Canada & the US', 'Canada & the US', 'Canada, the US & Mexico'],
      },
      {
        label: 'Roaming data',
        values: ['Up to 5 GB/day in the US', 'Up to 5 GB/day in the US', 'Ask an advisor'],
      },
      {
        label: 'Mobile hotspot',
        values: ['Ask an advisor', 'Ask an advisor', '50 GB'],
      },
      {
        label: 'Price lock',
        values: ['5 years', '5 years', 'Ask an advisor'],
      },
    ],
    note: '*Speeds up to 2 Gbps. Data sharing is not included on 5G+ Complete Unlimited.',
  },
  faq: {
    eyebrow: 'FAQ',
    title: ['Mobile plan', 'questions'],
    description: 'Talk to an advisor, Monday to Saturday, 9am to 9pm Pacific time.',
    items: [
      {
        id: 'mobile-faq-0',
        question: 'Can I keep my phone number when I switch?',
        answer:
          'Yes. Keep your current plan active, give us your account number and transfer PIN, and we request the move to the new plan. It usually completes the same day, and your old plan closes once the number has moved.',
      },
      {
        id: 'mobile-faq-2',
        question: 'Do I need a credit check for a phone plan in Canada?',
        answer:
          'For these three plans, yes. They are postpaid, so the provider runs an identity and credit check, and your advisor asks for a government ID to complete it. If you are new to Canada and have no credit history yet, start with one of our eSIM plans for newcomers instead: they have no credit check.',
      },
      {
        id: 'mobile-faq-1',
        question: 'When do I pay?',
        answer:
          'Nothing is paid on this website. The provider bills you directly, monthly, once your plan is active. There is no connection fee, and Canadian Plans charges nothing for setting it up.',
      },
      {
        id: 'mobile-faq-4',
        question: 'Can I bring my own phone?',
        answer:
          'Yes. Every plan is bring-your-own-device. Your phone must be unlocked and work on Canadian 5G or LTE bands. Choose an eSIM or a physical SIM card when you order.',
      },
      {
        id: 'mobile-faq-5',
        question: 'What do I need to switch providers?',
        answer:
          'A government ID for the credit check, and your current account number and transfer PIN if you are keeping your number. Do not cancel your old plan first. An advisor walks you through it.',
      },
      {
        id: 'mobile-faq-3',
        question: 'Who provides the service?',
        answer:
          'Canadian Plans is an authorized sales agent. The provider is confirmed when your order is approved, your account is in your name, and your service agreement is with that provider.',
      },
      {
        id: 'mobile-faq-7',
        question: 'Is there a contract?',
        answer:
          'No. All three plans are month to month with no contract. You can change plans later if you use more or less data than expected.',
      },
      {
        id: 'mobile-faq-6',
        question: 'Can I add a family member later?',
        answer:
          'Yes. Place a separate order for each line, or ask an advisor to set up several lines at once.',
      },
    ],
  },
} as const;
export const mobilePlans: readonly MobilePlan[] = [
  {
    id: 'mobile-5g-plus-complete-100',
    priceCad: 55,
    featured: false,
    carrier: '5G+ Complete',
    allowance: '100 GB',
    amount: '$55',
    period: '/mo',
    finePrint: 'CAD · taxes extra · postpaid · includes $10 pre-authorized payment discount',
    goodFor: 'Good for: 5G+ data at speeds up to 2 Gbps, in Canada and the US.',
    features: [
      '✓ 100 GB of 5G+ data, speeds up to 2 Gbps',
      '✓ Unlimited talk & text in Canada and the US',
      '✓ US roaming data up to 5 GB/day',
      '✓ 5-year price lock',
      '✓ AI scam protection',
    ],
    buttonLabel: 'Choose 100 GB',
    selectedLabel: 'Selected',
  },
  {
    id: 'mobile-5g-plus-complete-175',
    priceCad: 60,
    featured: true,
    carrier: '5G+ Complete',
    allowance: '175 GB',
    amount: '$60',
    period: '/mo',
    finePrint: 'CAD · taxes extra · postpaid · includes $10 pre-authorized payment discount',
    goodFor: 'Good for: More data for the same speeds, in Canada and the US.',
    features: [
      '✓ 175 GB of 5G+ data, speeds up to 2 Gbps',
      '✓ Unlimited talk & text in Canada and the US',
      '✓ US roaming data up to 5 GB/day',
      '✓ 5-year price lock',
      '✓ AI scam protection',
    ],
    buttonLabel: 'Choose 175 GB',
    selectedLabel: 'Selected',
    badge: 'Limited time offer',
  },
  {
    id: 'mobile-5g-plus-complete-unlimited',
    priceCad: 90,
    featured: false,
    carrier: '5G+ Complete Unlimited',
    allowance: 'Unlimited',
    amount: '$90',
    period: '/mo',
    finePrint: 'CAD · taxes extra · postpaid · includes $10 pre-authorized payment discount',
    goodFor: 'Good for: Unlimited data at our fastest speeds, nationwide.',
    features: [
      '✓ Unlimited data, speeds up to 2 Gbps*',
      '✓ 50 GB mobile hotspot',
      '✓ Unlimited talk & text',
      '✓ Use it in Canada, the US & Mexico',
    ],
    buttonLabel: 'Choose Unlimited',
    selectedLabel: 'Selected',
  },
];
