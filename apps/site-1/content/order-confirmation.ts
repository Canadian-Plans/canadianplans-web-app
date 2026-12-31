export const orderConfirmationCopy = {
  saved: {
    heading: 'Order received',
    description: 'Your request is in. An advisor will confirm your order details and next steps.',
    referenceLabel: 'Order number',
    email: (email: string) => `We’ll use ${email} to contact you about your order.`,
    identityReceived: 'Your identity information was received for the credit check.',
    nextTitle: 'What happens next',
    nextSteps: [
      ['An advisor confirms', 'We’ll get in touch to confirm your details, eligibility and price.'],
      ['Your service is activated', 'Your advisor will help arrange activation.'],
      ['You’re connected', 'Follow the setup instructions your advisor shares with you.'],
    ],
    help: { label: 'Talk to an advisor', href: '/contact' },
    track: { label: 'Track this order', href: '/track' },
    home: { label: 'Back to home', href: '/' },
  },
  missing: {
    heading: 'Not saved',
    description: 'Your order was not saved. Please try again — no order exists yet.',
  },
  preview: {
    heading: 'Preview completed',
    description:
      'The form passed validation. No order was created, no installation was booked, and no confirmation email or message was sent.',
    back: 'Back to form',
  },
} as const;
