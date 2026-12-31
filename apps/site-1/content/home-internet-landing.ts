import { provinceSlug } from '@canadian-plans/contracts';
import {
  landingChrome,
  landingFaqIntro,
  type LandingFaq,
  type LandingKitPage,
  type LandingKitShared,
  type LandingPlanCard,
} from './landing-kit';
import {
  internetOrderHref,
  internetPlansByProvince,
  internetProvinceNames,
  internetProvinces,
  type InternetPlan,
  type InternetProvince,
} from './home-internet';

/**
 * Home internet landing pages (23 October 2026): /home-internet (one card per province)
 * and /home-internet/<province> (that province's plans and offer), both on the category
 * landing kit (content/landing-kit.ts). Every number comes from content/home-internet.ts,
 * which mirrors the backend catalogue (packages/adapters/src/static-catalogue/site-1-plans.ts,
 * LAUNCH_PLANS.md A–B, verified against canadawideinternet.com/plan/<province> on
 * 23 October 2026). Every "Choose" button opens /order, which re-reads the plan from the
 * backend.
 */

const allPlans = Object.values(internetPlansByProvince).flat();
const lowestPrice = Math.min(...allPlans.map((plan) => plan.priceCad));
const topSpeedOf = (plans: readonly InternetPlan[]) =>
  plans.reduce((best, plan) => (plan.mbps > best.mbps ? plan : best)).allowance;
const lowestOf = (plans: readonly InternetPlan[]) => Math.min(...plans.map((p) => p.priceCad));
const provinceList = internetProvinces.map((province) => internetProvinceNames[province]);
const provinceSentence = `${provinceList.slice(0, -1).join(', ')} and ${provinceList.at(-1)}`;
const capitalize = (text: string) => `${text.charAt(0).toUpperCase()}${text.slice(1)}`;

/** `/home-internet/british-columbia` and friends. */
export const internetProvinceHref = (province: InternetProvince) =>
  `/home-internet/${provinceSlug(province)}`;

/** Where a visitor outside the four provinces leaves their email (/order wish list). */
export const internetWishListHref = '/order?category=internet&province=ON';

interface ProvinceOffer {
  readonly badge: string;
  readonly bullet: string;
  readonly detail: string;
  readonly heroTitle: string;
  readonly heroBullets: readonly string[];
  readonly firstBill: string;
}

const trialOffer = (name: string): ProvinceOffer => ({
  badge: '15-day trial',
  bullet: '2-year price lock',
  detail:
    'No upfront payment, first bill 15 days after install, and your price is locked for 2 years.',
  heroTitle: `No upfront payment on home internet in ${name}.`,
  heroBullets: [
    'No upfront payment',
    'First bill 15 days after install',
    '2-year price lock',
    '15-day trial period',
  ],
  firstBill:
    'Your first bill comes 15 days after installation. There is no deposit, no activation fee and nothing to pay on install day.',
});

/** The offer each province runs (LAUNCH_PLANS.md table B), in the words the cards and heroes use. */
const offers: Record<InternetProvince, ProvinceOffer> = {
  SK: {
    badge: '2 months free',
    bullet: 'Up to 2 months free',
    detail: 'First 2 months free once your service is active. Billing starts in month three.',
    heroTitle: 'Enjoy 2 months free on home internet in Saskatchewan.',
    heroBullets: [
      'Up to 2 months free',
      'No upfront payment',
      'Free WiFi router and modem',
      'Unlimited data',
    ],
    firstBill:
      'Your first two months are free once your service is active, and billing starts in month three at your agreed price.',
  },
  MB: trialOffer('Manitoba'),
  BC: trialOffer('British Columbia'),
  AB: trialOffer('Alberta'),
};

const isTvPlan = (plan: InternetPlan) =>
  plan.id.includes('-tv-') || plan.id.includes('streamsaver');

const bestForOf = (plan: InternetPlan, tv: boolean): string => {
  if (tv) {
    return plan.id.includes('streamsaver')
      ? 'Best for gaming, streaming & TV'
      : 'Best for families who want internet and TV';
  }
  return plan.mbps >= 1000
    ? 'Best for whole-home & work-from-home'
    : 'Best for streaming & everyday use';
};

const tvExtras = (plan: InternetPlan): readonly string[] =>
  plan.features
    .map((text) => text.replace(/^✓\s*/u, ''))
    .filter((text) => !/^Unlimited data|WiFi router/u.test(text));

/**
 * A province's plan cards in one row, as sold on Canada Wide: the entry plan lists what
 * every plan includes, each faster tier says "Everything in <previous>, plus:", and a TV
 * bundle says what it adds to its internet speed. Every button opens that plan in /order.
 */
export function internetProvincePlanCards(province: InternetProvince): LandingPlanCard[] {
  const plans = internetPlansByProvince[province];
  const offer = offers[province];
  const internet = plans.filter((plan) => !isTvPlan(plan)).sort((a, b) => a.mbps - b.mbps);
  const tv = plans.filter(isTvPlan);
  const card = (
    plan: InternetPlan,
    isTv: boolean,
    includesTitle: string,
    includes: readonly string[],
  ): LandingPlanCard => ({
    id: plan.id,
    href: internetOrderHref(province, plan),
    featured: plan.badge !== undefined,
    ...(plan.badge ? { tag: plan.badge } : {}),
    eyebrow: isTv ? plan.carrier : 'Internet',
    name: plan.allowance,
    context: bestForOf(plan, isTv),
    currency: '$',
    price: `${plan.priceCad}`,
    period: '/mo',
    priceNote: 'CAD · taxes extra',
    action: `Choose ${plan.allowance}`,
    includesTitle,
    includes,
  });
  return [
    ...internet.map((plan, index) => {
      const previous = internet[index - 1];
      return previous
        ? card(plan, false, `Everything in ${previous.allowance}, plus:`, [
            `Unlimited data up to ${plan.allowance}`,
            'Maximum speed for the entire household',
            'Ideal for remote work & video calls',
          ])
        : card(plan, false, 'Includes:', [
            `Unlimited data up to ${plan.allowance}`,
            'Free WiFi router & modem',
            'Free professional installation',
            'No upfront payment',
            offer.bullet,
          ]);
    }),
    ...tv.map((plan) =>
      card(plan, true, `Everything in ${plan.allowance} internet, plus:`, tvExtras(plan)),
    ),
  ];
}

const sharedFaq = {
  install: {
    id: 'install',
    question: 'How fast can you install home internet?',
    answer:
      'Most installs happen within about 3 days of your call with us. Tell us your move-in date and we book the first slot after you get the keys.',
  },
  pay: {
    id: 'pay',
    question: 'Do I pay anything on this website?',
    answer:
      'No. You submit a request and an advisor calls to confirm. The provider bills you directly after your service is installed, and Canadian Plans charges no fees of its own.',
  },
  credit: {
    id: 'credit',
    question: 'Do I need a Canadian credit history?',
    answer:
      'Not always. Many newcomers sign up with a passport and permit. If a deposit or a different plan is needed, your advisor tells you before anything is booked.',
  },
  contract: {
    id: 'contract',
    question: 'Is there a contract?',
    answer:
      'Yes. Home internet comes with a service agreement with the provider, including the 2-year price lock in British Columbia, Alberta and Manitoba. An advisor explains its length and terms before anything is booked.',
  },
  equipment: {
    id: 'equipment',
    question: 'Is the WiFi router included?',
    answer:
      'Yes. A WiFi router and modem are included on every plan, with no monthly equipment rental fee.',
  },
  provider: {
    id: 'provider',
    question: 'Which internet provider is it?',
    answer:
      'Canadian Plans is an authorized sales agent. Your advisor confirms the provider for your address on the call, before anything is booked, and your service agreement is with them.',
  },
  availability: {
    id: 'availability',
    question: 'Is the service available at my address?',
    answer:
      'Availability depends on your exact address. Send your details and an advisor confirms what is available, usually within 24 hours.',
  },
  cancel: {
    id: 'cancel',
    question: 'Can I cancel?',
    answer:
      'Before activation, cancel with us at any time for free. After activation you cancel with the provider under your service agreement, whose terms your advisor explains before anything is booked.',
  },
  move: {
    id: 'move',
    question: 'What happens to my internet if I move again?',
    answer:
      'Talk to your advisor before you move. They check whether service is available at your new address and what it costs there.',
  },
} satisfies Record<string, LandingFaq>;

/** Everything the landing page and the province pages share. */
export const internetLandingShared: LandingKitShared = {
  key: 'home-internet',
  ...landingChrome,
  mainId: 'internet-main',
  faqIntro: landingFaqIntro('Home internet questions, answered.'),
  final: {
    icon: 'cta-home-internet',
    secondary: { label: 'Talk to an advisor ›', href: '/contact' },
  },
  stickyButton: 'See plans',
  related: {
    title: 'Keep reading',
    links: [
      { label: 'Home internet in Vancouver', href: '/home-internet/vancouver' },
      { label: 'Home internet in Ontario', href: '/home-internet/ontario' },
      { label: 'Pre-arrival SIM plans', href: '/pre-arrival-sim' },
      { label: 'Mobile plans', href: '/mobile-plans' },
      { label: 'Newcomer guides', href: '/guides' },
    ],
  },
};

const includes = [
  'Unlimited data',
  'WiFi router and modem',
  'Free professional installation',
  'Nothing to pay online',
];

const elsewhere = {
  title: 'Outside these provinces?',
  body: 'We add provinces based on where people ask. Leave your email and we tell you the day plans open in yours.',
  action: { label: 'Join the wish list', href: internetWishListHref },
};

const otherProvinces = (except?: InternetProvince) => ({
  title: except ? 'Home internet in other provinces' : 'Home internet by province',
  links: internetProvinces
    .filter((province) => province !== except)
    .map((province) => ({
      label: internetProvinceNames[province],
      href: internetProvinceHref(province),
    })),
});

const costAnswer = (province?: InternetProvince): LandingFaq => ({
  id: 'cost',
  question: province
    ? `How much does home internet cost in ${internetProvinceNames[province]}?`
    : 'How much does home internet cost in Canada?',
  answer: province
    ? `With us, from $${lowestOf(internetPlansByProvince[province])}/mo in ${internetProvinceNames[province]}, in Canadian dollars before tax. Every plan includes unlimited data, a WiFi router and modem, and free professional installation.`
    : `With us, from $${lowestOf(internetPlansByProvince.SK)}/mo in Saskatchewan, $${lowestOf(internetPlansByProvince.BC)}/mo in British Columbia and Alberta, and $${lowestOf(internetPlansByProvince.MB)}/mo in Manitoba, in Canadian dollars before tax. Every plan includes unlimited data, a WiFi router and modem, and free professional installation.`,
});

/** /home-internet: the overview page with one card per province. */
export const internetLandingPage: LandingKitPage = {
  path: '/home-internet',
  title: 'Home Internet Plans by Province | Canadian Plans',
  description: `Unlimited home internet from $${lowestPrice}/mo in ${provinceSentence}. WiFi router included, free professional install, nothing to pay online. An advisor books your install date.`,
  breadcrumb: [{ label: 'Home', href: '/' }, { label: 'Home Internet' }],
  hero: {
    eyebrow: `Home internet · ${internetProvinces.join(', ')}`,
    title: 'Home internet for your new place, installed free.',
    lead: `Unlimited data and a WiFi router on every plan, up to ${topSpeedOf(allPlans)}. Pick your province, choose a plan, and an advisor books your install. Nothing to pay on this website.`,
    bullets: [],
    primary: { label: 'See plans for my province', href: '#plans' },
    secondary: { label: 'How it works', href: '#how-it-works' },
    price: `$${lowestPrice}`,
    chips: ['Free install', '$0 to order'],
    badge: { top: 'Plans from', price: `$${lowestPrice}`, suffix: '/mo · CAD' },
  },
  plans: {
    eyebrow: 'Plans and offers',
    title: 'Find home internet by province',
    lead: 'Prices and offers are set per province, never per city. Pick yours to see every plan and the current offer. Taxes are extra.',
    date: 'Prices as of October 2026 · CAD',
    cardsLabel: 'Provinces',
    includesTitle: 'Every plan includes',
    includes,
    aside: elsewhere,
  },
  faq: [
    costAnswer(),
    sharedFaq.install,
    sharedFaq.pay,
    sharedFaq.credit,
    sharedFaq.contract,
    {
      id: 'first-bill',
      question: 'When is the first bill?',
      answer:
        'In British Columbia, Alberta and Manitoba the first bill comes 15 days after installation, with nothing paid upfront. In Saskatchewan the first two months are free and billing starts in month three.',
    },
    sharedFaq.equipment,
    sharedFaq.provider,
    sharedFaq.availability,
    sharedFaq.cancel,
    sharedFaq.move,
  ],
  final: {
    title: 'Ready to be online from move-in day?',
    subtitle: `Unlimited internet from $${lowestPrice}/mo. Free install, nothing to pay online.`,
    primary: { label: 'See plans for my province', href: '#plans' },
  },
  sticky: {
    title: `Home internet from $${lowestPrice}/mo`,
    detail: 'Free install · Unlimited data · $0 to order',
  },
  moreLinks: otherProvinces(),
};

/** /home-internet/<province>: that province's plans, prices and offer. */
export function internetProvincePage(province: InternetProvince): LandingKitPage {
  const name = internetProvinceNames[province];
  const plans = internetPlansByProvince[province];
  const from = lowestOf(plans);
  const offer = offers[province];
  return {
    path: internetProvinceHref(province),
    title: `Home Internet in ${name} from $${from}/mo | Canadian Plans`,
    description: `High speed unlimited internet in ${name} from $${from}/month. ${offer.detail} Free WiFi router and modem, free professional install. Nothing to pay online.`,
    breadcrumb: [
      { label: 'Home', href: '/' },
      { label: 'Home Internet', href: '/home-internet' },
      { label: name },
    ],
    hero: {
      eyebrow: `Home internet · ${name}`,
      title: offer.heroTitle,
      lead: `High speed unlimited internet in ${name} from $${from}/month, up to ${topSpeedOf(plans)}. Choose a plan and an advisor calls to confirm your address and book the install. Nothing to pay on this website.`,
      bullets: offer.heroBullets,
      primary: { label: 'See plans and prices', href: '#plans' },
      secondary: { label: 'How it works', href: '#how-it-works' },
      price: `$${from}`,
      chips: ['Free install', '$0 to order'],
      badge: { top: `${name} from`, price: `$${from}`, suffix: '/mo · CAD' },
    },
    plans: {
      eyebrow: `Plans in ${name}`,
      title: `Choose your plan in ${name}.`,
      lead: `Every plan below is sold in ${name} with the same offer. Pick one and send your details; an advisor confirms your address and price before anything is booked.`,
      date: 'Prices as of October 2026 · CAD · taxes extra',
      cardsLabel: `${name} plans`,
      promoLabel: 'Offer',
      promo: offer.detail,
      includesTitle: 'Every plan includes',
      includes,
      aside: elsewhere,
    },
    faq: [
      costAnswer(province),
      { id: 'first-bill', question: 'When is the first bill?', answer: offer.firstBill },
      sharedFaq.install,
      sharedFaq.pay,
      sharedFaq.credit,
      sharedFaq.contract,
      sharedFaq.equipment,
      sharedFaq.provider,
      sharedFaq.availability,
      sharedFaq.cancel,
      sharedFaq.move,
    ],
    final: {
      title: `Ready for home internet in ${name}?`,
      subtitle: `Unlimited internet from $${from}/mo. ${capitalize(offer.badge)}, free install, nothing to pay online.`,
      primary: { label: 'See plans and prices', href: '#plans' },
    },
    sticky: {
      title: `${name} internet from $${from}/mo`,
      detail: `${capitalize(offer.badge)} · Free install · $0 to order`,
    },
    moreLinks: otherProvinces(province),
  };
}
