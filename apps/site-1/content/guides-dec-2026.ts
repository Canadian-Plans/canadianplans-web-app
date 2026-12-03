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
  updated: '2026-12-03',
  updatedLabel: 'Updated 3 Dec 2026',
  readingLabel: '9 min read · Checked 3 December 2026',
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
      text: 'You are new to the system, you may not know which agency contacts you and how, and a threat about your study permit is frightening. Scammers use all three. They want money or the details that let them take it: your passport, your IRCC file number, your bank login or a code sent to your phone. University international offices, including Waterloo, Alberta and Carleton, have warned that callers also pose as the border agency (CBSA), the RCMP, the tax agency or the student’s own university, and that caller ID may show a local number. Knowing what real agencies do and do not do is the best protection, because the scripts change but the rules do not.',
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
    'Sources: IRCC, Online and telephone immigration scams (page date 1 September 2026); IRCC, Fraud targeting newcomers (14 January 2025); IRCC, How to report scams, fraud or abuse (11 May 2026); IRCC, Protect yourself from fraud (23 February 2026); Canadian Anti-Fraud Centre; scam alerts from the University of Waterloo, University of Alberta and Carleton University international offices (read 3 December 2026). IRCC pages read on 2 December 2026. The guidance applies to calls and messages of any kind, including those claiming to be from other agencies.',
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
  updated: '2026-12-03',
  updatedLabel: 'Updated 3 Dec 2026',
  readingLabel: '8 min read · Checked 3 December 2026',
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
        'Know what an emergency alert looks like. Canada’s Alert Ready system sends alerts to compatible phones connected to an LTE or 5G network, and the alerts cannot be switched off. A phone bought abroad may not meet the Canadian standard and may not receive them.',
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
    'How number porting works in Canada: the steps, why you must not cancel first, why transfers fail and what cannot move, such as a number from abroad.',
  author: teamAuthor,
  reviewer: teamReviewer,
  updated: '2026-12-03',
  updatedLabel: 'Updated 3 Dec 2026',
  readingLabel: '9 min read · Checked 3 December 2026',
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
        'Ask the new provider to transfer your number. The CRTC says you can ask by phone, email or regular mail; many providers also take it online. If you use an advisor, tell them it is a transfer, not a new number, at the start.',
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
      kind: 'steps',
      id: 'failed',
      title: 'If a transfer is stuck or rejected',
      items: [
        'Check the details against your last bill from the old provider: the account holder’s name and the account number must match it exactly. A mismatch is a common reason a transfer is rejected.',
        'Watch the old line for a confirmation text. Some providers text the old number to confirm the transfer and expect a quick reply, so keep that SIM or eSIM switched on and in coverage.',
        'Expect longer waits for a landline or an internet calling (VoIP) number than for a mobile number. Customers on carrier forums report several days for those.',
        'Ask the new provider what the rejection reason was. It can see it, and it is usually something you can correct and resubmit.',
        'If neither provider will help and the number is stuck, keep both accounts as they are and file a free complaint with the CCTS.',
      ],
    },
    {
      kind: 'plan-cta',
      eyebrow: 'Already in Canada with ID',
      text: 'Bring-your-own-phone plans from $55/mo + tax, with the $10 pre-authorized payment discount',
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
    'Sources: CRTC, Switch providers and keep your number (keep service active; ask the new provider by phone, email or regular mail; read 2 December 2026); People’s Law School, switching phone providers; Bell support on text confirmation of transfers; Koodo and Public Mobile community forums on rejected and slow transfers (read 3 December 2026); Canadian Plans mobile plans page (transfer process, checked 2 December 2026); Telecom Regulatory Policy CRTC 2026-43 on fees; CNA (North American Numbering Plan). Carrier procedures differ; confirm yours.',
};

export const wirelessCodeGuide: GuideArticle = {
  previewOnly: true,
  slug: 'wireless-code-rights-phone-customer-canada',
  title: 'Wireless Code explained: your rights as a phone customer',
  breadcrumbTitle: 'Wireless Code and your rights',
  category: 'Money & credit',
  description:
    'What the CRTC’s Wireless Code gives you: a 15-day trial, overage and roaming caps, free unlocking, contract limits, the 2026 fee rules and how to complain.',
  author: teamAuthor,
  reviewer: teamReviewer,
  updated: '2026-12-02',
  updatedLabel: 'Updated 2 Dec 2026',
  readingLabel: '7 min read · Checked 2 December 2026',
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
          id: 'internet',
          question: 'Does the Wireless Code cover home internet?',
          answer:
            'No. Home internet has its own CRTC code, the Internet Code. It applies to the large providers, and the CRTC expects all internet providers to act in line with it. The CCTS handles complaints under both codes.',
        },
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
  title: 'Canadian area codes explained: what they mean for newcomers',
  breadcrumbTitle: 'Canadian area codes explained',
  category: 'Moving to Canada',
  description:
    'What an area code tells people, the codes for BC, Alberta, Manitoba, Saskatchewan and big cities, toll-free numbers, 10-digit dialling and caller ID.',
  author: teamAuthor,
  reviewer: teamReviewer,
  updated: '2026-12-03',
  updatedLabel: 'Updated 3 Dec 2026',
  readingLabel: '7 min read · Checked 3 December 2026',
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
            'Around Toronto: 905, 289, 365 and 742. Ottawa: 613, 343 and 753.',
          ],
        },
        { label: 'Montréal', values: ['263, 438, 514', 'Quebec has many more regional codes.'] },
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
      kind: 'section',
      id: 'toll-free',
      title: 'Toll-free numbers: 800, 888 and the rest',
      text: 'Banks, airlines, government offices and carriers publish toll-free numbers that start with 800, 833, 844, 855, 866, 877 or 888. They are not tied to a region and are meant to be free for the caller inside North America. Two things trip newcomers up. Before you arrive, many toll-free numbers cannot be dialled from another country, so look on the organization’s contact page for a separate number for callers outside Canada. After you arrive, a call to a toll-free number from your mobile is covered by a plan with unlimited Canada-wide calling; on any other plan, check how your carrier counts it.',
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

export const coopWorkTermGuide: GuideArticle = {
  previewOnly: true,
  slug: 'co-op-work-term-canada-international-students',
  title: 'Co-op work term in Canada: what international students need',
  breadcrumbTitle: 'Co-op work term for international students',
  category: 'Moving to Canada',
  description:
    'Most post-secondary students need no co-op work permit since 1 April 2026. What still applies, and the phone, SIN, internet and moving steps for a co-op.',
  author: teamAuthor,
  reviewer: teamReviewer,
  updated: '2026-12-03',
  updatedLabel: 'Updated 3 Dec 2026',
  readingLabel: '9 min read · Checked 3 December 2026',
  related: [
    'first-week-in-canada-checklist',
    'keep-your-number-switching-carriers-canada',
    'home-internet-cost-canada-by-province',
  ],
  imageCaption: 'Student with a laptop and a suitcase at the start of a co-op work term',
  quickAnswer:
    'Since 1 April 2026, post-secondary international students no longer need a separate co-op work permit for a work placement their program requires. Your school must confirm it.',
  quickPoints: [
    {
      label: 'Permit:',
      text: 'none needed for post-secondary co-op since 1 April 2026; secondary students still need one.',
    },
    {
      label: 'Conditions:',
      text: 'full-time study, a school letter, and a placement of no more than half your program.',
    },
    { label: 'Hours:', text: 'IRCC sets no weekly limit on hours during the placement itself.' },
    {
      label: 'Logistics:',
      text: 'your Canadian number works in every province; internet needs a plan if you move.',
    },
  ],
  blocks: [
    {
      kind: 'section',
      id: 'what-changed',
      title: 'What changed on 1 April 2026',
      text: 'Until this spring, most international students needed a co-op work permit before starting a co-op term, internship or practicum, even if the placement was part of the program. IRCC’s page on student work placements now says: “As of April 1, 2026, as a post-secondary international student, you don’t need a co-op work permit.” Secondary students still need a co-op work permit. IRCC announced it in a notice on 9 April 2026, which adds that students may work for employers approved by their school as part of their program requirements. Several universities, including Simon Fraser University, have published the same change for their students. Rules like this can change again, so check IRCC’s page and your school’s international student office before your term starts.',
    },
    {
      kind: 'table',
      id: 'conditions',
      title: 'What still has to be true',
      caption: 'IRCC conditions for a post-secondary student work placement',
      columns: ['Condition', 'What IRCC says'],
      rows: [
        {
          label: 'Your studies',
          values: [
            'You are a full-time student in a post-secondary program at a designated learning institution.',
          ],
        },
        {
          label: 'Your study permit',
          values: [
            'Conditions on your initial study permit say you are allowed to work on campus.',
          ],
        },
        {
          label: 'The placement',
          values: [
            'Your school gives you a letter confirming that the placement is required by your program.',
          ],
        },
        {
          label: 'How much of the program',
          values: ['The work placement cannot total more than 50% of your study program.'],
        },
        {
          label: 'Hours',
          values: ['There is no weekly hour limit for taking part in a student work placement.'],
        },
      ],
      note: 'IRCC, Work as a co-op student or intern (page date 1 May 2026), read on 2 December 2026. Check the current page and your school’s advice before you accept an offer.',
    },
    {
      kind: 'section',
      id: 'not-the-same',
      title: 'Co-op is not the same as a part-time job',
      text: 'A part-time job off campus follows different rules. IRCC’s page on working off campus says eligible full-time students can work up to 24 hours a week during regular terms and unlimited hours during scheduled breaks, if the study permit has a condition allowing off-campus work, and that you need a Social Insurance Number first. A co-op term that is a required part of your program falls under the work placement rules above. If you are unsure which applies, ask your international student advisor before you start.',
    },
    {
      kind: 'steps',
      id: 'before-term',
      title: 'Before the work term starts: a checklist',
      items: [
        'Ask your co-op office and international student advisor for the letter confirming the placement is required by your program, and keep a copy.',
        'Check your study permit conditions and your SIN. You need a SIN to be paid in Canada; if you do not have one, apply as soon as your documents allow, at no cost.',
        'Tell your employer your correct Canadian mobile number. Many employers and agencies text shift and onboarding details, and payroll systems verify by text.',
        'Set up direct deposit with your bank before the first pay date, and confirm your bank has your new address.',
        'Sort your housing and your internet before you move, not after. See the section below.',
        'Plan your phone plan around the move: your mobile plan works in every province, and moving does not mean changing the number.',
      ],
    },
    {
      kind: 'table',
      id: 'move',
      title: 'Phone and internet when you move for a work term',
      caption: 'What to do about your phone and internet when you move cities for a co-op',
      columns: ['Situation', 'Phone', 'Internet'],
      rows: [
        {
          label: 'Moving to another city in the same province',
          values: [
            'Keep the same number and plan.',
            'Tell the provider your new address. Ask whether the plan and any price lock move with you.',
          ],
        },
        {
          label: 'Moving to another province',
          values: [
            'Mobile numbers keep working in every province. Keep the number.',
            'Plans and prices vary by province, so a home internet plan may have to change. Ask before you book.',
          ],
        },
        {
          label: 'Four-month sublet with internet included',
          values: [
            'No change.',
            'Ask the landlord what “included” means and who pays. Do not sign a new internet contract if the place already has it.',
          ],
        },
        {
          label: 'Shared house with a roommate’s account',
          values: [
            'No change.',
            'Agree on the cost split in writing. The person whose name is on the account is responsible to the provider.',
          ],
        },
        {
          label: 'Your own lease for the term',
          values: [
            'No change.',
            'Ask the provider about the agreement length and any cancellation terms before you book. A short term and a long agreement do not match.',
          ],
        },
      ],
      note: 'Home internet through Canadian Plans comes with a service agreement with the provider, and in BC, Alberta and Manitoba a 2-year price lock. Your advisor explains the length and terms before anything is booked. The CCTS says early cancellation fees on fixed-term internet contracts can still apply.',
    },
    {
      kind: 'plan-cta',
      eyebrow: 'Moving for a work term in BC, AB, MB or SK',
      text: 'Home internet from $50/mo + tax in Saskatchewan, $70 in BC and Alberta',
      mobileLines: ['Home internet', 'from $50/mo + tax (SK)'],
      label: 'See home internet plans →',
      href: '/home-internet',
    },
    {
      kind: 'tip',
      label: 'Ask the length first',
      text: 'A work term can be four or eight months. If you rent a place for that long, check how long an internet agreement runs before you sign, and ask how to end it when you leave. Our guide on leaving Canada lists the steps for equipment and the final bill.',
    },
    {
      kind: 'faq',
      id: 'guide-faq',
      title: 'Frequently asked questions',
      items: [
        {
          id: 'permit',
          question: 'Do I need a co-op work permit in 2026?',
          answer:
            'Not if you are a post-secondary international student whose program requires the placement, you study full time and your school confirms it, according to IRCC’s page dated 1 May 2026. Secondary students still need a co-op work permit. Check IRCC’s page and your school’s advice before you start.',
        },
        {
          id: 'hours',
          question: 'How many hours can I work on co-op?',
          answer:
            'IRCC says there is no weekly hour limit for participating in a student work placement, but the placement cannot total more than 50% of your study program. Off-campus part-time work during the term has a different limit of 24 hours a week.',
        },
        {
          id: 'sin',
          question: 'Do I need a SIN for a co-op?',
          answer:
            'You need a SIN to be paid in Canada, and Service Canada issues it at no cost. IRCC says a study permit must have the right work conditions before you apply. Ask your international office if yours is missing them.',
        },
        {
          id: 'number',
          question: 'Do I need a new SIM or number in the new city?',
          answer:
            'No. Canadian mobile numbers work in every province. Keep the number you have already given to your bank, school and employer.',
        },
        {
          id: 'secondary',
          question: 'Does the new rule apply to high-school students?',
          answer:
            'No. IRCC says secondary students still need a co-op work permit for student work placements.',
        },
        {
          id: 'pending',
          question: 'I already applied for a co-op work permit. What happens now?',
          answer:
            'IRCC’s notice of 9 April 2026 says students with a pending co-op work permit application do not need to take any action, and that IRCC will withdraw all eligible and active applications. Ask your school if your case is unusual.',
        },
        {
          id: 'missing-condition',
          question:
            'My study permit does not have the on-campus work condition. Can I still do co-op?',
          answer:
            'Not until it is fixed. IRCC lists the on-campus work condition on your initial study permit as one of the requirements. Universities such as SFU and the University of Alberta tell students to request a change to the permit before the placement; your international student advisor can tell you which route applies to you.',
        },
      ],
    },
  ],
  sources:
    'Sources: IRCC, Work as a co-op student or intern (page date 1 May 2026); IRCC notice, Simplifying the co-op work permit requirement for post-secondary international students (9 April 2026); University of Alberta co-op work guidance; IRCC, Work off campus as an international student (page date 15 April 2026); Simon Fraser University International Student Advising, what changed when the co-op work permit requirement was removed; Service Canada, apply for a SIN; CCTS explainer on fees (2 September 2026); Canadian Plans home internet page (checked 2 December 2026). Read 2 December 2026. This is general information, not immigration advice: confirm with your school and IRCC.',
};

export const residenceInternetGuide: GuideArticle = {
  previewOnly: true,
  slug: 'student-residence-internet-canada',
  title: 'Student residence internet in Canada: do you need a plan?',
  breadcrumbTitle: 'Student residence internet',
  category: 'Home internet',
  description:
    'Is internet included in Canadian university residence fees, what rules apply to routers and consoles, and when you need your own plan in a rental?',
  author: teamAuthor,
  reviewer: teamReviewer,
  updated: '2026-12-02',
  updatedLabel: 'Updated 2 Dec 2026',
  readingLabel: '7 min read · Checked 2 December 2026',
  related: [
    'internet-speed-for-working-from-home-canada',
    'home-internet-cost-canada-by-province',
    'phone-plans-international-students-canada',
  ],
  imageCaption: 'Student laptop on a desk in a residence room with an Ethernet cable',
  quickAnswer:
    'In university residence, internet is usually included in your fees, so you do not need your own plan. Off campus, the lease decides: ask who pays and who holds the account before you sign.',
  quickPoints: [
    {
      label: 'In residence:',
      text: 'UBC, UVic, the University of Alberta and the University of Manitoba list internet as part of residence fees.',
    },
    {
      label: 'Check rules:',
      text: 'some residences ban personal routers; consoles and smart TVs often use a separate network.',
    },
    {
      label: 'Off campus:',
      text: 'ask the landlord what is included, and who signs an internet contract.',
    },
    {
      label: 'Before you fly:',
      text: 'set up campus WiFi (eduroam or your school’s login) while you still have your home institution’s help.',
    },
  ],
  blocks: [
    {
      kind: 'section',
      id: 'residence',
      title: 'Residence: usually included, but read the rules',
      text: 'Canadian universities generally bundle internet into the residence fee. UBC says its residence network, ResNet, is covered by room fees with no extra charge to connect. UVic says access is included in residence fees. The University of Alberta says all students in residence have free wireless internet, and the University of Manitoba lists internet and utilities among what its residence fees include. Policies differ by building and by school, and they change, so read your own residence page before you buy a router or a plan.',
    },
    {
      kind: 'table',
      id: 'rules',
      title: 'What to check on your residence internet page',
      caption: 'Questions to answer from your university’s residence pages',
      columns: ['Question', 'Example from the university pages we read'],
      rows: [
        {
          label: 'Is it wired, wireless or both?',
          values: [
            'UBC: some buildings are wireless only, some wired only, and in wired buildings the Ethernet cable is not always included, so bring one.',
          ],
        },
        {
          label: 'Can you bring your own router?',
          values: [
            'UVic prohibits routers, switches and extenders. UBC does not recommend buying one. Check your own rules.',
          ],
        },
        {
          label: 'Where do consoles and smart TVs go?',
          values: [
            'UBC has a separate network for devices such as consoles, smart TVs and speakers. UVic has UVic-BYOD for devices that cannot use its normal WiFi.',
          ],
        },
        {
          label: 'Is internet included for family housing?',
          values: [
            'Not always. UVic says it is not included in family housing and offers a paid subscription.',
          ],
        },
        {
          label: 'Who do you call when it fails?',
          values: [
            'The school’s IT help for residents, not a carrier. Look for a “ResNet” or residence internet support page.',
          ],
        },
      ],
      note: 'Examples from the UBC ResNet pages, the UVic residence internet page, University of Alberta Residence and University of Manitoba housing pages, read on 2 December 2026. Rules differ for each school and building.',
    },
    {
      kind: 'section',
      id: 'wifi-setup',
      title: 'Set up campus WiFi before you arrive',
      text: 'Many universities use eduroam, a WiFi network shared by research and education institutions in many countries, and several recommend setting up your device before you arrive on campus, while you still have help from your own institution. For a new student that usually means installing your school’s WiFi setup tool or following its instructions while you still have a home connection, then switching it on when you arrive. Details are on your school’s IT page and differ by university. Residence WiFi is often separate from academic WiFi, so check which login each one needs. Once eduroam works, it usually connects you with your own school’s login at other participating campuses too, which helps on library visits, exchanges and conferences.',
    },
    {
      kind: 'section',
      id: 'off-campus',
      title: 'Off campus: the lease decides',
      text: 'In a rental, the first question is who pays for internet. If the landlord includes it in the rent, ask what speed and how many people share it, and get that in writing. If you pay, ask who holds the account, because the person whose name is on it is responsible to the provider. In a shared house, agree the split before anyone signs. If you need your own plan, ask about the length of any agreement, any price lock and what happens when you move out, and order before the move-in date so the first install slot is booked for your first week.',
    },
    {
      kind: 'checklist',
      items: [
        'Is internet included in the rent or the residence fee? Get it in writing.',
        'Who holds the internet account, and in whose name?',
        'How many people share the connection, and is there a speed limit?',
        'Is there a router already? Can you plug in your own?',
        'How long is any agreement, and what happens when you move out?',
        'Do you need a hotspot for the first days? See our guide on getting online before install.',
      ],
    },
    {
      kind: 'tip',
      label: 'Working from your room',
      text: 'A residence or shared connection can slow down in the evening when everyone is online. If you work remotely or take part in video exams, test the speed at your desk at the busiest time, and ask the school IT team before you buy anything.',
    },
    {
      kind: 'plan-cta',
      eyebrow: 'Renting off campus in BC, AB, MB or SK',
      text: 'Unlimited home internet from $50/mo + tax in Saskatchewan, $70 in BC and Alberta',
      mobileLines: ['Unlimited home internet', 'from $50/mo + tax (SK)'],
      label: 'See home internet plans →',
      href: '/home-internet',
    },
    {
      kind: 'faq',
      id: 'guide-faq',
      title: 'Frequently asked questions',
      items: [
        {
          id: 'free',
          question: 'Is internet free in student residence in Canada?',
          answer:
            'Usually it is included in the residence fee rather than free. UBC, UVic, the University of Alberta and the University of Manitoba all describe internet as part of residence costs. Family housing can be different, so check your own building.',
        },
        {
          id: 'router',
          question: 'Can I bring my own WiFi router to residence?',
          answer:
            'Often not. UVic prohibits routers, switches and extenders, and UBC does not recommend buying one. Read your residence’s policy before you pack one.',
        },
        {
          id: 'console',
          question: 'How do I connect a game console or smart TV?',
          answer:
            'Many schools set up a separate network for devices that cannot use the normal login. UBC and UVic both do. Register the device on that network as your school describes.',
        },
        {
          id: 'plan',
          question: 'Do I still need a mobile data plan?',
          answer:
            'Yes, for your phone away from campus and for a Canadian number. Residence WiFi does not replace a mobile plan. See our guide on phone plans for international students.',
        },
        {
          id: 'speed',
          question: 'What speed is enough for study and video calls?',
          answer:
            'Zoom lists about 1.2 Mbps each way for a 720p one-to-one call, and under 4 Mbps for 1080p group video. Shared residence WiFi usually covers this, but peak evening hours can be slower. Our working-from-home guide has the full table.',
        },
      ],
    },
  ],
  sources:
    'Sources: UBC IT, ResNet (room fees, wired and wireless buildings, devices network); UVic, Residence internet; University of Alberta Residence internet page; University of Manitoba housing pages on what residence fees include; universities’ eduroam setup guidance (University at Buffalo, Fordham, University of Edinburgh); Zoom bandwidth requirements. Read 2 December 2026. Residence rules change; use your own school’s page.',
};

export const callHomeGuide: GuideArticle = {
  previewOnly: true,
  slug: 'call-home-from-canada-cheap',
  title: 'How to call home from Canada cheaply: WhatsApp and minutes',
  breadcrumbTitle: 'Call home from Canada cheaply',
  category: 'Phones & SIMs',
  description:
    'The cheapest ways to call family abroad from Canada: WhatsApp over WiFi, plan minutes by country, how to dial country codes and landlines, and time zones.',
  author: teamAuthor,
  reviewer: teamReviewer,
  updated: '2026-12-03',
  updatedLabel: 'Updated 3 Dec 2026',
  readingLabel: '7 min read · Prices checked 3 December 2026',
  related: [
    'keep-your-home-number-in-canada',
    'virtual-canadian-phone-number-vs-sim',
    'rogers-vs-fido-vs-chatr-for-newcomers',
  ],
  imageCaption: 'Student on a video call with family, phone propped against a mug',
  quickAnswer:
    'For most families, WhatsApp or another app over WiFi is the cheapest way to talk. Plan minutes to India, China, Bangladesh, Mexico and the UK help when the other side has no data.',
  quickPoints: [
    {
      label: 'Free on WiFi:',
      text: 'app calls and video use your WiFi or mobile data, not call minutes.',
    },
    {
      label: 'Plan minutes:',
      text: 'the monthly Rogers and Fido plans include 1,000 minutes to India, China, Bangladesh, Mexico and the UK.',
    },
    {
      label: 'Not included:',
      text: 'the Philippines, Nigeria and most other countries: use an app, or check the rate.',
    },
    {
      label: 'Dialling:',
      text: 'press + or 011, then the country code, then the number without its leading 0.',
    },
  ],
  blocks: [
    {
      kind: 'section',
      id: 'options',
      title: 'Four ways to call home, and what they cost',
      text: 'There is no single best way. The cheapest depends on whether both sides have WiFi or data, whether you need to reach a landline or a basic phone, and how long you talk. Mixing two methods is normal: app calls most of the time, plan minutes as a backup.',
    },
    {
      kind: 'table',
      id: 'compare',
      title: 'How the options compare',
      caption: 'Ways to call family abroad from a Canadian phone',
      columns: ['Method', 'Cost to you', 'Needs', 'Best for'],
      rows: [
        {
          label: 'WhatsApp or similar app, voice and video',
          values: [
            'Uses your WiFi or mobile data, not call minutes',
            'Data or WiFi on both phones',
            'Daily calls and video with family who have smartphones',
          ],
        },
        {
          label: 'Included plan minutes',
          values: [
            'Covered if the country is on your plan',
            'A plan that lists the country',
            'Calls to a regular phone number in India, China, Bangladesh, Mexico or the UK',
          ],
        },
        {
          label: 'Calls outside your plan’s list',
          values: [
            'Charged at your carrier’s rate, so check before you dial',
            'Nothing extra',
            'Rare calls, such as a government office in a country not on the list',
          ],
        },
        {
          label: 'Calling cards or an app with credit',
          values: [
            'Per-minute rate set by the seller',
            'The card or app',
            'Landlines and basic phones in countries your plan does not cover',
          ],
        },
      ],
      note: 'Plan inclusions are from the Canadian Plans pre-arrival plan page, checked 2 December 2026. Rates for calls outside the list differ by carrier and change; look them up on the carrier’s page before you call.',
    },
    {
      kind: 'section',
      id: 'plan-minutes',
      title: 'What the monthly plans include',
      text: 'The monthly Rogers and Fido plans sold through Canadian Plans include unlimited Canada-wide calling, unlimited local and international texts, and 1,000 minutes a month to India, China, Bangladesh, Mexico and the UK. The Chatr prepaid plans for visitors list unlimited Canada-wide calling (with US calling on the 30-day plans) and unlimited Canada, US and international texts, but no international minutes. If your family is in the Philippines, Nigeria, Pakistan or another country not on the list, the minutes do not apply, so lean on WhatsApp or ask your carrier for its rate before you call.',
    },
    {
      kind: 'steps',
      id: 'dial',
      title: 'How to dial an international number',
      items: [
        'On a mobile phone, press and hold 0 to type +. On a landline in Canada, dial 011 instead of +.',
        'Type the country code: India +91, Philippines +63, Nigeria +234, China +86, Bangladesh +880, Pakistan +92, Mexico +52, United Kingdom +44.',
        'Type the rest of the number without its leading 0. A Philippine mobile number written 0917 123 4567 becomes +63 917 123 4567, and a Nigerian number written 0803 123 4567 becomes +234 803 123 4567.',
        'For a landline, drop the 0 at the start of the area code too: a Delhi landline written 011 2345 6789 becomes +91 11 2345 6789.',
        'Save the number in your contacts in this full format. It then works from Canada and anywhere else you travel.',
        'Check the country is on your plan before you call a regular phone number. WhatsApp calls to a WhatsApp contact do not use plan minutes.',
      ],
    },
    {
      kind: 'section',
      id: 'data',
      title: 'Keep app calls from eating your data',
      text: 'App calls on WiFi use no mobile data. On mobile data, voice uses little and video uses a lot. For comparison, Netflix says it uses up to 0.3 GB an hour at its lowest setting and up to 3 GB an hour for HD, and Zoom’s top video settings use about 3 GB an hour in total, so a daily video call away from WiFi adds up. In WhatsApp, Settings, then Storage and data, has a “Use less data for calls” switch that lowers quality to save data. Call over WiFi at home and on campus whenever you can. A plan with 75 GB or more makes this much less of a worry.',
    },
    {
      kind: 'section',
      id: 'time',
      title: 'Time differences, and why they change twice a year',
      text: 'India, the Philippines, Nigeria and China do not use daylight saving time, while most of Canada does (Saskatchewan is the main exception), so in most provinces the gap with your family shifts by an hour in March and again in November. Pick a regular call slot in your calendar app using your family’s time zone, and let the phone do the sums. Weekend mornings in Canada are usually evening or late night abroad, so ask your family which hours suit them.',
    },
    {
      kind: 'plan-cta',
      eyebrow: 'Monthly plans for students, workers and new PRs',
      text: 'Rogers · 100 GB · 1,000 min to India and 4 more countries',
      mobileLines: ['Rogers · 100 GB', '1,000 min to India + 4 more'],
      label: 'See eSIM plans →',
    },
    {
      kind: 'faq',
      id: 'guide-faq',
      title: 'Frequently asked questions',
      items: [
        {
          id: 'free',
          question: 'Are WhatsApp calls really free?',
          answer:
            'WhatsApp does not charge for calls, but they use data. On WiFi that costs you nothing extra. On mobile data they come out of your plan’s allowance, and video uses far more than voice.',
        },
        {
          id: 'philippines',
          question: 'I call the Philippines or Nigeria. Do the plan minutes work?',
          answer:
            'No. The 1,000 minutes cover India, China, Bangladesh, Mexico and the UK. For other countries use an app or look up your carrier’s rate before you call.',
        },
        {
          id: 'family-sim',
          question: 'My family does not have a smartphone. What can I do?',
          answer:
            'Call their regular number using your plan minutes if their country is on the list, or buy international minutes through your carrier, a calling card or a calling app. Compare the per-minute rate before you add credit.',
        },
        {
          id: 'otp',
          question: 'Will texts from my bank at home reach my Canadian number?',
          answer:
            'Not always. Some banks send codes only to a local number. Keep your home SIM for codes, as our guide on keeping your home number explains.',
        },
        {
          id: 'texts',
          question: 'Do international texts cost anything?',
          answer:
            'The monthly Rogers and Fido plans and the Chatr plans sold through Canadian Plans list unlimited international texts. Check your plan page for exactly what the international texts cover.',
        },
      ],
    },
  ],
  sources:
    'Sources: Canadian Plans pre-arrival plan page (monthly plan inclusions and Chatr inclusions, checked 2 December 2026); Netflix Help Centre on data usage per hour; Zoom bandwidth requirements; WhatsApp Help Centre on “Use less data for calls” as described in setup guides. Read 2 December 2026. Rates for calls outside your plan differ by carrier.',
};

export const leavingCanadaGuide: GuideArticle = {
  previewOnly: true,
  slug: 'leaving-canada-cancel-phone-internet',
  title: 'Leaving Canada: cancel your phone and internet cleanly',
  breadcrumbTitle: 'Leaving Canada: phone and internet',
  category: 'Money & credit',
  description:
    'A step-by-step plan to cancel your phone and internet when you leave Canada: notice, final bill, equipment return, fees, collections risk and your number.',
  author: teamAuthor,
  reviewer: teamReviewer,
  updated: '2026-12-03',
  updatedLabel: 'Updated 3 Dec 2026',
  readingLabel: '9 min read · Checked 3 December 2026',
  related: [
    'wireless-code-rights-phone-customer-canada',
    'first-canadian-phone-bill-explained',
    'keep-your-number-switching-carriers-canada',
  ],
  imageCaption: 'Suitcase, router and a checklist on a living-room floor before a move',
  quickAnswer:
    'Cancel with each provider yourself, a few weeks ahead, and keep your bank account open until the final bills are paid. Return any rented equipment, and ask for the cancellation in writing.',
  quickPoints: [
    {
      label: 'Phone:',
      text: 'cancel with the provider, not the reseller, once you are active. Expect a final part-month bill.',
    },
    {
      label: 'Internet:',
      text: 'check the agreement and return the modem or router, or you may be charged for it.',
    },
    {
      label: 'Money:',
      text: 'pay the final bills before you close your bank account, and stop pre-authorized payments.',
    },
    {
      label: 'Number:',
      text: 'cancelling usually gives up the number. Ask first if you plan to come back.',
    },
  ],
  blocks: [
    {
      kind: 'section',
      id: 'why',
      title: 'Why cancelling needs a plan',
      text: 'Leaving Canada is busy, and phone and internet bills are easy to forget. The problems are predictable: a plan that keeps billing a bank account you have closed, a modem that is not returned, an agreement with a fee to end it early, and a final bill that arrives after you have gone. A short checklist, started about a month before you leave, avoids most of them.',
    },
    {
      kind: 'steps',
      id: 'timeline',
      title: 'Timeline: a month before you leave',
      items: [
        '4 weeks before: list every account that bills you monthly: mobile, internet, streaming, gym, and your landlord. Check each one’s notice period and any fixed term.',
        '3 weeks before: ask each provider how to cancel, what the last billing date will be and whether a final part-month bill will follow. Ask for the cancellation in writing or by email.',
        '2 weeks before: for internet, book the modem and router return. Ask how and where to return it, and keep the receipt or tracking number.',
        '1 week before: move your own contact details to an email address you will keep. Back up photos and contacts. Keep your Canadian eSIM or SIM until the day you leave if you need it for bank codes.',
        'Leaving day: cancel the mobile plan if you have not already, delete the eSIM only after cancellation is confirmed, and keep your Canadian bank account open for the final bills.',
        '1 to 2 months after: check the final bills, pay them and then close the bank account.',
      ],
    },
    {
      kind: 'table',
      id: 'what-to-ask',
      title: 'What to ask each provider',
      caption: 'Questions for each provider when you leave Canada',
      columns: ['Provider', 'Ask', 'Watch for'],
      rows: [
        {
          label: 'Mobile plan, postpaid',
          values: [
            'Last billing date and final bill amount; whether cancelling is effective today or at month end.',
            'A final part-month bill, and any unpaid phone-financing balance.',
          ],
        },
        {
          label: 'Mobile plan, prepaid',
          values: [
            'Nothing to cancel in most cases; stop paying and the plan ends.',
            'Keep an eye on any auto-renewal set on a card.',
          ],
        },
        {
          label: 'Home internet',
          values: [
            'The agreement length, any early cancellation fee, and where to return the equipment.',
            'A charge for equipment that is not returned, and a fee to end a fixed term early.',
          ],
        },
        {
          label: 'Reseller or sales agent',
          values: [
            'Whether they can help you cancel, or tell you which number to call.',
            'The contract is with the provider, so the provider cancels the service.',
          ],
        },
      ],
      note: 'Charges for equipment not returned, device-financing balances and early cancellation fees on fixed-term internet contracts can still apply, according to the CCTS (page posted 2 September 2026). The CRTC has banned most fees to activate or change a plan since 12 June 2026.',
    },
    {
      kind: 'section',
      id: 'canadian-plans',
      title: 'If you ordered through Canadian Plans',
      text: 'Canadian Plans is an authorised reseller or sales agent, and your service agreement is with the provider. If you have not yet been activated, an advisor can cancel your order at no cost. Once the provider has activated your service, you cancel with the provider under its terms, and Canadian Plans took no payment from you so it has nothing to refund. For home internet, tell your advisor if you are moving within BC, Alberta, Manitoba or Saskatchewan, because they can check your new address before you cancel.',
    },
    {
      kind: 'section',
      id: 'after-you-leave',
      title: 'Why bills after you leave cause trouble',
      text: 'Customers who left Canada describe the same problems on carrier forums: a final bill that arrived on the next billing date after they had gone, a credit or refund they could not collect without a Canadian bank account, a pay button that stopped working, and support lines that were hard to reach from abroad. In a few cases an unpaid balance went to a collection agency. You avoid nearly all of it by cancelling while you are still in Canada, asking for a cancellation or reference number, paying the final bill and confirming a zero balance, and keeping the billing email address you gave the provider working after you leave. If you have a credit balance, ask how the provider pays refunds before you close your bank account.',
    },
    {
      kind: 'section',
      id: 'number',
      title: 'What happens to your number',
      text: 'Cancelling the plan normally gives up the number, and a cancelled number cannot be moved to a new provider. If you may return within months, ask your provider whether a cheaper plan or a suspension is possible, and weigh its price against a new number. If you need a Canadian number to reach a Canadian bank or an employer after you leave, set up an alternative, such as an email and an authenticator app, before you cancel. If you are moving to another country, keep your home SIM active as the line banks know.',
    },
    {
      kind: 'checklist',
      items: [
        'Written cancellation confirmation from each provider',
        'Modem and router returned, with a receipt or tracking number',
        'Final bills paid, or a plan to pay them from an account that stays open',
        'Pre-authorized payments stopped or moved',
        'Bank codes, two-step logins and recovery numbers moved to an email or authenticator app',
        'Canadian number cancelled only after those are moved',
      ],
    },
    {
      kind: 'tip',
      label: 'Keep the bank account until the bills are in',
      text: 'Final bills often arrive a month after you cancel. Leave a small balance in the account, with online banking and any card still working, for one or two billing cycles, and then close it.',
    },
    {
      kind: 'faq',
      id: 'guide-faq',
      title: 'Frequently asked questions',
      items: [
        {
          id: 'fee',
          question: 'Will I be charged to cancel a monthly phone plan on my own phone?',
          answer:
            'A month-to-month plan on your own phone has no contract term to pay out, and you pay the final bill. A financed phone, an unreturned item or a fixed-term contract can lead to charges that your contract allows. Ask for the final amount in writing.',
        },
        {
          id: 'internet-term',
          question: 'What if I leave before my internet agreement ends?',
          answer:
            'Ask the provider before you leave about the term and any early cancellation fee. The CCTS says early cancellation fees on fixed-term internet contracts can still apply. If you are moving within the provinces we serve, ask whether the service can move with you.',
        },
        {
          id: 'prepaid',
          question: 'I am on a prepaid visitor plan. Do I need to do anything?',
          answer:
            'Usually not. Prepaid plans end when the period you paid for ends. Check that no automatic renewal is set on your card.',
        },
        {
          id: 'phone-return',
          question: 'Do I return my phone?',
          answer:
            'Only if it was supplied by the provider or you are still paying it off. A phone you brought yourself is yours to keep.',
        },
        {
          id: 'collections',
          question: 'Can an unpaid phone bill follow me after I leave Canada?',
          answer:
            'It can. An unpaid balance can be passed to a collection agency, and that can matter if you come back to Canada later and need credit. Pay the final bill and keep the confirmation of a zero balance.',
        },
        {
          id: 'complaint',
          question: 'What if I am billed after I leave?',
          answer:
            'Contact the provider with your written cancellation, then the CCTS, which is free, if it will not fix the bill. Keep every message.',
        },
      ],
    },
  ],
  sources:
    'Sources: CCTS, New rules: what fees can internet and wireless providers charge (posted 2 September 2026); Telecom Regulatory Policy CRTC 2026-43 (fees, from 12 June 2026); CRTC, Switch providers and keep your number; Canadian Plans order and cancellation terms (owner-confirmed 22 October 2026); Bell, Fido and Koodo community forums on final bills and cancelling from abroad, and a college international-student exit checklist (read 3 December 2026). Read 2 December 2026. Terms differ by provider; check your own agreement.',
};

export const getOnlineBeforeInstallGuide: GuideArticle = {
  previewOnly: true,
  slug: 'get-online-before-home-internet-installed',
  title: 'How to get online before your home internet is installed',
  breadcrumbTitle: 'Online before home internet is installed',
  category: 'Home internet',
  description:
    'Your internet install is days away and you need to study or work now. Hotspot, library and campus options, data use per task, and how to book the install.',
  author: teamAuthor,
  reviewer: teamReviewer,
  updated: '2026-12-03',
  updatedLabel: 'Updated 3 Dec 2026',
  readingLabel: '7 min read · Prices checked 3 December 2026',
  related: [
    'home-internet-cost-canada-by-province',
    'internet-speed-for-working-from-home-canada',
    'student-residence-internet-canada',
  ],
  imageCaption: 'Laptop connected to a phone hotspot on a table in an empty apartment',
  quickAnswer:
    'Use your phone as a hotspot if your plan allows it, and use a library or campus for big tasks. Book the install before you get the keys, so you wait days, not weeks.',
  quickPoints: [
    {
      label: 'Hotspot:',
      text: 'the Rogers 100 GB and 120 GB plans include one; the Fido 75 GB plan does not.',
    },
    {
      label: 'Data:',
      text: 'HD video uses up to 3 GB an hour, so budget before you stream or study on it.',
    },
    {
      label: 'Other places:',
      text: 'libraries and campus buildings usually offer free WiFi and study spaces.',
    },
    {
      label: 'Install:',
      text: 'tell your advisor your move-in date; most installs happen within about 3 days of the call.',
    },
  ],
  blocks: [
    {
      kind: 'section',
      id: 'gap',
      title: 'The gap between move-in and install',
      text: 'You get the keys on Friday, and the technician comes on Tuesday. In between, you may need to submit an assignment, start remote work or just watch your first week’s paperwork on a laptop. The gap is short if you plan for it, and it is the main reason to order home internet before move-in rather than after it.',
    },
    {
      kind: 'table',
      id: 'options',
      title: 'Ways to get online in the gap',
      caption: 'Options for internet while you wait for your install',
      columns: ['Option', 'Good for', 'Limits'],
      rows: [
        {
          label: 'Phone hotspot',
          values: [
            'A laptop for email, forms and video calls',
            'Counts against your mobile data. Check that your plan includes a hotspot.',
          ],
        },
        {
          label: 'Public library',
          values: [
            'Free WiFi, quiet space and computers for job applications and study',
            'Opening hours, time limits and busy periods; take headphones and a charger.',
          ],
        },
        {
          label: 'Campus or workplace WiFi',
          values: [
            'Students and staff, with a login',
            'Only while the building is open; use eduroam or your school’s login.',
          ],
        },
        {
          label: 'Cafés and public WiFi',
          values: [
            'Short tasks',
            'Slow and shared; avoid banking and sensitive forms on public networks.',
          ],
        },
        {
          label: 'Friend’s or landlord’s WiFi',
          values: ['A one-off favour', 'Ask first, and do not use it for anything private.'],
        },
      ],
      note: 'Plan hotspot inclusions from the Canadian Plans pre-arrival and mobile plan pages, checked 2 December 2026.',
    },
    {
      kind: 'section',
      id: 'hotspot-plans',
      title: 'Which of our plans include a hotspot',
      text: 'On the pre-arrival monthly plans, the Rogers 100 GB plan ($40 a month) and the Rogers 120 GB plan ($50) include a hotspot, as the plan page says, and the Fido 75 GB plan ($35) does not. On the bring-your-own-phone mobile plans for people already in Canada, the 5G+ Complete Unlimited plan ($90) lists a 50 GB mobile hotspot, and for the 100 GB ($55) and 175 GB ($60) plans the page says to ask an advisor. All prices are CAD, plus tax, and the mobile plan prices include a $10 pre-authorized payment discount. If you will rely on a hotspot, check your exact plan before you choose it.',
    },
    {
      kind: 'steps',
      id: 'hotspot-setup',
      title: 'How to turn on your phone’s hotspot',
      items: [
        'iPhone: open Settings, then Personal Hotspot, and switch on Allow Others to Join. The WiFi password is shown on the same screen.',
        'Android: open Settings, then Network & internet (or Connections on Samsung), then Hotspot & tethering, and turn on the WiFi hotspot. Set a password you will remember.',
        'Connect the laptop to the hotspot like any WiFi network, and keep the phone plugged in: a hotspot drains the battery fast.',
        'Turn the hotspot off when you finish, so background updates on the laptop do not use your data.',
        'If the Personal Hotspot or Hotspot option is missing or greyed out, your plan may not include one. Ask your provider or advisor.',
      ],
    },
    {
      kind: 'table',
      id: 'data',
      title: 'How much data common tasks use',
      caption: 'Data use of common tasks on a hotspot',
      columns: ['Task', 'Data used'],
      rows: [
        { label: 'Netflix, lowest quality', values: ['Up to 0.3 GB an hour'] },
        { label: 'Netflix, HD', values: ['Up to 3 GB an hour'] },
        { label: 'Netflix, 4K', values: ['Up to 7 GB an hour'] },
        {
          label: 'Zoom group call at top video settings',
          values: ['About 3 GB an hour in total, up and down'],
        },
        { label: 'Email, documents and web pages', values: ['Small by comparison'] },
      ],
      note: 'Netflix Help Centre figures are maximums per hour per device; Zoom’s requirements are from its support pages. Read on 2 December 2026.',
      compact: true,
    },
    {
      kind: 'steps',
      id: 'plan',
      title: 'How to plan the gap',
      items: [
        'Order your home internet before you get the keys, and tell your advisor your move-in date. They book the first install slot after that date. Most installs happen within about 3 days of the call.',
        'Put your first deadlines in your calendar for the days around the install. Do the heavy downloads and uploads at a library or campus.',
        'Turn on the hotspot only when you need it, and lower the video quality on calls. Check your data use in your phone settings each day.',
        'Download what you need in advance: maps, lecture files and documents for the first days.',
        'On install day, be at home for the appointment. The technician sets up the modem and WiFi and tests it before leaving.',
      ],
    },
    {
      kind: 'plan-cta',
      eyebrow: 'BC, Alberta, Manitoba, Saskatchewan',
      text: 'Home internet from $50/mo + tax in Saskatchewan, $70 in BC and Alberta, free install',
      mobileLines: ['Home internet', 'from $50/mo + tax (SK)'],
      label: 'See plans for my province →',
      href: '/home-internet',
    },
    {
      kind: 'tip',
      label: 'Public WiFi safety',
      text: 'On any public WiFi, avoid banking and typing your passport or SIN into forms. Use your hotspot for those, and keep your phone and laptop software up to date.',
    },
    {
      kind: 'faq',
      id: 'guide-faq',
      title: 'Frequently asked questions',
      items: [
        {
          id: 'wait',
          question: 'How long until my internet is installed?',
          answer:
            'Through Canadian Plans, most installs happen within about 3 days of your call with an advisor, and installation itself is free. Tell your advisor your move-in date and they book the first slot after you get the keys. Availability depends on your address.',
        },
        {
          id: 'hotspot-fido',
          question: 'My plan has no hotspot. What now?',
          answer:
            'Use a library, campus or workplace for the heavy tasks, and use your phone’s data for short ones. If you will often need a hotspot, ask your advisor about a plan that includes one.',
        },
        {
          id: 'data',
          question: 'Can I stream on my hotspot?',
          answer:
            'Yes, but it uses a lot of data. Netflix says HD can use up to 3 GB an hour, so a few evenings of HD can use tens of gigabytes. Lower the quality while you wait.',
        },
        {
          id: 'cost',
          question: 'Do I pay for internet before it is installed?',
          answer:
            'Nothing is paid on the website. In BC, Alberta and Manitoba the first bill comes about 15 days after installation, and in Saskatchewan the first two months are free. Your advisor explains billing before anything is booked.',
        },
        {
          id: 'rental',
          question: 'My landlord says internet is included. Do I still need a plan?',
          answer:
            'Possibly not. Ask what speed, how many people share it and whose account it is on, and get it in writing. If it is not suitable for work or study, order your own plan.',
        },
      ],
    },
  ],
  sources:
    'Sources: Canadian Plans home internet, pre-arrival and mobile plan pages (prices, hotspot inclusions, install timing and billing, checked 2 December 2026); Netflix Help Centre on data usage per hour; Zoom bandwidth requirements. Read 2 December 2026. Availability depends on the exact address; your advisor confirms it before installation.',
};

export const decemberGuides: readonly GuideArticle[] = [
  phoneScamsStudentsGuide,
  emergencyNumbersGuide,
  keepNumberSwitchingGuide,
  wirelessCodeGuide,
  areaCodesGuide,
  coopWorkTermGuide,
  residenceInternetGuide,
  callHomeGuide,
  leavingCanadaGuide,
  getOnlineBeforeInstallGuide,
];
