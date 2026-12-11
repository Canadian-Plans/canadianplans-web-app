import { preArrivalPlanGroups } from './pre-arrival-landing';
import type { LandingKitShared } from './landing-kit';

export const preArrivalPlansPage = {
  path: '/pre-arrival-sim/plans',
  title: 'Pre-arrival SIM plans for Canada | Canadian Plans',
  heading: 'Pre-arrival SIM plans for Canada',
  eyebrow: 'Pre-arrival plans',
  description:
    'Compare monthly Rogers and Fido plans and prepaid Chatr plans for your stay in Canada.',
  payment:
    'Nothing payable to Canadian Plans when you order. The provider bills you after activation.',
  compareLink: 'Compare pre-arrival plans side by side',
  groupsTitle: 'Which plan do you need?',
  fitTitle: 'Is a monthly plan right for you?',
  groupsLabel: 'Pick a plan for your stay',
  overviewLink: { label: 'How pre-arrival eSIM works', href: '/pre-arrival-sim' },
  relatedTitle: 'Planning your arrival?',
  relatedLinks: [
    { label: 'International students', href: '/pre-arrival-sim/students' },
    { label: 'Moving from India', href: '/pre-arrival-sim/from-india' },
    { label: 'Newcomer guides', href: '/guides' },
  ],
} as const;

export function preArrivalComparison(group: (typeof preArrivalPlanGroups)[number]) {
  return {
    id: `compare-${group.id}`,
    eyebrow: 'Plan details',
    title: 'Compare plans side by side',
    lead: group.description,
    caption: `Compare plans for ${group.title}`,
    rowHeaderLabel: 'Plan feature',
    columns: group.cards.map((card) => `${card.eyebrow} · ${card.name}`),
    recommended: group.cards.findIndex((card) => card.featured),
    recommendedLabel: group.cards.find((card) => card.featured)?.tag ?? '',
    rows: [
      {
        label: 'Price',
        values: group.cards.map((card) => `${card.currency}${card.price}${card.period} + tax`),
      },
      { label: 'Best for', values: group.cards.map((card) => card.context) },
      { label: 'Included', values: group.cards.map((card) => card.includes.join(' · ')) },
    ],
    note: preArrivalPlansPage.payment,
    action: { label: 'See plans', href: '#plans' },
  } satisfies NonNullable<LandingKitShared['table']>;
}
