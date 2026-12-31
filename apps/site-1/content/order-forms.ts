/**
 * Copy for the integrated order form's three categories (ADR 0005, D7): the
 * pre-arrival eSIM form, the internet and TV form, and the mobile (bring your
 * own device) form. The two Canadian-resident forms follow the Canada Wide
 * forms; the field names, options and rules mirror them.
 */

export const MIN_LINES = 1;
export const MAX_LINES = 10;

/** "Current provider" answers for mobile, stored as written so staff read them as-is. */
export const MOBILE_PROVIDERS = [
  'Rogers',
  'Bell',
  'TELUS',
  'Fido',
  'Koodo',
  'Virgin Plus',
  'Freedom Mobile',
  'Public Mobile',
  'Chatr',
  'Lucky Mobile',
  'Other',
  "None – I don't have a phone plan",
] as const;

export const SIM_TYPE_OPTIONS = [
  { value: 'esim', label: 'eSIM (digital, no card to wait for)' },
  { value: 'physical', label: 'Physical SIM card (the provider sends it to you)' },
] as const;

export const KEEP_NUMBER_OPTIONS = [
  { value: 'yes', label: 'Yes, keep my number' },
  { value: 'no', label: 'No, give me a new number' },
] as const;

/** Adults only, for the plans that run an identity check. */
export const MINIMUM_AGE = 18;
export const MAXIMUM_AGE = 120;

/** Customer-facing names for document checklist keys; an unknown key falls back to its text. */
const checklistLabels: Readonly<Record<string, string>> = {
  passport: 'Passport',
  visa: 'Visa or permit',
  address_proof: 'Proof of address',
  government_id: "Government-issued ID (driver's licence, provincial ID or passport)",
  none: 'No documents required',
};

export const orderFormContent = {
  checklistLabels,

  waitlist: {
    title: 'Tell me when plans are available',
    description:
      'Leave your email and we will write to you once when internet and TV plans become available in your province.',
    emailLabel: 'Email',
    submit: 'Add me to the list',
    notice:
      'We use your email only to tell you about plans in this province. You can ask us to remove it at any time.',
    emailError: 'Enter a valid email address.',
    failed: 'We could not add you to the list. Please try again.',
    done: 'Thank you. We will email you when plans are available in your province.',
  },

  fields: {
    fullName: { label: 'Full name' },
    email: { label: 'Email' },
    phone: { label: 'Phone' },
    countryCode: { label: 'Country code', hint: 'Two letters, for example IN or BD.' },
    currentCountry: { label: 'Country you are in now' },
    destination: { label: 'Destination in Canada' },
    arrivalDate: { label: 'Arrival date' },
    province: { label: 'Province', placeholder: 'Choose your province' },
    dateOfBirth: { label: 'Date of birth', hint: 'You must be 18 or older to order.' },
    streetAddress: { label: 'Street address' },
    aptUnit: { label: 'Apartment or unit (optional)' },
    city: { label: 'City' },
    postalCode: { label: 'Postal code', hint: 'For example A1A 1A1' },
    currentProvider: { label: 'Current provider' },
    currentProviderOptional: { label: 'Current provider (optional)' },
    preferredInstallationTime: {
      label: 'Preferred installation time (optional)',
      hint: 'For example weekday mornings.',
    },
    lines: { label: 'How many lines do you need?', hint: 'Between 1 and 10.' },
    keepNumber: { label: 'Keep your phone number?' },
    simType: { label: 'eSIM or SIM card?' },
    creditCheckConsent: {
      label:
        'I agree that my ID can be used for an identity and credit check on this order. It is used only for that check.',
    },
  },

  errors: {
    fullName: 'Enter your full name.',
    email: 'Enter a valid email address.',
    phone: 'Enter your phone number.',
    phoneCanadian: 'Enter a phone number with at least 10 digits.',
    countryCode: 'Use the two-letter code of your country, for example IN or BD.',
    currentCountry: 'Enter the country you are in now.',
    destination: 'Enter your destination in Canada.',
    arrivalDate: 'Enter your arrival date.',
    province: 'Choose your province.',
    dateOfBirth: 'Enter a valid date of birth.',
    dateOfBirthImpossible: 'That date of birth is not valid.',
    dateOfBirthUnderage: `You must be ${MINIMUM_AGE} or older to order.`,
    streetAddress: 'Enter your street address.',
    city: 'Enter your city.',
    postalCode: 'Enter a valid postal code, for example A1A 1A1.',
    postalCodeProvince: 'That postal code is not in the province you chose.',
    currentProvider: 'Choose your current provider.',
    lines: `Choose ${MIN_LINES} to ${MAX_LINES} lines.`,
    keepNumber: 'Choose whether to keep your number.',
    simType: 'Choose an eSIM or a physical SIM.',
    creditCheckConsent: 'Please confirm we can use your ID for the credit check.',
    terms: 'Please accept the terms to place the order.',
  },

  planStep: {
    title: 'Choose a plan',
    description:
      'Pick the plan that fits. You see the price again before you place the order, and nothing is paid on this website.',
    empty: 'No plans are available right now. Please try again later.',
    emptyContact: 'Contact us',
    chooseTitle: 'What are you looking for?',
    seePlans: 'See plans',
    select: 'Select plan',
    allCategories: 'All plan types',
    categoryDescriptions: {
      internet: 'Home internet and TV, with prices and offers for your province.',
      mobile: 'Unlimited talk and text. Bring your own phone and keep your number.',
      sim: 'For people arriving in Canada. Order your eSIM before you land.',
    },
    provincePrompt: 'Internet and TV prices depend on your province.',
    provinceLabel: 'Your province',
    provinceApply: 'Show plans',
    categories: {
      internet: 'Internet and TV',
      mobile: 'Mobile plans, bring your own phone',
      sim: 'Pre-arrival eSIM',
    },
    noInternetInProvince: "We don't sell internet or TV in that province yet.",
    perPeriod: {
      month: '/ month',
      '30_days': '/ 30 days',
      '90_days': '/ 90 days',
    },
  },

  detailsStep: {
    /** A pre-arrival order is a draft the customer can come back to. */
    savedDraft: 'We save your details so you can come back and finish later.',
    /** An internet or mobile order is sent whole when the order is placed. */
    sentOnSubmit: 'Nothing is sent until you place the order on the next step.',
  },

  reviewStep: {
    reassurance:
      'Nothing is paid on this website. An advisor confirms your order with you before anything is activated.',
  },
} as const;

export const orderFlowContent = {
  progressLabel: 'Order progress',
  steps: ['Service', 'Plan', 'Details', 'Review'],
  progress: (current: number, total: number) => `Step ${current} of ${total}`,
  serviceTitle: 'Choose a service',
  serviceDescription:
    'Select what you’d like to order. You can change your choice before sending your request.',
  startingPrice: (price: string, period: string) => `From ${price}${period ? ` ${period}` : ''}`,
  services: {
    sim: {
      title: 'Pre-arrival SIM',
      description: 'Set up a Canadian line before you travel.',
      icon: '/design/final/icon-esim.svg',
    },
    mobile: {
      title: 'Mobile plans',
      description: 'Bring your own phone and choose a Canadian plan.',
      icon: '/design/final/icon-phone.svg',
    },
    internet: {
      title: 'Home internet',
      description: 'Find internet options for your home address.',
      icon: '/design/plan-finder/291-3-imgIconWifi.svg',
    },
  },
  next: 'Continue',
  back: 'Back',
  change: 'Change',
  summary: {
    title: 'Order summary',
    empty: 'No plan selected',
    reassurance: 'No payment today. An advisor confirms your order before activation.',
    help: 'Talk to an advisor',
  },
  choose: {
    title: 'How would you like to find a plan?',
    description: 'Browse available plans or answer a few questions to find a match.',
    browse: 'Browse plans',
    browseDescription: 'Compare prices and features and pick a plan yourself.',
    guide: 'Help me choose',
    guideDescription: 'Answer a few quick questions to find a plan that fits.',
  },
  guide: {
    progress: (current: number, total: number) => `Question ${current} of ${total}`,
    audience: 'How are you coming to Canada?',
    audiences: ['Student', 'Worker', 'Permanent resident', 'Visitor or tourist'],
    duration: 'How long will you be in Canada?',
    durations: [
      'Less than a month',
      '1 to 6 months',
      '6 months or more',
      'I’m moving here for good',
    ],
    province: 'Which province are you in?',
    lines: 'How many lines do you need?',
    priority: 'What matters most to you?',
    priorities: ['Price', 'More data'],
    internetPriority: 'What matters most for your home internet?',
    internetPriorities: ['Price', 'Speed'],
    match: 'Your best match',
    matchDescription:
      'Based on your answers and the plans currently available. An advisor will confirm eligibility.',
    noMatch:
      'We couldn’t match an available plan to your answers. You can browse plans or talk to an advisor.',
  },
  detailsTitle: 'Your details',
  detailGroups: {
    contact: 'Contact information',
    arrival: 'Arrival in Canada',
    address: 'Service address',
    installation: 'Installation preferences',
    mobile: 'Mobile preferences',
    consent: 'Credit-check consent',
  },
  reviewTitle: 'Review and send',
  review: {
    sectionTitle: 'Your order',
    plan: 'Selected plan',
    changePlan: 'Change plan',
    contact: 'Contact information',
    editContact: 'Edit contact information',
    product: { sim: 'Arrival details', mobile: 'Mobile details', internet: 'Installation details' },
    editDetails: 'Edit service details',
    price: 'Price breakdown',
    total: 'Listed plan rate',
    linePricing: 'Your advisor will confirm the price for all requested lines.',
    submit: 'Send order',
    submitting: 'Sending your order…',
    advisorId: 'An advisor will contact you to arrange the identity and credit check.',
    mobileId:
      'After sending your order, you can upload a driver’s licence or provide a SIN for the credit check.',
    documents: 'Document checklist',
    editDocuments: 'Review document checklist',
    documentSummary:
      'You acknowledged the document checklist. An advisor will let you know if they need any additional documents.',
  },
  identity: {
    title: 'Identity and credit check',
    description:
      'Your order has been received. Choose one way to securely provide your ID for the credit check.',
    licence: 'Driver’s licence',
    sin: 'Social Insurance Number (SIN)',
    licenceHint: 'Upload a clear PDF, JPG, PNG or WebP of your driver’s licence. Maximum 4 MB.',
    sinHint:
      'Enter your 9-digit SIN and date of birth. We use them for this credit check and store the SIN encrypted.',
    submit: 'Send ID securely',
    consent:
      'By sending my ID, I agree that it may be used for the identity and credit check on this order.',
    submitting: 'Sending ID…',
    later: 'Finish without sending ID now',
    laterNote: 'An advisor can help you provide your ID later.',
    invalidFile: 'Choose a PDF, JPG, PNG or WebP file up to 4 MB.',
    invalidSin: 'Enter a valid 9-digit SIN.',
    invalid: 'Check your ID details and try again.',
    expired: 'This identity step has expired. Your advisor can help you provide your ID.',
    unavailable: 'We couldn’t save your ID. Try again or finish and speak with an advisor.',
  },
} as const;
