import { defineArrayMember, defineField, defineType } from 'sanity';
import type { SchemaTypeDefinition } from 'sanity';

/**
 * Guides (docs/superpowers/specs/2026-12-02-guides-in-sanity.md). Field names match the
 * storefront's `GuideArticle` and `GuideListEntry` (apps/site-1/content), so a document
 * converts to the shape the guide pages already render. Author and reviewer are not
 * fields: guides are credited to the team in code (owner decision 22 Oct 2026, SEC-18).
 */

import { GUIDE_BLOCK_TYPES, GUIDE_TOPIC_VALUES, type GuideTopicValue } from './guide-values';

export { GUIDE_BLOCK_TYPES, GUIDE_TOPIC_VALUES, type GuideTopicValue };

const GUIDE_TOPIC_TITLES: Record<GuideTopicValue, string> = {
  moving: 'Moving to Canada',
  phones: 'Phones and eSIM',
  internet: 'Home internet',
  credit: 'Credit, bills and documents',
};

const ANCHOR = /^[a-z0-9-]+$/;
const anchorMessage = 'Lowercase letters, numbers and hyphens only';

const stringList = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [defineArrayMember({ type: 'string' })],
    ...(description ? { description } : {}),
  });

const requiredString = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: 'string',
    validation: (Rule) => Rule.required(),
    ...(description ? { description } : {}),
  });

const requiredText = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: 'text',
    rows: 3,
    validation: (Rule) => Rule.required(),
    ...(description ? { description } : {}),
  });

const anchorField = (description = 'Link target on the page, for example "what-to-bring".') =>
  defineField({
    name: 'id',
    title: 'Anchor',
    type: 'string',
    description,
    validation: (Rule) => Rule.required().regex(ANCHOR, { name: 'anchor' }).error(anchorMessage),
  });

const mobileLinesField = stringList(
  'mobileLines',
  'Phone line breaks',
  'Optional. The same text split into the lines shown on a phone.',
);

const coverField = defineField({
  name: 'cover',
  title: 'Cover image',
  type: 'image',
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'string',
      description: 'What the image shows, for people who cannot see it.',
      validation: (Rule) => Rule.required(),
    }),
  ],
  description: 'Without a cover the guide shows the plain placeholder.',
});

const orderRankField = defineField({
  name: 'orderRank',
  title: 'Position on the guides page',
  type: 'number',
  description: 'Lower numbers come first. Leave gaps (10, 20, 30) so a guide can go between.',
  validation: (Rule) => Rule.required().integer().min(0),
});

const topicField = defineField({
  name: 'topic',
  type: 'string',
  options: {
    list: GUIDE_TOPIC_VALUES.map((value) => ({ title: GUIDE_TOPIC_TITLES[value], value })),
    layout: 'radio',
  },
  validation: (Rule) => Rule.required(),
});

const keywordsField = stringList(
  'keywords',
  'Search words',
  'Extra words the search box on the guides page should match.',
);

const featuredField = defineField({
  name: 'featured',
  title: 'Featured on the guides page',
  type: 'boolean',
  description: 'Only one guide should be featured.',
  initialValue: false,
});

const cardDetailField = requiredString(
  'cardDetail',
  'Card line',
  'The small line on the guide card, for example "8 min read · Updated October 2026".',
);

const quickPoint = defineType({
  name: 'guideQuickPoint',
  title: 'Quick point',
  type: 'object',
  fields: [requiredString('label', 'Bold label'), requiredText('text', 'Text')],
  preview: { select: { title: 'label', subtitle: 'text' } },
});

const comparisonRow = defineType({
  name: 'guideComparisonRow',
  title: 'Plan',
  type: 'object',
  fields: [
    anchorField('Stable id for the plan, for example "fido-essential".'),
    requiredString('name', 'Plan name'),
    requiredString('data', 'Data'),
    requiredString('price', 'Price'),
    defineField({ name: 'storePrice', title: 'In-store price', type: 'string' }),
    defineField({ name: 'detail', title: 'Detail', type: 'string' }),
    requiredString('bestFor', 'Best for'),
    stringList('desktopBestForLines', 'Best for, desktop line breaks'),
    requiredText('mobileDescription', 'Phone description'),
    defineField({ name: 'popular', title: 'Mark as popular', type: 'boolean' }),
  ],
  preview: { select: { title: 'name', subtitle: 'price' } },
});

const tableRow = defineType({
  name: 'guideTableRow',
  title: 'Row',
  type: 'object',
  fields: [
    requiredString('label', 'First column'),
    defineField({
      name: 'values',
      title: 'Other columns',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: { select: { title: 'label' } },
});

const device = defineType({
  name: 'guideDevice',
  title: 'Device',
  type: 'object',
  fields: [
    anchorField('Stable id, for example "iphone".'),
    requiredString('title', 'Title'),
    requiredText('text', 'Steps'),
    requiredString('caption', 'Image caption'),
  ],
  preview: { select: { title: 'title' } },
});

const faqItem = defineType({
  name: 'guideFaqItem',
  title: 'Question',
  type: 'object',
  fields: [
    anchorField('Stable id, for example "faq-cost".'),
    requiredString('question', 'Question'),
    requiredText('answer', 'Answer'),
  ],
  preview: { select: { title: 'question' } },
});

const section = defineType({
  name: GUIDE_BLOCK_TYPES.section,
  title: 'Section',
  type: 'object',
  fields: [
    anchorField(),
    requiredString('title', 'Heading'),
    defineField({ name: 'text', title: 'Text', type: 'text', rows: 6 }),
    mobileLinesField,
  ],
  preview: { select: { title: 'title' }, prepare: ({ title }) => ({ title, subtitle: 'Section' }) },
});

const checklist = defineType({
  name: GUIDE_BLOCK_TYPES.checklist,
  title: 'Checklist',
  type: 'object',
  fields: [
    defineField({
      name: 'items',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: { first: 'items.0' },
    prepare: ({ first }) => ({ title: first, subtitle: 'Checklist' }),
  },
});

const comparison = defineType({
  name: GUIDE_BLOCK_TYPES.comparison,
  title: 'Plan comparison',
  type: 'object',
  fields: [
    defineField({
      name: 'rows',
      title: 'Plans',
      type: 'array',
      of: [defineArrayMember({ type: comparisonRow.name })],
      validation: (Rule) => Rule.required().min(1),
    }),
    requiredText('note', 'Note under the plans'),
  ],
  preview: { prepare: () => ({ title: 'Plan comparison' }) },
});

const table = defineType({
  name: GUIDE_BLOCK_TYPES.table,
  title: 'Table',
  type: 'object',
  fields: [
    anchorField(),
    requiredString('title', 'Heading'),
    requiredString('caption', 'Caption', 'Read out by screen readers.'),
    defineField({
      name: 'columns',
      title: 'Column headings',
      type: 'array',
      of: [defineArrayMember({ type: 'string' })],
      validation: (Rule) => Rule.required().min(2),
    }),
    defineField({
      name: 'rows',
      type: 'array',
      of: [defineArrayMember({ type: tableRow.name })],
      validation: (Rule) => Rule.required().min(1),
    }),
    requiredText('note', 'Note under the table'),
    defineField({
      name: 'compact',
      title: 'Fit on a phone screen',
      type: 'boolean',
      description: 'For short numeric tables only.',
    }),
  ],
  preview: { select: { title: 'title' }, prepare: ({ title }) => ({ title, subtitle: 'Table' }) },
});

const planCta = defineType({
  name: GUIDE_BLOCK_TYPES['plan-cta'],
  title: 'Plan button',
  type: 'object',
  fields: [
    requiredString('eyebrow', 'Small label'),
    requiredText('text', 'Text'),
    requiredString('label', 'Button text'),
    defineField({
      name: 'href',
      title: 'Button link',
      type: 'string',
      description: 'A page on this site, for example "/mobile-plans". Empty opens the eSIM plans.',
      validation: (Rule) =>
        Rule.custom((value) =>
          value === undefined || /^\/(?!\/)/.test(value) ? true : 'Start with a single "/"',
        ),
    }),
    mobileLinesField,
  ],
  preview: {
    select: { title: 'label', subtitle: 'eyebrow' },
    prepare: ({ title, subtitle }) => ({ title, subtitle: `Plan button · ${subtitle ?? ''}` }),
  },
});

const devices = defineType({
  name: GUIDE_BLOCK_TYPES.devices,
  title: 'Device instructions',
  type: 'object',
  fields: [
    defineField({
      name: 'items',
      title: 'Devices',
      type: 'array',
      of: [defineArrayMember({ type: device.name })],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: { prepare: () => ({ title: 'Device instructions' }) },
});

const steps = defineType({
  name: GUIDE_BLOCK_TYPES.steps,
  title: 'Numbered steps',
  type: 'object',
  fields: [
    anchorField(),
    requiredString('title', 'Heading'),
    defineField({
      name: 'items',
      title: 'Steps',
      type: 'array',
      of: [defineArrayMember({ type: 'text', rows: 2 })],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: { select: { title: 'title' }, prepare: ({ title }) => ({ title, subtitle: 'Steps' }) },
});

const tip = defineType({
  name: GUIDE_BLOCK_TYPES.tip,
  title: 'Tip',
  type: 'object',
  fields: [requiredString('label', 'Label'), requiredText('text', 'Text')],
  preview: { select: { title: 'label' }, prepare: ({ title }) => ({ title, subtitle: 'Tip' }) },
});

const faq = defineType({
  name: GUIDE_BLOCK_TYPES.faq,
  title: 'Questions and answers',
  type: 'object',
  fields: [
    anchorField(),
    requiredString('title', 'Heading'),
    defineField({
      name: 'items',
      title: 'Questions',
      type: 'array',
      of: [defineArrayMember({ type: faqItem.name })],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: { select: { title: 'title' }, prepare: ({ title }) => ({ title, subtitle: 'FAQ' }) },
});

const slugField = (description: string) =>
  defineField({
    name: 'slug',
    title: 'Address',
    type: 'slug',
    description,
    options: { source: 'title', maxLength: 96 },
    validation: (Rule) =>
      Rule.required().custom((value) =>
        value?.current && ANCHOR.test(value.current) ? true : anchorMessage,
      ),
  });

const guide = defineType({
  name: 'guide',
  title: 'Guide',
  type: 'document',
  groups: [
    { name: 'article', title: 'Article', default: true },
    { name: 'card', title: 'Guides page card' },
  ],
  fields: [
    { ...requiredString('title', 'Title'), group: 'article' },
    {
      ...slugField('The guide opens at /guides/<address>. Changing it breaks existing links.'),
      group: 'article',
    },
    {
      ...defineField({
        name: 'heading',
        title: 'Page heading',
        type: 'string',
        description: 'Optional. Empty uses the title as the page heading.',
      }),
      group: 'article',
    },
    {
      ...requiredString('breadcrumbTitle', 'Short title', 'Shown in the breadcrumb.'),
      group: 'article',
    },
    { ...requiredString('category', 'Category'), group: 'article' },
    {
      ...requiredText('description', 'Description', 'Under the title and in search results.'),
      group: 'article',
    },
    {
      ...defineField({
        name: 'updated',
        title: 'Last checked',
        type: 'date',
        validation: (Rule) => Rule.required(),
      }),
      group: 'article',
    },
    {
      ...requiredString(
        'updatedLabel',
        'Last checked, as shown',
        'For example "Updated October 2026".',
      ),
      group: 'article',
    },
    {
      ...requiredString('readingLabel', 'Reading time', 'For example "8 min read".'),
      group: 'article',
    },
    { ...coverField, group: ['article', 'card'] },
    {
      ...requiredString('imageCaption', 'Image caption', 'Shown when there is no cover.'),
      group: 'article',
    },
    {
      ...requiredText('quickAnswer', 'Quick answer', 'One or two sentences that answer the title.'),
      group: 'article',
    },
    { ...stringList('quickMobileLines', 'Quick answer, phone line breaks'), group: 'article' },
    {
      ...defineField({
        name: 'quickPoints',
        title: 'Quick points',
        type: 'array',
        of: [defineArrayMember({ type: quickPoint.name })],
        validation: (Rule) => Rule.required().min(1),
      }),
      group: 'article',
    },
    {
      ...defineField({
        name: 'blocks',
        title: 'Article',
        type: 'array',
        of: Object.values(GUIDE_BLOCK_TYPES).map((type) => defineArrayMember({ type })),
        validation: (Rule) => Rule.required().min(1),
      }),
      group: 'article',
    },
    {
      ...requiredText('sources', 'Sources', 'Where the facts were checked.'),
      group: 'article',
    },
    {
      ...stringList(
        'related',
        'Keep reading',
        'Addresses of up to three guides or guide cards to suggest at the end.',
      ),
      group: 'article',
    },
    { ...topicField, group: 'card' },
    { ...cardDetailField, group: 'card' },
    { ...featuredField, group: 'card' },
    { ...keywordsField, group: 'card' },
    { ...orderRankField, group: 'card' },
    {
      ...defineField({
        name: 'cardTitle',
        title: 'Card title',
        type: 'string',
        description: 'Optional. Empty uses the guide title.',
      }),
      group: 'card',
    },
    {
      ...defineField({
        name: 'cardCategory',
        title: 'Card category',
        type: 'string',
        description: 'Optional. Empty uses the category.',
      }),
      group: 'card',
    },
    {
      ...defineField({
        name: 'cardCaption',
        title: 'Card image caption',
        type: 'string',
        description: 'Optional. Empty uses the image caption.',
      }),
      group: 'card',
    },
    {
      ...defineField({
        name: 'cardDescription',
        title: 'Card description',
        type: 'text',
        rows: 3,
        description: 'Optional. Empty uses the description.',
      }),
      group: 'card',
    },
  ],
  orderings: [
    {
      title: 'Guides page order',
      name: 'orderRankAsc',
      by: [{ field: 'orderRank', direction: 'asc' }],
    },
  ],
  preview: { select: { title: 'title', subtitle: 'slug.current', media: 'cover' } },
});

const guideLink = defineType({
  name: 'guideLink',
  title: 'Guide card (other page)',
  type: 'document',
  description: 'A card on the guides page that opens another page of the site.',
  fields: [
    requiredString('title', 'Title'),
    slugField('A short name for the card; other guides use it under "Keep reading".'),
    defineField({
      name: 'href',
      title: 'Page it opens',
      type: 'string',
      description: 'A page on this site, for example "/pre-arrival-sim/students".',
      validation: (Rule) =>
        Rule.required().custom((value) =>
          value && /^\/(?!\/)/.test(value) ? true : 'Start with a single "/"',
        ),
    }),
    requiredString('category', 'Category'),
    topicField,
    cardDetailField,
    requiredString('cardCaption', 'Image caption'),
    defineField({ name: 'description', type: 'text', rows: 3 }),
    keywordsField,
    featuredField,
    coverField,
    orderRankField,
  ],
  orderings: [
    {
      title: 'Guides page order',
      name: 'orderRankAsc',
      by: [{ field: 'orderRank', direction: 'asc' }],
    },
  ],
  preview: { select: { title: 'title', subtitle: 'href', media: 'cover' } },
});

export const guideDocumentTypes = [guide, guideLink] satisfies SchemaTypeDefinition[];

export const guideObjectTypes = [
  quickPoint,
  comparisonRow,
  tableRow,
  device,
  faqItem,
  section,
  checklist,
  comparison,
  table,
  planCta,
  devices,
  steps,
  tip,
  faq,
] satisfies SchemaTypeDefinition[];
