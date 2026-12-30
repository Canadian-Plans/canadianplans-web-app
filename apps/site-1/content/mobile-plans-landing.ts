import type { LandingFaq } from './landing-kit';
import { mobilePlans } from './mobile-plans';
import { MAX_LINES } from './order-forms';

const paymentDiscount = 10;
const advisor = { label: 'Talk to an advisor', href: '/contact' };
const compare = { label: 'Compare plans', href: '#plans' };
const [entryPrice, offerPrice, unlimitedPrice] = mobilePlans.map((plan) => plan.priceCad);

export const mobileLandingPage = {
  path: '/mobile-plans',
  mainId: 'mobile-main',
  title: 'Bring Your Own Phone Plans from $55/mo | Canadian Plans',
  description: `Three 5G+ mobile plans with unlimited talk and text, from $${entryPrice}/mo. Bring your unlocked phone, keep your number, eSIM or SIM card, no contract. Nothing to pay online; an advisor confirms your price.`,
  breadcrumb: [{ label: 'Home', href: '/' }, { label: 'Mobile Plans' }],
  plans: {
    eyebrow: 'Plans and prices',
    title: 'Compare mobile plans',
    lead: `Choose by data and where you travel. Prices include a $${paymentDiscount}/month automatic-payment discount and exclude tax.`,
    included: 'This plan includes:',
    note: 'Prices in CAD before tax. Confirm current prices and terms with your advisor before ordering. *Unlimited plan: data sharing not included.',
    action: 'Get this plan',
    monthly: '/month',
    payment: 'Postpaid · No connection fee',
    multiLine: {
      title: 'Ordering for more than one line?',
      detail: `Order up to ${MAX_LINES} lines in one request. Ask your advisor to confirm eligibility and the monthly price for each line.`,
    },
  },
  comparison: {
    eyebrow: 'Side by side',
    title: 'Compare plan details',
    lead: 'Check where you can use each plan, how much data you can use abroad, and which terms to confirm.',
    caption: 'The three mobile plans compared',
    columns: ['Feature', ...mobilePlans.map((plan) => plan.allowance)],
    rows: [
      {
        label: 'Monthly price¹',
        values: [`$${entryPrice}`, `$${offerPrice}`, `$${unlimitedPrice}`],
      },
      { label: 'Use in', values: ['Canada & US', 'Canada & US', 'Canada, US & Mexico'] },
      {
        label: 'US roaming data',
        values: ['Up to 5 GB/day', 'Up to 5 GB/day', 'Confirm allowance'],
      },
      { label: 'Hotspot', values: ['Confirm allowance', 'Confirm allowance', '50 GB'] },
      { label: 'Price lock', values: ['5 years²', '5 years²', 'Confirm terms'] },
    ],
    note: `¹CAD before tax, with the $${paymentDiscount} pre-authorized payment discount. ²Confirm which charges the price lock covers. Offers and eligibility require verification.`,
  },
  sim: {
    eyebrow: 'Your phone and SIM',
    title: 'Check your phone, then choose a SIM',
    lead: 'Send us your exact phone model. We check it is unlocked and supports eSIM, then you pick a format.',
    esim: {
      title: 'eSIM by email',
      body: 'For compatible devices. Follow the activation instructions sent after approval, and keep WiFi available during setup.',
      action: { label: 'Check phone compatibility', href: '/contact' },
    },
    physical: {
      title: 'Physical SIM card',
      body: 'Choose a physical SIM if you prefer a card or your phone does not support eSIM. Your advisor confirms delivery and setup.',
      note: 'Available for compatible unlocked phones.',
    },
  },
  switching: {
    title: 'How to switch your mobile plan',
    lead: 'An advisor helps confirm your plan, eligibility and activation details.',
    actions: [compare, advisor],
    stepLabel: 'Step',
    steps: [
      {
        title: 'Choose your plan',
        body: 'Pick your plan, number of lines and SIM format. Tell us if you want to keep your current number.',
      },
      {
        title: 'Review the requirements',
        body: 'Your advisor explains ID and credit checks, the provider, and the final monthly price.',
      },
      {
        title: 'Activate and transfer',
        body: 'Follow your activation instructions after approval. Keep your current plan active until your number has transferred.',
      },
    ],
  },
  faqIntro: {
    eyebrow: 'FAQ',
    title: ['Mobile plan', 'questions'],
    lead: 'Find answers about switching, billing and using your plan abroad.',
    creditCheckGuide: {
      prompt: 'New to Canada? Read our',
      label: 'guide to phone plan credit checks',
      href: '/guides/credit-check-phone-plan-canada',
    },
    helpTitle: 'Still have questions?',
    helpBody: 'Ask an advisor about your phone, number transfer or plan details.',
    action: advisor,
    symbols: { expand: '+', collapse: '−' },
  },
  faq: [
    {
      id: 'keep-number',
      question: 'Can I keep my current number?',
      answer:
        'Usually, an eligible active number can be transferred. Keep your old service active and follow your advisor’s transfer instructions.',
    },
    {
      id: 'unlocked',
      question: 'Will my unlocked phone work?',
      answer:
        'An unlocked phone still needs to support the provider’s network. Send us the model and regional version so compatibility can be checked.',
    },
    {
      id: 'credit',
      question: 'Is a credit check required?',
      answer:
        'These postpaid plans require identity and credit checks. Your advisor explains the requirements before activation. Pre-arrival SIM plans are available without a credit check.',
    },
    {
      id: 'pay',
      question: 'When do I pay?',
      answer:
        'Nothing is payable to Canadian Plans when submitting a request. The provider bills you after activation.',
    },
    {
      id: 'roaming',
      question: 'Can I use my plan in the US or Mexico?',
      answer:
        'The 100 GB and 175 GB plans include US usage. The Unlimited plan lists Canada, the US and Mexico. Confirm roaming limits before travel.',
    },
    {
      id: 'lines',
      question: 'Can I order for my family?',
      answer: `You can request up to ${MAX_LINES} lines in one order. Each line can have its own plan, subject to eligibility and approval.`,
    },
    {
      id: 'cancel',
      question: 'Is there a contract?',
      answer:
        'These plans are month to month. Your advisor can confirm cancellation terms and any remaining charges with your provider before you switch.',
    },
  ] satisfies readonly LandingFaq[],
  final: {
    eyebrow: 'Mobile plans',
    title: ['Find a mobile plan', 'for the way you use it'],
    subtitle: 'Compare your options and request a plan for the phone you already have.',
    primary: { label: 'Compare mobile plans', href: '#plans' },
    secondary: advisor,
  },
  sticky: {
    title: `Mobile plans from $${entryPrice}/mo`,
    detail: 'Keep your number · No contract · $0 to order',
    button: 'See plans',
  },
};

const planNotes = [
  {
    summary: '5G+ data, talk & text in Canada and the US.',
    extraFeatures: ['Easy Roam outside the US from $16/day', 'No contract. Cancel anytime.'],
    dataTerms: 'Ask your advisor about data sharing and speeds after 100 GB.',
  },
  {
    summary: 'More 5G+ data for Canada and the US.',
    extraFeatures: ['Easy Roam outside the US from $16/day', 'No contract. Cancel anytime.'],
    dataTerms: 'Ask your advisor about data sharing and speeds after 175 GB.',
  },
  {
    summary: 'Unlimited data at the provider’s fastest speeds, across Canada.',
    extraFeatures: ['Nationwide 5G+ network', 'No contract. Cancel anytime.'],
    dataTerms: 'Data sharing is not included on this plan.',
  },
] as const;

export const mobilePlanCards = mobilePlans.map((plan, index) => {
  const details = planNotes[index]!;
  return {
    id: plan.id,
    featured: plan.featured,
    brand: plan.badge ? `${plan.carrier} · ${plan.badge}` : plan.carrier,
    title: `${plan.allowance} data`,
    price: plan.amount,
    paymentNote: `With $${paymentDiscount}/month automatic-payment discount · $${plan.priceCad + paymentDiscount}/month without`,
    summary: details.summary,
    features: [
      ...plan.features.map((feature) => feature.replace(/^✓\s*/, '')),
      ...details.extraFeatures,
    ],
    dataTerms: details.dataTerms,
    href: `/order?plan=${plan.id}&category=mobile`,
  };
});
