import { arrivalPlans } from './pre-arrival';
import { preArrivalFinal } from './pre-arrival-final';
import { preArrivalPlanGroups } from './pre-arrival-landing';

const { plans, planCard } = preArrivalFinal;

export const preArrivalPlansPage = {
  path: '/pre-arrival-sim/plans',
  title: 'Pre-arrival SIM plans for Canada | Canadian Plans',
  eyebrow: 'Pre-arrival plans',
  heading: 'Pre-arrival SIM plans for Canada',
  description:
    'Compare monthly Rogers and Fido plans and prepaid Chatr plans for your stay in Canada.',
  lead: 'Choose your Canadian phone plan before you fly. Compare prices, data, calling and roaming.',
  ordering: plans.ordering,
  finePrint: plans.date,
  compareLink: 'Compare pre-arrival plans side by side',
  planCard: {
    ...planCard,
    action: plans.action,
    details: plans.details,
    tax: ' + tax',
  },
  labels: plans.groupLabels,
  comparison: {
    title: 'Compare plans side by side',
    feature: 'Plan feature',
    data: 'High-speed data',
    reduced: 'After high-speed allowance',
    calls: 'Canada-wide calls and texts',
    usa: 'U.S. roaming',
    hotspot: 'Hotspot',
    included: 'Included',
    limited: 'Reduced speeds',
    unknown: 'Check plan terms',
  },
  options: {
    eyebrow: 'Prepaid or postpaid',
    title: 'Which plan do you need?',
    lead: 'Your stay and your documents decide. Choose the closest match and your advisor confirms the rest.',
    byGroup: {
      monthly: {
        title: 'Student, PR or work permit',
        points: [
          'Staying more than 90 days',
          'Monthly billing starts on your activation date',
          'Your advisor confirms the documents you need',
        ],
        action: 'See postpaid plans',
      },
      prepaid: {
        title: 'Tourist or Super Visa',
        points: [
          'Visiting for a shorter stay',
          'Pick a plan that fits your travel dates',
          'Your advisor confirms what applies to you',
        ],
        action: 'See prepaid options',
      },
    },
  },
  fit: {
    title: 'Is a monthly plan right for you?',
    points: [
      {
        title: 'You’re coming to study, work or settle',
        description: 'A monthly plan can suit a longer stay in Canada.',
      },
      {
        title: 'You want a Canadian mobile number',
        description: 'Use it for calls and texts with your school, employer or housing contact.',
      },
      {
        title: 'You prefer monthly billing',
        description:
          'Compare prices in CAD before tax. For monthly plans, billing starts on the day your line activates.',
      },
      {
        title: 'You want to arrange your SIM before you fly',
        description:
          'Confirm your SIM format, setup steps and activation date with your advisor before you fly.',
      },
    ],
    shortStay: {
      title: 'Visiting for a shorter stay?',
      description: 'Check which prepaid options fit your travel dates.',
    },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Pre-arrival plan questions',
    lead: 'Check billing, SIM format, activation and coverage before ordering.',
    help: {
      title: 'Still have questions?',
      description: 'Ask an advisor about selecting or setting up your plan.',
      action: 'Talk to an advisor',
      href: '/contact',
    },
    items: [
      {
        id: 'payment',
        question: 'Do I pay when I order?',
        answer:
          'You pay Canadian Plans nothing when you submit your order. The provider bills you directly. For monthly plans, billing starts on the day your line activates.',
      },
      {
        id: 'sim-format',
        question: 'Should I choose eSIM or a physical SIM?',
        answer:
          'The online order form is for eSIM only. If you’re ordering from Bangladesh and want a physical SIM, ask an advisor to confirm your options before ordering. In other countries the pre-arrival option is eSIM. Use an unlocked phone that supports your SIM format.',
      },
      {
        id: 'activation',
        question: 'When will my line activate?',
        answer:
          'We usually activate your line around departure, before your flight. Ask your advisor to confirm the timing for your plan. For monthly plans, billing starts on the day your line activates.',
      },
      {
        id: 'roaming',
        question: 'Which plan includes U.S. roaming?',
        answer:
          'The 120 GB Rogers option lists U.S. roaming. Confirm destinations, terms and any limits for the selected plan.',
      },
    ],
  },
  relatedTitle: 'Planning your arrival?',
  relatedLinks: [
    { label: 'For international students', href: '/pre-arrival-sim/students' },
    { label: 'Travelling from India', href: '/pre-arrival-sim/from-india' },
  ],
} as const;

export type CatalogPlanGroup = (typeof preArrivalPlanGroups)[number]['id'];

export const catalogPlans = preArrivalPlanGroups.map((group) => ({
  ...group,
  cards: group.cards.flatMap((card) => {
    const plan = arrivalPlans.find(({ id }) => id === card.id);
    if (!plan) return [];
    return [
      {
        ...card,
        carrier: plan.carrier.split(' · ')[0],
        unlimited: plan.features[0]?.includes('then unlimited'),
        reduced: plan.features.some((line) => /reduced speed|slower speed/.test(line)),
        calls: plan.features.some((line) =>
          /Unlimited.*(?:Canada|Canada-wide).*calling/.test(line),
        ),
        usa: plan.features.some((line) => line.includes('roaming included')),
        hotspot: plan.features.some((line) => line.includes('hotspot included')),
      },
    ];
  }),
}));
