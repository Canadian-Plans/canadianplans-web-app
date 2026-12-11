import type { PlanCardContent } from '@canadian-plans/ui/canadian-plans';
/**
 * Copy for /home-internet (SEO rewrite, 23 October 2026). Primary phrase: home internet
 * plans in BC, Alberta, Manitoba and Saskatchewan. Plan prices come from
 * internetPlansByProvince below, which mirrors the static catalogue.
 */
export const internetCopy = {
  title: 'Home Internet Plans in BC, Alberta, Manitoba & Saskatchewan | Canadian Plans',
  skip: 'Skip to main content',
  breadcrumbLabel: 'Breadcrumb',
  separator: '/',
  breadcrumb: [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: 'Home Internet',
    },
  ],
  hero: {
    eyebrow: 'Home internet & TV · British Columbia, Alberta, Manitoba, Saskatchewan',
    title: 'Unlimited home internet, installed free, from move-in day.',
    description:
      'Speeds up to 2 Gbps depending on your province. Unlimited data, a WiFi router and modem included, free professional installation and nothing to pay up front. Most homes are online within about 3 days of your call.',
    price: 'From $50/mo',
    priceNote: 'CAD, plus tax. Nothing paid online.',
    features: [
      '✓ Authorized sales agent based in Surrey, BC',
      '✓ WiFi router and modem included, no rental fee',
      '✓ New to Canada? Your advisor explains your options',
    ],
  },
  quick: {
    eyebrow: 'Quick answer · Updated October 2026',
    title: 'How much is home internet in Canada?',
    description:
      'Through Canadian Plans, unlimited home internet starts at $50 a month in Saskatchewan, $70 in British Columbia and Alberta, and $90 in Manitoba (CAD, taxes extra). Every plan includes unlimited data, a WiFi router and modem, free professional installation and no upfront payment. Saskatchewan plans come with the first two months free; BC, Alberta and Manitoba plans have a 2-year price lock and a 15-day trial, with the first bill 15 days after installation. Internet + TV bundles start at $90.',
  },
  plans: {
    heading: {
      eyebrow: 'Internet plans',
      title: ['Home internet plans and prices by province'],
    },
    date: 'Prices as of October 2026 · CAD, taxes extra',
    includesTitle: 'Every plan includes',
    includes: [
      '✓ Unlimited data, no overage',
      '✓ WiFi router and modem, no rental fee',
      '✓ Free professional installation',
      '✓ No upfront payment',
    ],
  },
  comparison: {
    heading: {
      title: ['What each internet speed feels like'],
      description:
        "Real examples instead of tech terms. Times are based on each plan's top speed. WiFi inside your home may be a bit slower.",
    },
    label: 'Internet speed comparison',
    featureLabel: 'Usage',
    columns: ['500 Mbps', '1 Gbps', '2 Gbps'],
    rows: [
      {
        label: '4K streams at once',
        values: ['3', '6', '8+'],
      },
      {
        label: 'HD video calls at once',
        values: ['6', '10+', '15+'],
      },
      {
        label: 'Download a 50 GB game',
        values: ['≈ 14 min', '≈ 7 min', '≈ 3 min'],
      },
      {
        label: 'Devices online comfortably',
        values: ['15', '30', '40+'],
      },
      {
        label: 'Best for',
        values: ['1–3 people', '4+ people', 'Big households and heavy users'],
      },
    ],
    note: 'Download times are theoretical at full plan speed (50 GB = 400 gigabits). Device and stream counts are guidance, not guarantees.',
  },
  tv: {
    eyebrow: 'Add TV & streaming',
    title: 'Internet and TV on one bill.',
    description:
      'Add TV with 120+ live channels and a PVR box to any plan, or in BC and Alberta choose StreamSaver TV with 70+ channels on the app plus Netflix, Disney+ and Apple TV. Your advisor explains the packages in plain words when you talk.',
    caption: 'Family on the sofa watching a hockey game on the living-room TV',
    button: 'See TV bundles →',
  },
  faq: {
    heading: {
      eyebrow: 'FAQ',
      title: ['Home internet', 'questions'],
      description: 'Talk to an advisor, Monday to Saturday, 9am to 9pm Pacific time.',
    },
    items: [
      {
        id: 'install',
        question: 'How fast can you install home internet?',
        answer:
          'Most installs happen within about 3 days of your call with an advisor. Tell us your move-in date and we book the first slot after you get the keys. Installation is free and a technician sets up the modem and WiFi.',
      },
      {
        id: 'cost',
        question: 'What does home internet cost each month?',
        answer:
          'From $50 a month in Saskatchewan, $70 in British Columbia and Alberta, and $90 in Manitoba, plus tax. Internet + TV bundles start at $90 in Saskatchewan, $115 in BC and Alberta and $150 in Manitoba. There is no upfront payment and no equipment rental fee.',
      },
      {
        id: 'credit',
        question: 'Do I need a Canadian credit history for home internet?',
        answer:
          'Not always. Many newcomers sign up with a passport and permit. If the provider needs a deposit or a different plan, your advisor tells you before anything is booked, so there are no surprises on install day.',
      },
      {
        id: 'internet-faq-0',
        question: 'Is there a contract?',
        answer:
          'Yes. Home internet comes with a service agreement with the provider, including the 2-year price lock in Manitoba, British Columbia and Alberta. Your advisor explains its length and terms before anything is booked.',
      },
      {
        id: 'promo',
        question: 'What promotions are included?',
        answer:
          'In Saskatchewan your first two months are free and billing starts in month three. In BC, Alberta and Manitoba there is no deposit or activation fee, your first bill comes 15 days after installation, your price is locked for 2 years, and you have a 15-day trial if the service is not right for you.',
      },
      {
        id: 'internet-faq-1',
        question: 'Can I book my internet install before I move in?',
        answer:
          'Yes. Add your move-in date to your order and an advisor books the first install slot after you get the keys.',
      },
      {
        id: 'internet-faq-2',
        question: 'Is the WiFi modem included?',
        answer:
          'Yes. A WiFi router and modem are included on every plan, with no monthly equipment rental fee.',
      },
      {
        id: 'provinces',
        question: 'Which provinces do you serve?',
        answer:
          'British Columbia, Alberta, Manitoba and Saskatchewan today, priced by province rather than by city. If you live somewhere else, join the wish list on the order page and we email you when your province opens. Mobile plans are available in every province.',
      },
      {
        id: 'internet-faq-3',
        question: 'What happens to my internet if I move again?',
        answer:
          'Talk to an advisor before you move. They check whether service is available at your new address and what it costs there, then book the transfer.',
      },
    ],
  },
};
export type InternetProvince = 'SK' | 'MB' | 'BC' | 'AB';
/**
 * An internet or internet + TV plan as sold in /order. `id` is the catalogue productKey
 * (packages/adapters/src/static-catalogue/site-1-plans.ts); keep prices in step with it.
 */
export interface InternetPlan extends PlanCardContent {
  readonly province: InternetProvince;
  readonly priceCad: number;
  readonly mbps: number;
}
export const internetProvinceNames: Record<InternetProvince, string> = {
  SK: 'Saskatchewan',
  MB: 'Manitoba',
  BC: 'British Columbia',
  AB: 'Alberta',
};
export const internetPromotions: Record<InternetProvince, string> = {
  SK: 'Up to 2 months free',
  MB: '2-year price lock',
  BC: '2-year price lock',
  AB: '2-year price lock',
};
const internetPlan = (
  province: InternetProvince,
  id: string,
  title: string,
  speed: string,
  mbps: number,
  priceCad: number,
  extra: readonly string[] = [],
  badge?: string,
): InternetPlan => ({
  id,
  province,
  priceCad,
  mbps,
  carrier: title,
  allowance: speed,
  amount: `$${priceCad}`,
  period: '/mo',
  finePrint: 'CAD · taxes extra · unlimited data',
  goodFor: `${internetPromotions[province]} · ${internetProvinceNames[province]}`,
  features: [`✓ Unlimited data up to ${speed}`, ...extra, '✓ Free WiFi router & modem'],
  buttonLabel: `Choose ${speed}`,
  selectedLabel: 'Selected ✓',
  ...(badge ? { badge } : {}),
});
const tv = ['✓ TV with 120+ channels', '✓ 1 PVR box'];
const streamSaver = ['✓ 70+ channels on the app', '✓ Netflix, Disney+ and Apple TV'];
const westernPlans = (province: 'BC' | 'AB'): InternetPlan[] => {
  const key = province.toLowerCase();
  return [
    internetPlan(province, `internet-${key}-500`, 'High Speed Unlimited', '500 Mbps', 500, 70),
    internetPlan(
      province,
      `internet-${key}-1000`,
      'High Speed Unlimited',
      '1 Gbps',
      1000,
      80,
      [],
      'Popular',
    ),
    internetPlan(
      province,
      `internet-streamsaver-${key}-1000`,
      'Internet + StreamSaver TV',
      '1 Gbps',
      1000,
      115,
      streamSaver,
    ),
    internetPlan(
      province,
      `internet-tv-${key}-1000`,
      'Internet + TV Bundle',
      '1 Gbps',
      1000,
      140,
      tv,
    ),
  ];
};
/** Every internet plan by province, exactly as /order sells it. */
export const internetPlansByProvince: Record<InternetProvince, readonly InternetPlan[]> = {
  SK: [
    internetPlan('SK', 'internet-sk-1000', 'High Speed Unlimited', '1 Gbps', 1000, 50),
    internetPlan(
      'SK',
      'internet-sk-2000',
      'High Speed Unlimited',
      '2 Gbps',
      2000,
      60,
      [],
      'Popular',
    ),
    internetPlan('SK', 'internet-tv-sk-1000', 'Internet + TV Bundle', '1 Gbps', 1000, 90, tv),
  ],
  MB: [
    internetPlan('MB', 'internet-mb-500', 'High Speed Unlimited', '500 Mbps', 500, 90),
    internetPlan(
      'MB',
      'internet-mb-2000',
      'High Speed Unlimited',
      '2 Gbps',
      2000,
      100,
      [],
      'Popular',
    ),
    internetPlan('MB', 'internet-tv-mb-2000', 'Internet + TV Bundle', '2 Gbps', 2000, 150, tv),
  ],
  BC: westernPlans('BC'),
  AB: westernPlans('AB'),
};
export const internetProvinces = [
  'SK',
  'MB',
  'BC',
  'AB',
] as const satisfies readonly InternetProvince[];
/** The order form link for one plan, or for a province's plan list. */
export const internetOrderHref = (province: string, plan?: InternetPlan) =>
  plan
    ? `/order?plan=${plan.id}&category=internet&province=${plan.province}`
    : `/order?category=internet&province=${province}`;
/** URL slug for each province page, e.g. /home-internet/british-columbia. */
export const internetProvinceSlugs: Record<InternetProvince, string> = {
  SK: 'saskatchewan',
  MB: 'manitoba',
  BC: 'british-columbia',
  AB: 'alberta',
};
export const internetProvinceHref = (province: InternetProvince) =>
  `/home-internet/${internetProvinceSlugs[province]}`;
