/**
 * Guide values shared by the Studio schema (./guide-schema-types.ts) and the storefront,
 * which reads guides at runtime. No `sanity` import here, so the storefront's server
 * pages do not bundle the Studio.
 */

/** Index topics; the same list as `GuideTopic` without `all`. */
export const GUIDE_TOPIC_VALUES = ['moving', 'phones', 'internet', 'credit'] as const;
export type GuideTopicValue = (typeof GUIDE_TOPIC_VALUES)[number];

/** Article block `_type` for each `ArticleBlock` kind. */
export const GUIDE_BLOCK_TYPES = {
  section: 'guideSection',
  checklist: 'guideChecklist',
  comparison: 'guideComparison',
  table: 'guideTable',
  'plan-cta': 'guidePlanCta',
  devices: 'guideDevices',
  steps: 'guideSteps',
  tip: 'guideTip',
  faq: 'guideFaq',
} as const;
