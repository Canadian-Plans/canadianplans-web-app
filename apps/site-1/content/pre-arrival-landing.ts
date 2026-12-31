import {
  landingChrome,
  landingFaqIntro,
  type LandingFaq,
  type LandingKitPage,
  type LandingKitShared,
  type LandingPlanCard,
} from './landing-kit';
import { arrivalPlans, preArrivalProductKeys, type ArrivalPlan } from './pre-arrival';

/**
 * /pre-arrival-sim landing page (24 October 2026) on the category landing kit. Plans,
 * prices and inclusions come from content/pre-arrival.ts, which mirrors the backend
 * catalogue (LAUNCH_PLANS.md table D). Research for the section order (Airalo, Holafly,
 * aloSIM, newcomer guides, Mobbin) is in docs/LANDING_PAGES.md. No "in store" comparison
 * prices appear here: they are still unverified (LAUNCH_PLANS.md section E).
 */

const monthly = arrivalPlans.filter((plan) => plan.payType === 'Postpaid');
const prepaid = arrivalPlans.filter((plan) => plan.payType === 'Prepaid');
const lowestMonthly = Math.min(...monthly.map((plan) => Number(plan.amount.replace('$', ''))));
const lowestPrepaid = Math.min(...prepaid.map((plan) => Number(plan.amount.replace('$', ''))));

const planHref = (plan: ArrivalPlan) => {
  const key = preArrivalProductKeys[plan.id];
  if (!key) throw new Error(`No catalogue key for ${plan.id}`);
  return `/order?plan=${key}&category=sim`;
};

const card = (plan: ArrivalPlan): LandingPlanCard => ({
  id: plan.id,
  href: planHref(plan),
  featured: plan.popular,
  ...(plan.badge ? { tag: plan.badge } : {}),
  eyebrow: `${plan.carrier} · ${plan.payType}`,
  name: plan.allowance,
  context: plan.goodFor?.replace(/^Good for:\s*/u, '') ?? '',
  currency: '$',
  price: plan.amount.replace('$', ''),
  period: plan.term,
  priceNote: 'CAD · taxes extra · $0 due today',
  action: `Choose ${plan.allowance}`,
  includesTitle: 'Includes:',
  includes: plan.features.map((text) => text.replace(/^✓\s*/u, '')),
});

/** Two groups, as the catalogue sells them: monthly plans for long stays, prepaid for visitors. */
export const preArrivalPlanGroups = [
  {
    id: 'monthly',
    title: 'Student / PR / Work Permit',
    description:
      'Staying over 90 days on a study permit, work permit or as a permanent resident: monthly Rogers and Fido plans, no contract.',
    cards: monthly.map(card),
  },
  {
    id: 'prepaid',
    title: 'Tourist / Super Visa',
    description:
      'Visiting under 90 days on a visitor visa or Super Visa: prepaid Chatr plans for 30 or 90 days.',
    cards: prepaid.map(card),
  },
] as const;

const faq: readonly LandingFaq[] = [
  {
    id: 'before-arrival',
    question: 'Can I get a Canadian phone number before I arrive?',
    answer: `Yes. Arrange your Canadian number before your flight. We email setup instructions for eSIM orders. If you order from Bangladesh, you can also choose a physical SIM. Ask your advisor to confirm your activation date. Monthly plans from $${lowestMonthly}/mo for students, workers and permanent residents; prepaid plans from $${lowestPrepaid} for 30 days for visitors. CAD, plus tax.`,
  },
  {
    id: 'which',
    question: 'Monthly or prepaid: which plan is for me?',
    answer:
      'Staying over 90 days on a study permit, work permit or as a permanent resident? Choose a monthly Rogers or Fido plan. Visiting under 90 days on a visitor visa or Super Visa? Choose a prepaid Chatr plan for 30 or 90 days. Not sure? Tell us your permit and arrival date and an advisor picks with you.',
  },
  {
    id: 'credit',
    question: 'Do I need a Canadian credit history?',
    answer:
      'No. Pre-arrival plans need no Canadian credit history and no credit check, and you upload nothing to order. An advisor confirms your eligibility with you by phone or email.',
  },
  {
    id: 'when-order',
    question: 'When should I order?',
    answer:
      'We recommend ordering 1 to 3 weeks before your flight. Ask your advisor when you will receive your SIM or setup instructions and when your line will activate.',
  },
  {
    id: 'esim-ready',
    question: 'How do I know if my phone supports eSIM?',
    answer:
      'On an iPhone, go to Settings, General, About and look for "EID" or "Digital SIM". On Samsung and Android, go to Settings, Connections, SIM manager and look for "Add eSIM". iPhone XS or later, Google Pixel 3 or later and Samsung Galaxy S20 or later all support it. Not sure? Send us your phone model and we check.',
  },
  {
    id: 'unlocked',
    question: 'Does my phone need to be unlocked?',
    answer:
      'Yes. Use an unlocked phone that supports the SIM format you choose. If it is locked to a carrier at home, ask that carrier about unlocking it before you order.',
  },
  {
    id: 'home-sim',
    question: 'Can I keep my home SIM for bank codes?',
    answer:
      'Yes. On a dual-SIM phone your home SIM stays in for calls, texts and one-time codes, and the Canadian eSIM handles your data and your new number. Turn off data roaming on the home SIM to avoid charges.',
  },
  {
    id: 'pay',
    question: 'When will I be charged for my plan?',
    answer:
      'Nothing is paid on this website. Your provider bills you directly. For monthly plans, billing starts on your activation date, not when you land or first use the line. Ask your advisor to confirm the timing for your plan.',
  },
  {
    id: 'documents',
    question: 'What documents do I need?',
    answer:
      'None to order. An advisor confirms your eligibility, for example your permit type and arrival date, by phone or email. Regular online orders upload no documents.',
  },
  {
    id: 'airport',
    question: 'Will it work at the airport?',
    answer:
      'You can connect at the airport if your line is active, your phone is set up and coverage is available.',
  },
  {
    id: 'change',
    question: 'Can I change my plan later?',
    answer:
      'Yes. There is no contract. Talk to your advisor and they move you to a different plan or add home internet when you have an address.',
  },
];

export const preArrivalLandingShared: LandingKitShared = {
  key: 'pre-arrival',
  ...landingChrome,
  mainId: 'arrival-main',
  faqIntro: landingFaqIntro('Pre-arrival SIM questions, answered.'),
  final: {
    icon: 'cta-pre-arrival',
    secondary: { label: 'Talk to an advisor ›', href: '/contact' },
  },
  stickyButton: 'See plans',
  related: {
    title: 'Keep reading',
    links: [
      { label: 'SIM plans for students', href: '/pre-arrival-sim/students' },
      { label: 'Arriving from India', href: '/pre-arrival-sim/from-india' },
      { label: 'Landing at Toronto Pearson', href: '/pre-arrival-sim/toronto-pearson' },
      { label: 'Home internet', href: '/home-internet' },
      { label: 'Mobile plans', href: '/mobile-plans' },
      { label: 'Newcomer guides', href: '/guides' },
    ],
  },
};

export const preArrivalLandingPage: LandingKitPage = {
  path: '/pre-arrival-sim',
  title: 'Pre-arrival SIM & eSIM for Canada from $35/mo | Canadian Plans',
  description: `Get a Canadian number before you fly, from $${lowestMonthly}/mo. Ordering from Bangladesh? Choose eSIM or a physical SIM. Nothing to pay online.`,
  breadcrumb: [{ label: 'Home', href: '/' }, { label: 'Pre-arrival SIM' }],
  hero: {
    eyebrow: 'Pre-arrival SIM · eSIM · order from any country',
    title: 'Arrange your Canadian number before you fly.',
    lead: 'Get a Rogers, Fido or Chatr number before you fly. For pre-arrival orders from Bangladesh, you can choose an eSIM or a physical SIM. For other countries, the pre-arrival option is eSIM. Nothing to pay on this website.',
    bullets: [],
    primary: { label: 'See pre-arrival plans', href: '#plans' },
    secondary: { label: 'Is my phone eSIM-ready?', href: '#compatibility' },
    price: `$${lowestMonthly}`,
    chips: ['No credit check', '$0 to order'],
    badge: { top: 'Plans from', price: `$${lowestMonthly}`, suffix: '/mo · CAD' },
  },
  plans: {
    eyebrow: 'Plans and prices',
    title: 'Pick the plan for your stay.',
    lead: 'For pre-arrival orders from Bangladesh, you can choose an eSIM or a physical SIM. For other countries, the pre-arrival option is eSIM. Plans have exact prices and no contract. Monthly Rogers and Fido plans for stays over 90 days; prepaid Chatr plans for visitors under 90 days. Taxes are extra.',
    date: 'Prices as of October 2026 · CAD · taxes extra',
    cardsLabel: 'Pre-arrival plans',
    includesTitle: 'Every plan includes',
    includes: [
      'Canadian number before you fly',
      'Setup instructions emailed for eSIM orders',
      'No Canadian credit history needed',
      'Activation help by phone or email',
      'Nothing to pay online',
    ],
    aside: {
      title: 'Not sure which group you are in?',
      body: 'Tell us your permit type and arrival date and an advisor picks the plan with you, by phone or email, before anything is activated.',
      action: { label: 'Ask an advisor', href: '/contact' },
    },
  },
  faq,
  final: {
    title: 'Land connected, not stranded.',
    subtitle: `A Canadian number from $${lowestMonthly}/mo, eSIM by email, no credit check, nothing to pay online.`,
    primary: { label: 'See pre-arrival plans', href: '#plans' },
  },
  sticky: {
    title: `Pre-arrival eSIM from $${lowestMonthly}/mo`,
    detail: 'Number before you fly · No credit check · $0 to order',
  },
};
