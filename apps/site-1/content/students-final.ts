import { arrivalPlans, preArrivalProductKeys } from './pre-arrival';
import { landingBreadcrumb } from './landing/shared';
import { finalIcons } from './final-artwork';

const advisor = { label: 'Talk to an advisor', href: 'mailto:info@canadianplans.com' };
const viewPlans = { label: 'See plans and prices', href: '#plans' };
const catalog = '/pre-arrival-sim/plans#plans';

export const studentPlanCards = arrivalPlans
  .filter((plan) => plan.audiences.includes('student'))
  .map((plan) => ({
    ...plan,
    brand: plan.summaryName === 'Fido' ? plan.summaryName : 'Rogers',
    name: plan.summaryName === 'Fido' ? plan.allowance : 'Unlimited Data',
    dataNote:
      plan.summaryName === 'Fido'
        ? 'Monthly · Postpaid'
        : `${plan.allowance} at up to 1 Gbps, then reduced speed`,
    badgeLabel: plan.summaryName === 'Rogers Canada + USA' ? 'USA + CANADA' : undefined,
    orderHref: `/order?plan=${encodeURIComponent(preArrivalProductKeys[plan.id] ?? plan.id)}&category=sim`,
  }));

export const studentsFinal = {
  breadcrumb: {
    ...landingBreadcrumb,
    items: [
      { label: 'Home', href: '/' },
      { label: 'Pre-arrival SIM', href: '/pre-arrival-sim' },
      { label: 'International students' },
    ],
  },
  plans: {
    eyebrow: 'Plans and prices',
    title: 'Compare pre-arrival plans for students',
    description:
      'Choose a monthly plan for your studies. Check eligibility and the plan terms before you order.',
    action: 'Get plan',
    payment: 'No upfront payment',
    details: { label: 'See full details', href: catalog },
    priceTerm: 'CAD/mo + tax',
    note: 'Prices in Canadian dollars, before tax. Nothing is paid on this website. Your provider bills you after your service is activated.',
    inCanada: {
      label: 'Already studying in Canada? Browse in-Canada mobile plans.',
      href: '/mobile-plans',
    },
    compare: { label: 'Compare all pre-arrival plans', href: catalog },
  },
  steps: {
    title: 'Get connected in three steps',
    description: 'Choose your plan before you fly and follow the setup instructions for your SIM.',
    primary: viewPlans,
    secondary: advisor,
    cards: [
      {
        label: 'Step 1',
        screenLabel: 'Plan selection',
        screenTitle: 'Choose a plan',
        options: ['Fido · 75 GB', 'Rogers · 100 GB at high speed'],
        screenAction: 'Continue',
        title: 'Send your request',
        description: 'Choose your plan and send your request. An advisor follows up.',
        color: 'white',
      },
      {
        label: 'Step 2',
        screenLabel: 'Inbox',
        screenTitle: 'eSIM QR code',
        options: ['eSIM QR code enclosed', 'Sent before you travel'],
        screenAction: 'View QR code',
        title: 'Get your QR by email',
        description:
          'Your eSIM QR code arrives by email before you travel, once your order is confirmed.',
        color: 'mint',
      },
      {
        label: 'Step 3',
        screenLabel: 'eSIM activation',
        screenTitle: 'Scan QR code',
        options: ['Open the QR email', 'Scan the QR code', 'Connect when you land'],
        screenAction: 'Connect',
        title: 'Scan & connect',
        description: 'Scan the QR and you’re connected when you land.',
        color: 'blue',
      },
    ],
  },
  essentials: {
    eyebrow: 'Before you order',
    title: 'What to have ready before you order',
    description:
      'Requirements vary by plan and provider. An advisor confirms yours before you order.',
    items: [
      {
        icon: finalIcons.phone,
        title: 'Your phone',
        description:
          'Check that it is unlocked, and supports eSIM if you plan to use one. Send us the exact model.',
      },
      {
        icon: finalIcons.document,
        title: 'Your documents',
        description:
          'Ask which documents apply to your plan, such as ID and proof of study. An advisor confirms what is needed.',
      },
      {
        icon: finalIcons.calendar,
        title: 'Your timeline',
        description:
          'Choose a plan before you fly and tell us your arrival date, so activation can be planned around it.',
      },
      {
        icon: finalIcons.bill,
        title: 'Your first bill',
        description:
          'Nothing is payable to Canadian Plans when you order. Your provider bills you after activation.',
      },
    ],
  },
  compatibility: {
    eyebrow: 'Phone compatibility',
    title: 'Will your phone work in Canada?',
    description:
      'Check that your phone is unlocked and supports the Canadian network. For eSIM, confirm your exact model and the country where you bought it. If you need a physical SIM, ask how and when you can receive it.',
    primary: {
      label: 'Ask us to check your phone',
      href: 'mailto:info@canadianplans.com?subject=Pre-arrival%20phone%20compatibility',
    },
    secondary: {
      label: 'Apple’s iPhone travel setup guide',
      href: 'https://support.apple.com/en-us/118227',
    },
  },
  checklist: {
    eyebrow: 'After you order',
    title: 'Your first week in Canada',
    description: 'A short connectivity checklist for your first week.',
    items: [
      {
        label: 'Before your flight',
        title: 'Save the essentials',
        description:
          'Download offline maps and save your residence address, airport pickup details and SIM instructions.',
      },
      {
        label: 'When you land',
        title: 'Test your new line',
        description:
          'Follow your provider’s setup instructions. Test a call, a text and mobile data before leaving the airport.',
      },
      {
        label: 'During orientation',
        title: 'Update your contact details',
        description:
          'Give your active number to the people who need it. Set up campus WiFi and review where you use verification texts.',
      },
    ],
    links: [
      {
        label: 'McGill’s phone plan checklist',
        href: 'https://www.mcgill.ca/internationalstudents/pre-arrival/pre-arrival-information/cell-phone-plans',
      },
      {
        label: 'U of T’s arrival checklist',
        href: 'https://rotmancommerce.utoronto.ca/current-students/international-student-welcome-guide/arriving-in-canada-what-to-do-your-first-day-week-and-month/',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'International student SIM questions',
    description: 'Check eligibility, delivery, billing and activation before travelling.',
    helpTitle: 'Still have questions?',
    helpBody: 'Ask us about your phone, destination or arrival date.',
    helpAction: advisor,
    symbols: { expand: '+', collapse: '−' },
    items: [
      {
        id: 'before-arrival',
        question: 'Can I order a Canadian SIM before I arrive?',
        answer:
          'Yes. You can place your order before you travel. Your advisor confirms eligibility, the SIM format and when activation can happen for the selected plan.',
      },
      {
        id: 'permit',
        question: 'Do I need a study permit or Canadian credit history?',
        answer:
          'Eligibility depends on the plan and the provider. An advisor confirms which documents you need and whether a credit check applies before your order goes ahead.',
      },
      {
        id: 'address',
        question: 'Do I need a Canadian address before I apply?',
        answer:
          'Many students apply before they arrive, but requirements depend on the plan. Your advisor confirms whether an address is needed and what you can use.',
      },
      {
        id: 'billing',
        question: 'When do I pay, and when does billing start?',
        answer:
          'Nothing is payable to Canadian Plans when you submit a request. Your provider bills you after the service is activated, and your advisor explains what to expect on the first bill.',
      },
      {
        id: 'flight',
        question: 'What if my flight or arrival date changes?',
        answer:
          'Tell your advisor as soon as your arrival date changes. They will check what can be adjusted with the supplying dealer and the provider for your plan.',
      },
      {
        id: 'esim',
        question: 'Can I get a Canadian number with any eSIM?',
        answer:
          'No. You need a phone that supports eSIM and is unlocked. Send us your exact model and an advisor will check before you order.',
      },
      {
        id: 'home-number',
        question: 'Can I keep the number from my home country?',
        answer:
          'You can usually keep your home SIM active for verification codes while using a Canadian number, if your phone supports two lines. Check your home provider’s roaming settings.',
      },
    ],
  },
  final: {
    eyebrow: 'For international students',
    title: 'Get your phone ready for your first week',
    description: 'Compare the plans and choose one before you fly.',
    primary: { label: 'Choose your plan', href: '#plans' },
    secondary: advisor,
  },
} as const;
