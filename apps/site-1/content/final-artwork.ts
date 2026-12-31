import type { FigmaAsset } from '@canadian-plans/ui/canadian-plans';

/**
 * Artwork from the Final Degsin page of the Canadian Plans Figma file, exported
 * into /public/design/final. Raster files are 2x the largest slot they fill and
 * already carry the frame's crop, so slots render them with `object-fit`.
 * `nodeId` names the first Figma layer that uses the image.
 */
export interface FinalArtworkAsset extends FigmaAsset {
  readonly alt: string;
  /** Photos fill their slot; 3D and line illustrations keep their whole outline. */
  readonly fit: 'cover' | 'contain';
}

const art = (
  name: string,
  width: number,
  height: number,
  nodeId: string,
  alt: string,
  fit: FinalArtworkAsset['fit'] = 'contain',
  extension: 'webp' | 'svg' = 'webp',
): FinalArtworkAsset => ({
  src: `/design/final/${name}.${extension}`,
  width,
  height,
  nodeId,
  alt,
  fit,
});

export const finalArtwork = {
  preArrivalEsim: art(
    'art-pre-arrival-esim',
    800,
    800,
    '207:401',
    'Phone showing a boarding pass with an eSIM card beside it',
  ),
  mobile5g: art('art-mobile-5g', 800, 800, '207:405', 'Smartphone with a 5G signal badge'),
  homeInternet: art('art-home-internet', 800, 800, '207:409', 'House with a WiFi router'),
  business: art('art-business', 800, 800, '207:413', 'Storefront with a WiFi signal'),
  wifiDevices: art('art-wifi-devices', 640, 640, '327:908', 'Phone and laptop connected to WiFi'),
  phoneTalk: art(
    'art-phone-talk',
    635,
    635,
    '251:221',
    'Phone with call and message bubbles and a Canadian flag',
  ),
  phoneHotspot: art(
    'art-phone-hotspot',
    444,
    444,
    '251:232',
    'Phone sharing its connection with a laptop',
  ),
  offerGift: art(
    'art-offer-gift',
    768,
    658,
    '207:602',
    'WiFi router in a gift box tagged 2 months free',
  ),
  benefitSpeed: art(
    'benefit-speed',
    760,
    500,
    '220:1161',
    'Parent and child playing a video game together',
    'cover',
  ),
  benefitPay: art(
    'benefit-pay',
    760,
    500,
    '220:1166',
    'Woman relaxing in a chair while using her phone',
    'cover',
  ),
  benefitEveryone: art(
    'benefit-everyone',
    760,
    500,
    '220:1171',
    'Group of smiling friends',
    'cover',
  ),
  travellerWide: art(
    'photo-traveller-wide',
    1160,
    880,
    '207:645',
    'Two travellers taking a selfie with their luggage at the airport',
    'cover',
  ),
  travellerTall: art(
    'photo-traveller-tall',
    959,
    1040,
    '377:963',
    'Two travellers taking a selfie with their luggage at the airport',
    'cover',
  ),
  travellerFeature: art(
    'photo-traveller-feature',
    1120,
    956,
    '339:817',
    'Two travellers taking a selfie with their luggage at the airport',
    'cover',
  ),
  familySofa: art(
    'photo-family-sofa',
    1160,
    880,
    '207:647',
    'Family on a sofa using a laptop and phones at home',
    'cover',
  ),
  callHomeWide: art(
    'photo-call-home-wide',
    1160,
    880,
    '207:677',
    'Woman laughing while on a phone call',
    'cover',
  ),
  callHomeTall: art(
    'photo-call-home-tall',
    757,
    840,
    '251:222',
    'Woman laughing while on a phone call',
    'cover',
  ),
  advisorDesk: art(
    'photo-advisor-desk',
    1112,
    920,
    '207:844',
    'Person at a desk checking their phone beside a laptop',
    'cover',
  ),
  studentTall: art(
    'photo-student-tall',
    959,
    1040,
    '359:819',
    'Student on campus looking at her phone',
    'cover',
  ),
  studentWide: art(
    'photo-student-wide',
    1032,
    856,
    '379:1157',
    'Student on campus looking at her phone',
    'cover',
  ),
  audienceStudents: art(
    'audience-students',
    556,
    400,
    '251:590',
    'International student on campus',
    'cover',
  ),
  audienceWorkers: art(
    'audience-workers',
    556,
    400,
    '251:602',
    'New colleagues greeting each other on a first day at work',
    'cover',
  ),
  audienceNewResidents: art(
    'audience-new-residents',
    556,
    400,
    '251:614',
    'Family arriving at their new home with boxes',
    'cover',
  ),
  audienceVisitors: art(
    'audience-visitors',
    556,
    400,
    '251:626',
    'Grandparents arriving at the airport',
    'cover',
  ),
  lineNothingToPay: art(
    'line-nothing-to-pay',
    240,
    180,
    '207:687',
    'Person filling in an online form beside an empty wallet',
    'contain',
    'svg',
  ),
  lineNumberBeforeLand: art(
    'line-number-before-land',
    240,
    180,
    '207:725',
    'Traveller holding a phone beside a plane and a maple leaf',
    'contain',
    'svg',
  ),
  lineFreeWifiRouter: art(
    'line-free-wifi-router',
    240,
    180,
    '207:762',
    'Person unpacking a WiFi router',
    'contain',
    'svg',
  ),
  canadaServiceMap: art(
    'canada-service-map',
    832,
    712,
    '327:855',
    'Map of Canada with British Columbia, Alberta, Saskatchewan and Manitoba highlighted as home internet service areas',
    'contain',
    'svg',
  ),
} as const satisfies Record<string, FinalArtworkAsset>;

export type FinalArtworkKey = keyof typeof finalArtwork;

/** Service artwork shared by the home picker, closing tiles and page heroes. */
export const finalServiceArtwork = {
  'pre-arrival': finalArtwork.preArrivalEsim,
  'home-internet': finalArtwork.homeInternet,
  mobile: finalArtwork.mobile5g,
  business: finalArtwork.business,
} as const satisfies Record<string, FinalArtworkAsset>;

/** Home page slots, keyed the way the home content keys its cards. */
export const homeArtwork = {
  benefits: {
    blue: finalArtwork.benefitSpeed,
    amber: finalArtwork.benefitPay,
    mint: finalArtwork.benefitEveryone,
  },
  offer: finalArtwork.offerGift,
  serviceRows: {
    'pre-arrival': finalArtwork.travellerWide,
    'home-internet': finalArtwork.familySofa,
    mobile: finalArtwork.callHomeWide,
    business: finalArtwork.business,
  },
  /** In card order: no upfront payment, no credit check, free WiFi router. */
  value: [
    finalArtwork.lineNothingToPay,
    finalArtwork.lineNumberBeforeLand,
    finalArtwork.lineFreeWifiRouter,
  ],
  howItWorks: finalArtwork.advisorDesk,
} as const;

/** Stroke icons from the Final Degsin icon badges, with their Figma colours. */
export const finalIcons = {
  email: art('icon-email', 24, 24, '251:241', 'Email', 'contain', 'svg'),
  globe: art('icon-globe', 24, 24, '251:262', 'Globe', 'contain', 'svg'),
  unlocked: art('icon-unlocked', 22, 22, '251:497', 'Unlocked padlock', 'contain', 'svg'),
  esim: art('icon-esim', 22, 22, '251:505', 'Phone with an eSIM chip', 'contain', 'svg'),
  user: art('icon-user', 24, 24, '328:915', 'One person', 'contain', 'svg'),
  users: art('icon-users', 24, 24, '328:942', 'Group of people', 'contain', 'svg'),
  bolt: art('icon-bolt', 24, 24, '328:973', 'Lightning bolt', 'contain', 'svg'),
  chat: art('icon-chat', 22, 22, '328:998', 'Chat bubble', 'contain', 'svg'),
  phone: art('icon-phone', 24, 24, '359:987', 'Phone', 'contain', 'svg'),
  document: art('icon-document', 24, 24, '359:995', 'Document', 'contain', 'svg'),
  calendar: art('icon-calendar', 24, 24, '359:1004', 'Calendar', 'contain', 'svg'),
  bill: art('icon-bill', 24, 24, '359:1012', 'Bill', 'contain', 'svg'),
} as const satisfies Record<string, FinalArtworkAsset>;

/**
 * Guide-card artwork from the Final Degsin Guides frame, for guides without a
 * CMS cover. A CMS cover always wins. The airport and first-bill cards are
 * empty in Figma; they reuse the closest matching artwork.
 */
export const guideCardArtwork: Readonly<Record<string, FinalArtworkAsset>> = {
  'virtual-canadian-phone-number-vs-sim': finalArtwork.phoneTalk,
  'prepaid-vs-postpaid-plans-canada': finalArtwork.advisorDesk,
  'phone-plans-international-students-canada': finalArtwork.studentWide,
  'canada-airport-sim-vs-ordering-ahead': finalArtwork.travellerWide,
  'foreign-phone-compatibility-canada': finalArtwork.callHomeWide,
  'documents-for-phone-plan-canada': finalArtwork.preArrivalEsim,
  'canadian-esim-locked-phone-check': finalArtwork.mobile5g,
  'how-to-activate-canadian-esim': finalArtwork.wifiDevices,
  'first-canadian-phone-bill-explained': finalArtwork.lineNothingToPay,
};
