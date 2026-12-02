import { teamAuthor, teamReviewer, type GuideArticle } from './guide-shared';

/**
 * Ten guides added in December 2026 (SEO pass of 2 December 2026): five for international
 * students and five for other newcomers. Each one was researched on its own against the
 * primary sources named in its `sources` line, checked on the date shown there. Plan facts
 * trace to the live Canadian Plans plan pages and docs/LAUNCH_PLANS.md. Rules followed:
 * docs/marketing/seo-guide-rules-2026-12.md.
 */

export const phoneScamsStudentsGuide: GuideArticle = {
  previewOnly: true,
  slug: 'phone-scams-international-students-canada',
  title: 'Phone and text scams aimed at international students',
  breadcrumbTitle: 'Phone scams and international students',
  category: 'Moving to Canada',
  description:
    'Fake IRCC and tax-office calls, phishing texts and “guaranteed” immigration offers: how the scams work, what real agencies never do and how to report one.',
  author: teamAuthor,
  reviewer: teamReviewer,
  updated: '2026-12-02',
  updatedLabel: 'Updated 2 Dec 2026',
  readingLabel: '8 min read · Checked 2 December 2026',
  related: [
    'documents-for-phone-plan-canada',
    'first-week-in-canada-checklist',
    'emergency-numbers-canada-newcomers',
  ],
  imageCaption: 'Student looking at an unknown number calling on their phone',
  quickAnswer:
    'IRCC says it will never ask for payment by phone, threaten to deport you over fees or ask you to pay through gift cards or a personal account. Hang up, and report the call.',
  quickPoints: [
    {
      label: 'Hang up:',
      text: 'do not share your file number, passport or banking details with an unexpected caller. Caller ID can be faked.',
    },
    {
      label: 'Never pay:',
      text: 'gift cards, prepaid cards, money transfers and payments to a personal account are scam signs.',
    },
    {
      label: 'Check:',
      text: 'contact the organization yourself, using a phone number or address from its official canada.ca page.',
    },
    {
      label: 'Report:',
      text: 'to the Canadian Anti-Fraud Centre, and to police if you gave details or paid.',
    },
  ],
  blocks: [
    {
      kind: 'section',
      id: 'why-students',
      title: 'Why scammers pick international students',
      text: 'You are new to the system, you may not know which agency contacts you and how, and a threat about your study permit is frightening. Scammers use all three. They want money or the details that let them take it: your passport, your IRCC file number, your bank login or a code sent to your phone. Knowing what real agencies do and do not do is the best protection, because the scripts change but the rules do not.',
    },
    {
      kind: 'section',
      id: 'what-agencies-never-do',
      title: 'What IRCC says it never does',
      text: 'Immigration, Refugees and Citizenship Canada (IRCC) publishes its own list. Its page on online and telephone scams says it will never ask for any sort of payment by telephone, never send an email asking for your private information, never start a conversation with you on social media, never send visas by email, and never contact you from a free webmail address such as Gmail, Hotmail or Yahoo. Its page for newcomers adds that IRCC will never threaten to deport you over outstanding fees, and never asks for payment by gift card, prepaid card or money transfer service, or to deposit money into a personal account.',
    },
    {
      kind: 'table',
      id: 'scripts',
      title: 'Common scam scripts and what to do',
      caption: 'Scam scripts aimed at newcomers and what each one gets wrong',
      columns: ['What you hear or read', 'Why it is a scam', 'What to do'],
      rows: [
        {
          label:
            '“Immigration officer” says there is a warrant or you will be deported unless you pay',
          values: [
            'IRCC will not threaten deportation over fees and does not take payment by phone.',
            'Hang up. Do not call back the number that called you.',
          ],
        },
        {
          label: 'Caller says you owe tax or a fine',
          values: [
            'Pressure to pay at once, by gift card or transfer, is the scam. Real agencies do not demand this by phone.',
            'Hang up. Look up the agency’s own number on its canada.ca page if you want to check.',
          ],
        },
        {
          label: 'Text or email with a link about your permit, a parcel, a prize or your bank',
          values: [
            'The link leads to a fake page that collects passwords or card details.',
            'Do not click or reply. Forward spam texts to 7726, as IRCC advises.',
          ],
        },
        {
          label: 'Caller says your computer has a virus and asks for remote access',
          values: [
            'Giving remote access lets them see your banking and accounts.',
            'Hang up. Only give access to a company you contacted yourself.',
          ],
        },
        {
          label:
            'Someone “guarantees” a permit, a job or a faster biometrics appointment for a fee',
          values: [
            'IRCC warns that nobody can guarantee approval, a job or a visa, and that offers to expedite for a fee are false.',
            'Use only a licensed representative. IRCC has a tool to check one.',
          ],
        },
      ],
      note: 'Based on IRCC’s pages on online and telephone immigration scams (page date 1 September 2026) and fraud targeting newcomers (14 January 2025), read on 2 December 2026.',
    },
    {
      kind: 'section',
      id: 'red-flags',
      title: 'Seven red flags in any call, text or email',
      text: 'Treat the message as suspect if any of these is true. One is enough to stop and check.',
    },
    {
      kind: 'checklist',
      items: [
        'You did not expect it, and it makes you feel you must act in the next hour.',
        'It asks for a payment by phone, gift card, prepaid card, cryptocurrency or transfer to a personal account.',
        'It threatens arrest, deportation or cancelling your permit.',
        'It asks for your passport number, IRCC file number or UCI, bank login or the code just texted to you.',
        'The email comes from a free webmail address, not a gc.ca or canada.ca address, or opens with “Dear customer”.',
        'The message is a picture instead of text, or has an odd link.',
        'Someone tells you to keep it secret or not to talk to your school or your family.',
      ],
    },
    {
      kind: 'steps',
      id: 'during-call',
      title: 'What to do during and after a suspicious call',
      items: [
        'Stay calm and say nothing about your file, passport or bank. Hang up. You do not owe the caller politeness.',
        'Do not call back the number that called you. Caller ID can be faked, so a number that looks official proves nothing.',
        'If you want to check, find the organization’s own contact details on its canada.ca page, or call your school’s international student office. They hear about these scams often.',
        'Report it to the Canadian Anti-Fraud Centre online at antifraudcentre-centreantifraude.ca, or by phone on 1-888-495-8501 (confirm the number on the site). IRCC’s page also lists the police, the RCMP and, for status scams, its Client Support Centre.',
        'If you gave personal or financial information, or paid, contact your bank at once and then your local police. Tell your school’s international office as well.',
      ],
    },
    {
      kind: 'section',
      id: 'phone-settings',
      title: 'Set your phone up to filter calls',
      text: 'A few settings take the pressure off. On an iPhone, turn on Settings › Phone › Silence Unknown Callers, which sends numbers not in your contacts to voicemail. On Android, open the Phone app, then Settings › Caller ID & spam, and switch on spam filtering. Block numbers after they call. For texts, do not reply even with “STOP”, because replying tells the sender your number is live. IRCC’s advice is to forward spam texts to 7726 so your carrier can act on them.',
    },
    {
      kind: 'tip',
      label: 'Licensed help only',
      text: 'IRCC says anyone who represents you or gives immigration advice for pay must be licensed. If an agent or “consultant” contacted you first, promised a result or asked for cash, stop and check them on IRCC’s tool for authorized representatives before you pay or send a document.',
    },
    {
      kind: 'faq',
      id: 'guide-faq',
      title: 'Frequently asked questions',
      items: [
        {
          id: 'real-call',
          question: 'Can IRCC really call or email me?',
          answer:
            'IRCC can contact you about your application, and its agents identify themselves. What it will not do is ask for payment by phone, ask for private information by email or use a free webmail address. If you are not sure, end the call and contact IRCC through its official page.',
        },
        {
          id: 'paid',
          question: 'I already paid or gave my details. What now?',
          answer:
            'Contact your bank or card company straight away, change any password you shared, then report to your local police and to the Canadian Anti-Fraud Centre. Tell your school’s international student office. Report quickly; the sooner you act, the more options you have.',
        },
        {
          id: 'status-risk',
          question: 'Could reporting a scam affect my study permit?',
          answer:
            'Reporting a scam is the step IRCC and the Anti-Fraud Centre ask you to take. For a question about your own status, speak to your school’s international student office or use IRCC’s official contact page.',
        },
        {
          id: 'spoofing',
          question: 'The number on my screen looks like a government number. Is it real?',
          answer:
            'Not necessarily. IRCC warns that caller ID can be faked. Judge the call by what it asks for, not by the number shown.',
        },
        {
          id: 'job-rent',
          question: 'What about fake job offers and rental scams?',
          answer:
            'IRCC says no one can guarantee you a job or a visa. The same logic applies to housing: do not pay a deposit for a place you have not seen or through a payment method you cannot trace, and ask your school’s housing office to check a listing.',
        },
      ],
    },
  ],
  sources:
    'Sources: IRCC, Online and telephone immigration scams (page date 1 September 2026); IRCC, Fraud targeting newcomers (14 January 2025); IRCC, How to report scams, fraud or abuse (11 May 2026); IRCC, Protect yourself from fraud (23 February 2026); Canadian Anti-Fraud Centre. All read on 2 December 2026. The guidance applies to calls and messages of any kind, including those claiming to be from other agencies.',
};

export const emergencyNumbersGuide: GuideArticle = {
  previewOnly: true,
  slug: 'emergency-numbers-canada-newcomers',
  title: '911, 811, 211 and 988: help numbers every newcomer needs',
  breadcrumbTitle: 'Emergency and help numbers in Canada',
  category: 'Moving to Canada',
  description:
    'What 911, 811, 211 and 988 are for, when to call each, what happens if you do not speak English, and how to set up your phone before you need it.',
  author: teamAuthor,
  reviewer: teamReviewer,
  updated: '2026-12-02',
  updatedLabel: 'Updated 2 Dec 2026',
  readingLabel: '7 min read · Checked 2 December 2026',
  related: [
    'first-week-in-canada-checklist',
    'phone-scams-international-students-canada',
    'how-to-get-canadian-phone-number-before-arriving',
  ],
  imageCaption: 'Phone showing a list of saved help numbers',
  quickAnswer:
    'Call 911 for police, fire or an ambulance anywhere in Canada. Use 811 for nurse advice in most provinces, 211 for community and settlement help and 988 for a suicide crisis.',
  quickPoints: [
    { label: '911:', text: 'emergencies only. Stay on the line, even if your English is limited.' },
    {
      label: '811:',
      text: 'free nurse health advice in most provinces. Manitoba uses its own Health Links number.',
    },
    { label: '211:', text: 'free help finding community services, including settlement agencies.' },
    {
      label: '988:',
      text: 'call or text, any time, free, if you or someone you know is in crisis.',
    },
  ],
  blocks: [
    {
      kind: 'section',
      id: 'overview',
      title: 'Four numbers worth saving before you need them',
      text: 'Most newcomers learn these numbers in a crisis. Learn them now, tell your family, and keep the list on your phone. All four work from a mobile phone with service in Canada, and none costs you anything to call.',
    },
    {
      kind: 'table',
      id: 'numbers',
      title: 'Which number for which problem',
      caption: 'Canadian help numbers and what each is for',
      columns: ['Number', 'Use it for', 'Good to know'],
      rows: [
        {
          label: '911',
          values: [
            'Police, fire and ambulance, when there is danger to life, a crime in progress or a serious injury.',
            'Free. Call, do not text, unless you have registered for Text with 911 (see below).',
          ],
        },
        {
          label: '811',
          values: [
            'Health advice from a nurse when you are not sure whether you need a doctor, urgent care or the emergency department.',
            'BC, Alberta, Saskatchewan and Ontario all use 811. Manitoba does not: see the table below.',
          ],
        },
        {
          label: '211',
          values: [
            'Finding community services: food, housing, mental health, legal help and settlement agencies near you.',
            'A free, confidential, 24-hour helpline and online directory in most of Canada. Languages vary by province.',
          ],
        },
        {
          label: '988',
          values: [
            'If you are thinking about suicide, or worried about someone else.',
            'Call or text 24 hours a day, free. The service is in English and French and tries to arrange other languages.',
          ],
        },
      ],
      note: 'Sources: provincial health pages, 211 and 988 pages, read on 2 December 2026. Always call 911 first in an emergency.',
    },
    {
      kind: 'table',
      id: 'health-lines',
      title: 'The health advice line in the provinces Canadian Plans serves',
      caption: 'Nurse advice lines by province',
      columns: ['Province', 'Line', 'Number'],
      rows: [
        { label: 'British Columbia', values: ['HealthLink BC', '811'] },
        { label: 'Alberta', values: ['Health Link', '811'] },
        { label: 'Saskatchewan', values: ['HealthLine', '811'] },
        {
          label: 'Manitoba',
          values: [
            'Health Links – Info Santé',
            '204-788-8200 in Winnipeg or 1-888-315-9257 toll-free',
          ],
        },
      ],
      note: 'Ontario’s Health811 and Quebec’s Info-Santé also use 811. These lines give advice; they do not replace 911. Manitoba numbers as listed by the Manitoba government and its health authorities.',
    },
    {
      kind: 'section',
      id: 'when-911',
      title: 'When to call 911, and what to say',
      text: 'Call 911 if someone is in danger, a crime is happening, there is a fire, or a person is badly hurt or very sick. Say which service you need, and give the address or the nearest intersection first, because that gets help moving. Answer the call-taker’s questions and stay on the line until they say you can hang up. If you call by mistake, do not hang up: tell the call-taker it was an accident so they do not send help.',
    },
    {
      kind: 'section',
      id: 'language',
      title: 'If you do not speak English or French well',
      text: 'Say the name of your language, in English, as soon as the call-taker answers (for example “Punjabi” or “Tagalog”). Call centres in Canada can bring an interpreter onto the call: E-Comm, which answers 911 in much of British Columbia, says its interpretation is available around the clock in more than 200 languages, and Nova Scotia reports more than 170. Even a few words in English help while the interpreter is connected. Tell your friends and family the same.',
    },
    {
      kind: 'section',
      id: 'text-911',
      title: 'Can you text 911?',
      text: 'Not in the usual way. Text with 911 is for people who are Deaf, hard of hearing or speech impaired and who registered with their wireless provider first, and the registered person still starts with a voice call to 911. Texts sent straight to 911 by anyone else do not reach emergency services, so call. If you need the service, ask your carrier how to register.',
    },
    {
      kind: 'steps',
      id: 'phone-setup',
      title: 'Set up your phone in ten minutes',
      items: [
        'Save 811 (or the Manitoba number), 211 and 988 in your contacts with clear names, such as “Nurse advice 811”.',
        'Fill in your emergency contact and medical details. On an iPhone, open Health and set up Medical ID. On Android, open Settings and add Emergency information and contacts.',
        'Know your own address in English, and your postal code. In an emergency you may be too stressed to remember.',
        'If you use WiFi calling, keep your emergency address up to date in the phone settings, so the call-taker can find you.',
        'Keep emergency alerts switched on. Canada’s Alert Ready system sends alerts to compatible phones on LTE or 5G networks, and you cannot opt out of the most serious ones. A phone bought abroad may not receive them.',
      ],
    },
    {
      kind: 'tip',
      label: 'Your Canadian number',
      text: 'Give your Canadian number to your emergency contact, your school or employer and your landlord in week one. They need a number that works in Canada if they have to reach you.',
    },
    {
      kind: 'faq',
      id: 'guide-faq',
      title: 'Frequently asked questions',
      items: [
        {
          id: 'cost',
          question: 'Does calling 911 cost anything?',
          answer:
            'No. Calling 911 is free. Calling 811, 211 or 988 is free too, although your carrier may charge for data if you use an app or chat.',
        },
        {
          id: 'police',
          question: 'What number do I call for something that is not an emergency?',
          answer:
            'Use the local police non-emergency number, which you can find on your city or police service website. Many cities also run a 311 line for city services; check whether yours does. If you are unsure whether it is an emergency, call 911 and let the call-taker decide.',
        },
        {
          id: 'sick',
          question: 'I am sick and do not have a doctor yet. Where do I start?',
          answer:
            'Call your province’s nurse advice line (811, or the Manitoba line) and describe your symptoms. The nurse tells you whether to stay home, visit a walk-in or urgent care clinic, or go to the emergency department. Apply for your provincial health card in your first week.',
        },
        {
          id: 'crisis',
          question: 'What happens when I call or text 988?',
          answer:
            'A trained responder answers, free and confidential, at any hour. The service runs in English and French and says it will take reasonable steps to provide other languages, but it cannot guarantee one. If you are in immediate danger, call 911.',
        },
        {
          id: 'abroad-phone',
          question: 'Will these numbers work on a phone from home?',
          answer:
            'Calls to 911 and the other short numbers work from any phone that connects to a Canadian network. An unlocked phone with a Canadian number is best. A phone without a Canadian plan may not be able to call or be called back, so get your Canadian number set up early.',
        },
      ],
    },
  ],
  sources:
    'Sources: CRTC on Text with 9-1-1 (registration for Deaf, hard of hearing and speech-impaired users); E-Comm 9-1-1 interpretation services and Nova Scotia 9-1-1 guidance; Alberta Health Services (Health Link 811), HealthLink BC, Government of Saskatchewan HealthLine, Manitoba government and Winnipeg Regional Health Authority (Health Links – Info Santé); 211 Canada provincial sites; 988.ca and CRTC page on 9-8-8; Alert Ready and the CRTC on wireless public alerts. Read 2 December 2026. In an emergency, call 911.',
};

export const decemberGuides: readonly GuideArticle[] = [
  phoneScamsStudentsGuide,
  emergencyNumbersGuide,
];
