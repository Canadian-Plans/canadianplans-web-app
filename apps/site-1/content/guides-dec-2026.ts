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

export const keepNumberSwitchingGuide: GuideArticle = {
  previewOnly: true,
  slug: 'keep-your-number-switching-carriers-canada',
  title: 'Keep your number when you switch phone carriers in Canada',
  breadcrumbTitle: 'Keep your number when switching carriers',
  category: 'Phones & SIMs',
  description:
    'How number porting works in Canada: what to do before you switch, why you must not cancel first, and what you can and cannot move, including numbers from abroad.',
  author: teamAuthor,
  reviewer: teamReviewer,
  updated: '2026-12-02',
  updatedLabel: 'Updated 2 Dec 2026',
  readingLabel: '7 min read · Checked 2 December 2026',
  related: [
    'prepaid-vs-postpaid-plans-canada',
    'credit-check-phone-plan-canada',
    'keep-your-home-number-in-canada',
  ],
  imageCaption: 'Phone showing a number transfer in progress next to a new SIM card',
  quickAnswer:
    'In Canada you can keep your mobile number when you change provider. Ask the new provider to move it, and keep your old service active until the move is finished. Do not cancel first.',
  quickPoints: [
    {
      label: 'Who starts it:',
      text: 'the new provider, not the old one. The CRTC says to ask the new provider for a service transfer.',
    },
    {
      label: 'Do not cancel first:',
      text: 'once the old service is cancelled, the number can no longer be moved.',
    },
    {
      label: 'You will need:',
      text: 'your name and account number, plus what the old carrier uses to check it is you.',
    },
    {
      label: 'What cannot move:',
      text: 'a number from another country, such as an Indian or Philippine mobile number.',
    },
  ],
  blocks: [
    {
      kind: 'section',
      id: 'when',
      title: 'When a newcomer needs to move a number',
      text: 'Most newcomers start on one plan and later want another. A visitor on a prepaid plan becomes a student. A new worker who started on a pre-arrival plan wants more data once they have a Canadian ID. Someone finds a better price after a few months. In each case the question is the same: can the Canadian number you have already given to your bank, school, employer and landlord come with you? In Canada the answer is yes, if you follow the order below.',
    },
    {
      kind: 'steps',
      id: 'steps',
      title: 'How to move your number, step by step',
      items: [
        'Choose the new plan first. Find out what it needs from you, including any identity or credit check, before you touch the old one.',
        'Keep your current service active and paid. Do not cancel it, do not let it lapse and do not swap the SIM or delete the eSIM yet.',
        'Ask the new provider to transfer your number. You can do it by phone, email or online. If you use an advisor, tell them it is a transfer, not a new number, at the start.',
        'Give your account details: your name as it appears on the old account, the account number, and the verification the old carrier uses. Some carriers text a code to the old SIM, so keep it switched on and in coverage.',
        'Wait for the transfer to finish. On a mobile number it is often completed the same day. The new provider then ends the old service, and you do not have to.',
        'Check the new line works for calls and texts. Nothing else needs updating: the number is the same, so your bank, school and employer can still reach you.',
      ],
    },
    {
      kind: 'table',
      id: 'cases',
      title: 'Common situations and what to do',
      caption: 'Number porting for common newcomer situations',
      columns: ['Your situation', 'Can the number move?', 'What to do'],
      rows: [
        {
          label: 'Prepaid visitor plan to a monthly plan',
          values: [
            'Yes, within Canada.',
            'Ask the new carrier to transfer it before the prepaid plan expires. A monthly plan may need an identity and credit check.',
          ],
        },
        {
          label: 'Pre-arrival monthly plan to another Canadian provider',
          values: [
            'Yes, once the line is active.',
            'Ask the new provider to transfer it. Keep the old plan running until it is done, then check the final bill.',
          ],
        },
        {
          label: 'Moving province',
          values: [
            'You do not need to move it.',
            'Canadian mobile numbers keep working in every province. Keep the number and the plan.',
          ],
        },
        {
          label: 'Mobile number from your home country',
          values: [
            'No, not to a Canadian mobile plan.',
            'Keep your home SIM active in a dual-SIM phone and use a Canadian number as your main line.',
          ],
        },
        {
          label: 'Number that is already cancelled',
          values: [
            'Usually not.',
            'Ask the carrier straight away whether it can still be recovered; some numbers are held for a short time, but do not count on it.',
          ],
        },
      ],
      note: 'Based on the CRTC’s guidance to keep service active until the switch is done and to ask the new provider for the transfer, as read on 2 December 2026. Carrier details differ, so confirm yours.',
    },
    {
      kind: 'section',
      id: 'foreign',
      title: 'Why a number from home cannot come with you',
      text: 'Canadian and United States numbers share one numbering system, the North American plan, whose country code is +1. Mobile numbers from India (+91), the Philippines (+63), Nigeria (+234), China (+86) or Bangladesh (+880) belong to other systems, so a Canadian carrier cannot take them over. What you can do is keep the home SIM for one-time codes and use a Canadian number for daily life. Our guide to keeping your home number explains the dual-SIM setup.',
    },
    {
      kind: 'section',
      id: 'mistakes',
      title: 'Four mistakes that lose or delay a number',
      text: 'Cancelling the old plan before the transfer finishes is the big one. The others are smaller. Giving a name that does not match the account, because the old account is in a roommate’s or an employer’s name. Letting the old SIM run out of coverage when the carrier needs a text verification. And taking out a new plan with a new number “just for now”, which means you must change the number on every account later.',
    },
    {
      kind: 'plan-cta',
      eyebrow: 'Already in Canada with ID',
      text: 'Bring-your-own-phone plans from $55/mo + tax',
      mobileLines: ['Bring-your-own-phone plans', 'from $55/mo + tax'],
      label: 'See mobile plans →',
      href: '/mobile-plans',
    },
    {
      kind: 'tip',
      label: 'How we handle it',
      text: 'On Canadian Plans’ bring-your-own-phone mobile plans, you tell us your account number and PIN, we move the number, usually the same day, and your old plan ends when the transfer completes. These plans include an identity and credit check by the provider, so they suit people who already have Canadian ID.',
    },
    {
      kind: 'faq',
      id: 'guide-faq',
      title: 'Frequently asked questions',
      items: [
        {
          id: 'cost',
          question: 'Does moving a number cost anything?',
          answer:
            'Canadian Plans charges nothing for a transfer. Since 12 June 2026 the CRTC has also barred most fees to activate or change a plan. Ask both providers whether any final-bill charge applies, and check your first bill.',
        },
        {
          id: 'time',
          question: 'How long does it take?',
          answer:
            'A mobile transfer is often completed within the same day once the new provider has what it needs, but it can take longer if details do not match. Plan for a day or two and do not cancel anything while you wait.',
        },
        {
          id: 'esim',
          question: 'What happens to my eSIM?',
          answer:
            'The new provider sends a new eSIM or SIM. When the transfer completes, the old profile stops working. Do not delete it until the new line works, in case the transfer needs the old one for verification.',
        },
        {
          id: 'balance',
          question: 'What if I still owe money on the old account?',
          answer:
            'Pay or settle it first. An unpaid balance can delay or block the transfer, and the old provider can still bill you after you leave.',
        },
        {
          id: 'prepaid-credit',
          question: 'Do I need a credit check to move a prepaid number to a monthly plan?',
          answer:
            'Often yes, because a monthly plan is billed after use. The pre-arrival monthly plans sold by Canadian Plans do not need one, but bring-your-own-phone plans for people already in Canada do.',
        },
      ],
    },
  ],
  sources:
    'Sources: CRTC, Switch providers and keep your number (keep service active; ask the new provider; read 2 December 2026); People’s Law School, switching phone providers; Canadian Plans mobile plans page (transfer process, checked 2 December 2026); Telecom Regulatory Policy CRTC 2026-43 on fees; CNA (North American Numbering Plan). Carrier procedures differ; confirm yours.',
};

export const wirelessCodeGuide: GuideArticle = {
  previewOnly: true,
  slug: 'wireless-code-rights-phone-customer-canada',
  title: 'Wireless Code explained: your rights as a phone customer',
  breadcrumbTitle: 'Wireless Code and your rights',
  category: 'Money & credit',
  description:
    'What the CRTC’s Wireless Code guarantees: the 15-day trial, caps on overage and roaming, free unlocking, contract limits, the 2026 fee rules and how to complain.',
  author: teamAuthor,
  reviewer: teamReviewer,
  updated: '2026-12-02',
  updatedLabel: 'Updated 2 Dec 2026',
  readingLabel: '8 min read · Checked 2 December 2026',
  related: [
    'first-canadian-phone-bill-explained',
    'prepaid-vs-postpaid-plans-canada',
    'credit-check-phone-plan-canada',
  ],
  imageCaption: 'Phone bill and a notepad listing questions for the carrier',
  quickAnswer:
    'The Wireless Code is the CRTC’s rulebook for mobile providers. It sets a 15-day trial, caps on data overage and roaming bills, free unlocking and a two-year limit on contracts.',
  quickPoints: [
    {
      label: 'Trial:',
      text: '15 days to cancel and return a device in near-new condition, if you used no more than half your allowance.',
    },
    {
      label: 'Caps:',
      text: '$50 a month on data overage and $100 a month on data roaming, unless you agree to more.',
    },
    {
      label: 'Unlocking:',
      text: 'phones sold since 1 December 2017 come unlocked; older ones are unlocked free.',
    },
    { label: 'Complaints:', text: 'try the provider first, then the CCTS, which is free.' },
  ],
  blocks: [
    {
      kind: 'section',
      id: 'what',
      title: 'What the Wireless Code is, and who it protects',
      text: 'The Wireless Code is a set of rules from the CRTC, Canada’s telecom regulator. Every provider of mobile phone service in Canada has to follow it, including the discount brands. It is written for individual customers of mobile service, whether you pay monthly after use, prepay or finance a phone. You do not have to sign or claim anything to get its protection. Knowing it exists is useful for a newcomer, because the plans, terms and bills are unfamiliar.',
    },
    {
      kind: 'table',
      id: 'rights',
      title: 'Your main rights at a glance',
      caption: 'What the CRTC’s Wireless Code gives you',
      columns: ['Right', 'What it means', 'Watch for'],
      rows: [
        {
          label: '15-day trial period',
          values: [
            'You can cancel within 15 days without penalty if you are unhappy, as long as you used no more than half of your monthly usage and return the device in near-new condition. Customers with disabilities get 30 days and up to all of their usage.',
            'It is about your service and device. Ask the provider how it applies to a plan on your own phone.',
          ],
        },
        {
          label: 'Cap on data overage',
          values: [
            '$50 a month on charges for going over your data allowance, unless you agree to more.',
            'The cap is per account, not per phone.',
          ],
        },
        {
          label: 'Cap on data roaming',
          values: [
            '$100 a month on data roaming charges, unless you agree to more.',
            'The $100 cap is for data roaming only, not every roaming charge such as calls.',
          ],
        },
        {
          label: 'Two-year contract limit',
          values: [
            'You can cancel a contract after two years without cancellation fees, even if you agreed to a longer term.',
            'A plan on your own phone, billed month to month, has no contract to run.',
          ],
        },
        {
          label: 'Unlocked phones',
          values: [
            'Phones sold by Canadian carriers since 1 December 2017 come unlocked. Older phones can be unlocked free.',
            'It does not cover a phone sold abroad; that carrier must unlock it.',
          ],
        },
        {
          label: 'Fees to activate or change a plan',
          values: [
            'Since 12 June 2026 most providers cannot charge you to activate or change a plan.',
            'Exceptions: a technician’s physical installation, and optional items you agree to buy.',
          ],
        },
      ],
      note: 'Figures as published by the CRTC for the Wireless Code and in Telecom Regulatory Policy CRTC 2026-43. Rules can change; confirm the current wording on the CRTC site before you rely on a deadline.',
    },
    {
      kind: 'section',
      id: 'still-charge',
      title: 'Charges that can still appear',
      text: 'The ban on activation and change fees does not remove every charge. The CCTS lists fees providers can still charge if your contract includes them: unpaid phone-financing balances, equipment that was not returned and early cancellation fees on fixed-term internet contracts. Fees unrelated to activating or changing a plan, such as a reconnection fee after a disconnection for non-payment, can still apply. The CRTC had not decided on 2 September 2026 whether new device set-up, online shipping and SIM fees at some carriers are allowed. If you see one, ask the carrier to explain it.',
    },
    {
      kind: 'steps',
      id: 'complain',
      title: 'How to make a complaint',
      items: [
        'Keep records: dates, names, bill copies and screenshots. A short timeline on your phone makes everything easier.',
        'Contact the provider and give it a reasonable chance to fix the problem. Ask for the issue to be escalated if the first agent cannot help.',
        'If it is still not settled, file a free complaint with the Commission for Complaints for Telecom-television Services (CCTS) at ccts-cprst.ca. The online form is the easiest way.',
        'The CCTS checks whether the complaint is within its mandate, sends it to the provider and gives the provider time to work with you. If the two sides still disagree, it can make a written recommendation.',
        'For a problem with a sale made by a reseller or sales agent, tell the reseller as well. A reseller can pass on the problem and help you with the carrier.',
      ],
    },
    {
      kind: 'tip',
      label: 'Before you sign anything',
      text: 'Ask four questions and keep the answers in writing: the total monthly price with tax, whether there is a term or a financed device, what happens if you leave Canada, and what it costs to cancel. If a term is mentioned, ask for the cancellation conditions in plain English first.',
    },
    {
      kind: 'faq',
      id: 'guide-faq',
      title: 'Frequently asked questions',
      items: [
        {
          id: 'apply',
          question: 'Does the Wireless Code protect me if I am on a student or work permit?',
          answer:
            'Yes. It protects customers of mobile providers in Canada, not only citizens. Your immigration status does not affect your rights as a customer.',
        },
        {
          id: 'trial-newcomer',
          question: 'Can I use the 15-day trial on a plan I ordered before I arrived?',
          answer:
            'The trial rules depend on your provider’s contract and what you used. Ask the provider before you rely on it. With Canadian Plans, an order can be cancelled at no cost before activation; after activation you cancel with the provider under its terms.',
        },
        {
          id: 'roaming',
          question: 'I travelled to the US and got a high bill. Is it capped?',
          answer:
            'Data roaming is capped at $100 a month unless you agreed to more, and overage at $50. Other charges, such as calls, are not covered by the $100 cap. Check what roaming your plan includes before you cross the border.',
        },
        {
          id: 'credit',
          question: 'Can a provider ask for a deposit?',
          answer:
            'Providers can run a credit check on postpaid plans and some ask for a deposit when you have no Canadian credit history. Ask for the terms in writing, including when it is returned.',
        },
        {
          id: 'who',
          question: 'Where do I report a business that misled me?',
          answer:
            'Start with the provider, then the CCTS for service complaints. The Competition Bureau accepts complaints about misleading advertising.',
        },
      ],
    },
  ],
  sources:
    'Sources: CRTC, The Wireless Code and Mobile service trial period (trial, caps, contract limit, unlocking; as published by the CRTC and read through summaries on 2 December 2026); Telecom Regulatory Policy CRTC 2026-43; CCTS, which fees providers can charge (posted 2 September 2026) and its complaint process; Competition Bureau of Canada. Rules change, so check the CRTC pages for current wording.',
};

export const areaCodesGuide: GuideArticle = {
  previewOnly: true,
  slug: 'canada-area-codes-explained-newcomers',
  title: 'Canadian area codes explained for newcomers',
  breadcrumbTitle: 'Canadian area codes explained',
  category: 'Moving to Canada',
  description:
    'What an area code tells people, the codes for BC, Alberta, Manitoba and Saskatchewan and big cities, why you dial 10 digits and why caller ID can lie.',
  author: teamAuthor,
  reviewer: teamReviewer,
  updated: '2026-12-02',
  updatedLabel: 'Updated 2 Dec 2026',
  readingLabel: '6 min read · Checked 2 December 2026',
  related: [
    'how-to-get-canadian-phone-number-before-arriving',
    'phone-scams-international-students-canada',
    'keep-your-number-switching-carriers-canada',
  ],
  imageCaption: 'Phone keypad showing a +1 Canadian number with an area code highlighted',
  quickAnswer:
    'An area code is the three digits after +1. It shows the region a number was first issued for, but on a Canada-wide plan it does not change your price or your coverage.',
  quickPoints: [
    {
      label: 'Format:',
      text: '+1, then a three-digit area code, then seven digits. Dial all ten for local calls.',
    },
    {
      label: 'Not a price:',
      text: 'a Canada-wide calling plan costs the same to call any Canadian area code.',
    },
    {
      label: 'Watch out:',
      text: 'US numbers also start with +1, so a plan that covers only Canada may not cover them.',
    },
    {
      label: 'Not proof:',
      text: 'scammers fake local area codes, so caller ID alone proves nothing.',
    },
  ],
  blocks: [
    {
      kind: 'section',
      id: 'how',
      title: 'How a Canadian number is built',
      text: 'Canada, the United States and several Caribbean countries share one numbering system, the North American Numbering Plan, with the country code +1. A number looks like +1 604 555 0123: the 604 is the area code, 555 is the exchange and 0123 is the line. Area codes began as a map of regions. Today many regions have more than one, because new “overlay” codes were added on top of old ones so that nobody had to change their number.',
    },
    {
      kind: 'table',
      id: 'codes',
      title: 'Area codes in the provinces Canadian Plans serves, and some big cities',
      caption: 'Canadian area codes by province',
      columns: ['Province or city', 'Area codes', 'Notes'],
      rows: [
        {
          label: 'British Columbia',
          values: [
            '236, 250, 257, 604, 672, 778',
            'Vancouver and the Lower Mainland use 604, 778, 236 and 672; the rest of the province (Vancouver Island, the Interior, the North) uses 250 and 257.',
          ],
        },
        {
          label: 'Alberta',
          values: [
            '368, 403, 587, 780, 825',
            '403 covers Calgary and the south, 780 Edmonton and the north. The others are overlays.',
          ],
        },
        { label: 'Saskatchewan', values: ['306, 474, 639', 'All three cover the whole province.'] },
        { label: 'Manitoba', values: ['204, 431, 584', 'Winnipeg and the whole province.'] },
        {
          label: 'Toronto',
          values: [
            '416, 437, 647',
            'Ontario: 905, 289 and 365 surround Toronto; Ottawa uses 613 and 343.',
          ],
        },
        { label: 'Montréal', values: ['438, 514', 'Quebec has many more regional codes.'] },
      ],
      note: 'Area codes from the Canadian Numbering Administrator and CRTC area code pages, read on 2 December 2026. New overlays can be added; check cnac.ca for the current list.',
    },
    {
      kind: 'section',
      id: 'matters',
      title: 'Does your area code matter?',
      text: 'Almost never. Banks, schools, employers, landlords and delivery apps accept any Canadian mobile number, and a plan that includes unlimited Canada-wide calling charges the same for every Canadian area code, so a Vancouver number calls Winnipeg as cheaply as it calls Vancouver. Moving provinces does not change your number; keep it, and the people you have already given it to will still reach you. Some people like a local-looking code for a business or a rental ad, but it is a preference, not a rule.',
    },
    {
      kind: 'section',
      id: 'choose',
      title: 'Can you choose your area code?',
      text: 'It depends on the provider and on which numbers it has free. Mobile numbers are normally assigned from the provider’s stock for a region, and a number you get before you arrive may come from any region. If a particular area code matters to you, say so when you order and ask your advisor what is possible, but do not assume you can pick one. If you already have a Canadian number, keeping it when you switch is easier than choosing a new one.',
    },
    {
      kind: 'section',
      id: 'dialling',
      title: 'Ten-digit dialling, and the US look-alike',
      text: 'Where an area has overlay codes, you must dial all ten digits even for a local call, because the same seven digits can exist in two area codes. Most of Canada already works this way, so a good habit is to save every number with the area code. The look-alike problem runs the other way: a number with area code 206 (Seattle) or 212 (New York) also starts with +1 but is in the United States. A plan with “Canada-wide” calling does not automatically include calls to the US, so check the plan page for the exact wording. Of the plans Canadian Plans sells before arrival, the Rogers 120 GB plan lists USA and Canada calling; the Fido 75 GB and Rogers 100 GB plans list Canada-wide calling.',
    },
    {
      kind: 'tip',
      label: 'Caller ID can be faked',
      text: 'Scammers copy local area codes so that a call looks like it comes from your city or a government office. IRCC warns that caller ID can be faked. Judge a call by what it asks for, not by the number. Our scams guide for international students has the red flags.',
    },
    {
      kind: 'faq',
      id: 'guide-faq',
      title: 'Frequently asked questions',
      items: [
        {
          id: 'meaning',
          question: 'What does +1 mean?',
          answer:
            '+1 is the country code for the North American Numbering Plan, which covers Canada, the United States and a number of Caribbean countries. It is not specific to Canada.',
        },
        {
          id: 'long-distance',
          question: 'Is calling another province “long distance”?',
          answer:
            'On a plan with unlimited Canada-wide calling, no. You pay the same whichever Canadian area code you call. Always check what your plan says about calls to the US and abroad.',
        },
        {
          id: 'move',
          question: 'Do I have to change my number if I move to another province?',
          answer:
            'No. Mobile numbers keep working in every province. You can keep the number and the plan.',
        },
        {
          id: 'abroad',
          question: 'How do I call my family at home from a Canadian number?',
          answer:
            'Dial + and then the country code and number, for example +91 for India or +63 for the Philippines, or use WhatsApp over Wi-Fi. Some Canadian Plans monthly plans include 1,000 minutes a month to India, China, Bangladesh, Mexico and the UK.',
        },
        {
          id: 'new-codes',
          question: 'Why are there new area codes?',
          answer:
            'When numbers in a region run low, the CRTC approves a new overlay code. Existing customers keep their numbers, and everyone dials ten digits.',
        },
      ],
    },
  ],
  sources:
    'Sources: Canadian Numbering Administrator (cnac.ca) area code lists and dialling plan; CRTC, How new area codes are created and decisions on overlay codes and 10-digit dialling; IRCC, Fraud targeting newcomers (caller ID can be faked, 14 January 2025); Canadian Plans pre-arrival plan page (calling inclusions, checked 2 December 2026). Read 2 December 2026.',
};

export const decemberGuides: readonly GuideArticle[] = [
  phoneScamsStudentsGuide,
  emergencyNumbersGuide,
  keepNumberSwitchingGuide,
  wirelessCodeGuide,
  areaCodesGuide,
];
