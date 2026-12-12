import { websiteContactTopics, websiteContactTopicSchema } from '@canadian-plans/crm-contracts';
import { componentAssets } from './components';

export const contactCopy = {
  title: 'Contact Canadian Plans: Phone, Email & Surrey, BC Address',
  description:
    'Call or send a message to Canadian Plans about your SIM, mobile plan or internet service. Based in Surrey, BC.',
  skip: 'Skip to main content',
  hero: {
    eyebrow: 'Canadian Plans support',
    title: 'Contact us',
    description:
      'Have a question about a SIM, mobile plan or internet service? Tell us what you need and an advisor will reply by email.',
  },
  channels: {
    title: 'Other ways to reach us',
    items: [
      { id: 'phone', label: 'Phone', value: '+1 778-682-3771', href: 'tel:+17786823771' },
      {
        id: 'email',
        label: 'Email',
        value: 'info@canadianplans.com',
        href: 'mailto:info@canadianplans.com',
      },
      { id: 'address', label: 'Address', value: '9981 Whalley Blvd, Surrey, BC' },
    ],
  },
  message: {
    title: 'Send a message',
    required: 'Fields marked with an asterisk (*) are required.',
    name: { label: 'Full name *', placeholder: 'First and last name' },
    email: { label: 'Email address *', placeholder: 'you@example.com' },
    topic: { label: 'What can we help with? *', placeholder: 'Choose a topic' },
    reference: { label: 'Request reference (optional)', placeholder: 'If you have one' },
    message: { label: 'Message *', placeholder: 'Tell us how we can help.' },
    caution: 'Please do not include passwords or payment details.',
    privacy: { label: 'Privacy policy', href: '/privacy' },
    submit: 'Send message',
    sending: 'Sending…',
    result: 'We received your message. An advisor will reply by email.',
    failed: 'We couldn’t send your message. Try again or email us at info@canadianplans.com.',
  },
  support: {
    eyebrow: 'More ways to get help',
    title: 'Find the right support',
    active: {
      title: 'Already have an active service?',
      description:
        'Contact your provider directly for help with billing, outages or changes to your active plan.',
      trackLabel: 'Track a Canadian Plans request →',
    },
    guides: {
      title: 'Looking for a quick answer?',
      description:
        'Find step-by-step help with SIM and eSIM setup, phone compatibility and internet plans.',
      label: 'Browse guides →',
      href: '/guides',
    },
  },
  errors: {
    name: 'Enter your name (up to 160 characters).',
    email: 'Enter a valid email address.',
    topic: 'Choose a topic.',
    reference: 'Enter up to 80 characters.',
    message: 'Enter a message (up to 4,000 characters).',
  },
} as const;

export const contactTopics = websiteContactTopicSchema.options.map((value) => ({
  value,
  label: websiteContactTopics[value],
}));

export const contactAssets = {
  ...componentAssets,
  channels: {
    phone: { src: '/design/final/icon-phone.svg', width: 24, height: 24 },
    email: { src: '/design/final/icon-email.svg', width: 24, height: 24 },
    address: { src: '/design/final/icon-footer-location.svg', width: 10.8, height: 13 },
  },
};
