/** Copy for Mahim, the website chat assistant (n8n workflow "Canadian Plans website chat"). */
export const chatCopy = {
  name: 'Mahim',
  role: 'Canadian Plans assistant',
  launcher: 'Chat with Mahim',
  close: 'Close chat',
  subtitle: 'Usually replies in seconds',
  greeting:
    'Hi there! I’m Mahim from Canadian Plans 👋 Ask me about SIM and eSIM plans before you arrive, mobile plans, or home internet.',
  notice:
    'Mahim is a virtual assistant. Messages are processed by an AI service to answer you. Please don’t share passwords, payment details or ID documents.',
  privacy: { label: 'Privacy policy', href: '/privacy' },
  inputLabel: 'Your message',
  tableLabel: 'Plan comparison table',
  placeholder: 'Type your question…',
  send: 'Send',
  typing: 'Mahim is typing',
  thinking: 'Thinking…',
  error:
    'Sorry, I couldn’t reply just now. Please try again in a moment, or email info@canadianplans.com.',
  callback: {
    title: 'Request a callback',
    description: 'Leave your details and an advisor will get back to you by email.',
    open: 'Request a callback',
    name: 'Full name',
    email: 'Email address',
    topic: 'Topic',
    message: 'What do you need help with?',
    submit: 'Send request',
    sending: 'Sending…',
    cancel: 'Not now',
    done: 'Thanks! An advisor will reply by email soon.',
    failed: 'We couldn’t send your request. Try again or email info@canadianplans.com.',
  },
} as const;
