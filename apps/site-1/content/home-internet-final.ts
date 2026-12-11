import { internetProvinceNames, type InternetProvince } from './home-internet';
import { internetLandingPage, internetProvinceHref } from './home-internet-landing';
import { finalArtwork, finalIcons } from './final-artwork';
import type { LandingFaq } from './landing-kit';

const provinceOrder = ['BC', 'AB', 'SK', 'MB'] satisfies readonly InternetProvince[];
const chooseProvince = { label: 'Choose a province', href: '#plans' };
const advisor = { label: 'Talk to an advisor', href: '/contact' };

const existingFaq = new Map(internetLandingPage.faq.map((item) => [item.id, item]));
const faqOrder = [
  'availability',
  'pay',
  'cost',
  'install',
  'equipment',
  'provider',
  'credit',
  'contract',
  'first-bill',
  'move',
];

const faqItems: LandingFaq[] = faqOrder.map((id) => {
  const item = existingFaq.get(id);
  if (!item) throw new Error(`Missing home internet FAQ: ${id}`);
  if (id === 'contract') {
    const cancellation = existingFaq.get('cancel');
    if (!cancellation) throw new Error('Missing home internet cancellation FAQ');
    return {
      ...item,
      question: 'Is there a contract, and can I cancel?',
      answer: `${item.answer} ${cancellation.answer}`,
    };
  }
  return item;
});

export const finalHomeInternet = {
  heroArtwork: finalArtwork.homeInternet,
  provinces: {
    eyebrow: 'Home internet',
    title: 'Find home internet by province',
    lead: 'See where home internet is available.',
    mapTitle: 'Service areas',
    mapHeading: 'Explore the map',
    mapHelp: 'Choose a province below to see plans for that area.',
    mapArtwork: finalArtwork.canadaServiceMap,
    available: 'Available by service address',
    unavailable: 'Outside current service area',
    actionLabel: 'See plans',
    links: provinceOrder.map((province) => ({
      label: internetProvinceNames[province],
      href: internetProvinceHref(province),
    })),
  },
  speeds: {
    eyebrow: 'Choose a speed',
    title: 'Pick a speed by household',
    lead: 'Start with how many people use the internet at home and what they do online.',
    speedLabel: 'Suggested speed',
    featuredLabel: 'Good starting point',
    cards: [
      {
        icon: finalIcons.user,
        title: 'Light use',
        audience: '1–2 people',
        speed: '~500 Mbps',
        uses: ['Streaming and browsing', 'Video calls', 'Social media and email'],
      },
      {
        icon: finalIcons.users,
        title: 'Busy home',
        audience: '3–4 people',
        speed: '~1 Gbps',
        uses: [
          'Working or studying from home',
          'Several screens at once',
          'HD streaming in more than one room',
        ],
        featured: true,
      },
      {
        icon: finalIcons.bolt,
        title: 'Heavy use',
        audience: '5+ people or big downloads',
        speed: 'Fastest at your address',
        uses: ['Online gaming', '4K streaming on many devices', 'Large file uploads and downloads'],
      },
    ],
    note: 'Not sure? Your advisor checks which speeds are available at your address before you order.',
    guide: {
      label: 'How to get the best speed at home',
      href: '/guides/internet-speed-for-working-from-home-canada',
    },
  },
  included: {
    eyebrow: 'Before you choose a plan',
    title: 'Data, equipment and installation',
    lead: 'Three things to confirm with your advisor before you choose a plan.',
    cards: [
      {
        title: 'Data',
        body: 'Ask whether the plan includes unlimited data or a monthly cap, and what happens if you go over.',
        artwork: finalArtwork.wifiDevices,
      },
      {
        title: 'Installation',
        body: 'Ask about appointment times, any installation fee and whether someone needs to be home.',
        artwork: finalArtwork.lineNothingToPay,
      },
      {
        title: 'Equipment',
        body: 'Ask which WiFi router and modem come with the plan and whether there is a rental fee.',
        artwork: finalArtwork.lineFreeWifiRouter,
      },
    ],
  },
  installation: {
    title: 'From request to installation',
    lead: 'Here’s what happens after you find a plan you’re interested in.',
    stepLabel: 'Step',
    primary: chooseProvince,
    secondary: advisor,
    artwork: finalArtwork.advisorDesk,
    steps: [
      {
        title: 'Choose your province',
        body: 'Pick your province and send your contact details and service address. Nothing is payable to Canadian Plans when you order.',
      },
      {
        title: 'Review the details',
        body: 'An advisor checks your address and explains the provider, monthly price, requirements and installation options.',
      },
      {
        title: 'Get connected',
        body: 'We coordinate installation with the dealer. Your provider bills you after activation.',
      },
    ],
  },
  moveIn: {
    eyebrow: 'Moving day',
    title: 'Set up internet for your move-in date',
    body: 'Have your service address, unit number and preferred move-in date ready. An advisor can check installation appointments at your new address.',
    artwork: finalArtwork.familySofa,
    action: chooseProvince,
  },
  checklist: {
    eyebrow: 'Moving checklist',
    title: 'What to check before you move',
    cards: [
      {
        eyebrow: 'New to Canada',
        title: 'Ask about eligibility',
        body: 'Check which ID or documents the provider accepts and whether a credit check or deposit applies.',
      },
      {
        eyebrow: 'Renting',
        title: 'Check building access',
        body: 'Include your unit number. Ask your landlord or building manager about access if installation requires it.',
      },
      {
        eyebrow: 'Changing address',
        title: 'Check transfer options',
        body: 'If you already have internet, ask whether your plan can move to the new address and whether fees apply.',
      },
    ],
  },
  tv: {
    eyebrow: 'Internet + TV',
    title: 'Add TV to your internet plan',
    body: 'Compare live TV and streaming options. Your advisor can confirm the channels, equipment and total monthly price.',
    benefits: ['Live TV and recording', 'StreamSaver in BC and Alberta'],
    action: { label: 'Ask about TV bundles', href: '/contact' },
  },
  faq: {
    eyebrow: 'FAQ',
    title: 'Home internet questions',
    lead: 'Find answers about availability, billing and getting connected.',
    supportTitle: 'Still have questions?',
    supportBody: 'Have a question about your address or a plan? An advisor can help.',
    action: advisor,
    items: faqItems,
  },
  final: {
    eyebrow: 'Home internet',
    title: 'Find a home internet plan for your address',
    subtitle: 'Choose your province to compare plans and start a request.',
    primary: { label: 'Browse locations', href: '#plans' },
    secondary: advisor,
  },
} as const;
