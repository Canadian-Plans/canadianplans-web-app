# Guide SEO rules, December 2026

Written 2 December 2026 before the guide improvement and new-guide work. Every
guide follows these rules. Each rule names the Google Search Central page it comes from.
Pages were read on 2 December 2026; most Search Central pages show no "last updated" line,
so the date given is the day they were read unless the page states one.

## Do

| Rule                                                                                                                                                                                           | Source (read 2 Dec 2026)                                                                                                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Write for a reader who arrives directly: the guide must leave them able to act, with no need to search again.                                                                                  | [Helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) |
| Show first-hand knowledge and depth. For us that means the real order of steps, the real documents, and which facts come from which official page.                                             | Same page                                                                                                                  |
| Credit authorship honestly. Guides are credited to the Canadian Plans team (owner decision, 22 Oct 2026); no invented people, photos or credentials.                                           | Same page ("don't fabricate creator profiles")                                                                             |
| Cite primary sources (canada.ca, CRTC, carrier pages) in the `sources` line. Citing does not replace original value: add the order of steps, tables and the answer people miss.                | Same page; [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)                             |
| Explain how the guide was made where readers may wonder: "checked against the carriers' plan pages and canada.ca on [date]".                                                                   | Same page; [Generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)            |
| Fact-check every claim, title, description and heading by hand before publishing, including anything drafted with AI help.                                                                     | [Generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)                       |
| Title link: descriptive and concise, main phrase first, a few useful words, site name at the end after a delimiter, distinct on every page. About 50 to 60 characters so it is rarely cut off. | [Title links](https://developers.google.com/search/docs/appearance/title-link)                                             |
| Keep a year in a title only if it matches the visible date, or leave it out. A stale year in a title can be replaced by the visible one.                                                       | Same page                                                                                                                  |
| Meta description: unique, a specific summary of the page, about 140 to 155 characters, a reason to click, no keyword list.                                                                     | [Snippets and meta descriptions](https://developers.google.com/search/docs/appearance/snippet)                             |
| Keep answers visible in the page text (no important text hidden in tabs), so a snippet and "read more" deep links can use it. Our FAQ blocks are open text.                                    | Same page                                                                                                                  |
| Put a standalone answer first (the "quick answer"), then headings, tables and an FAQ. Clear headings help people and the AI features that quote pages.                                         | [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)                           |
| Internal links between related guides and to the landing page that fits, with plain descriptive link text.                                                                                     | [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies) (hierarchy over doorway pages)         |
| Article structured data: no property is required; `headline`, `dateModified` and `author` should match the visible page. `dateModified` changes only when facts were rechecked.                | [Article structured data](https://developers.google.com/search/docs/appearance/structured-data/article)                    |
| Technical basics: indexed, snippet-eligible, crawlable text. Judge success by qualified enquiries, not by AI mentions.                                                                         | [AI features](https://developers.google.com/search/docs/appearance/ai-features)                                            |

## Avoid

| Rule                                                                                                                                                                                                                                                                     | Source                                                                                                                                                               |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Many pages for query variations that say the same thing ("scaled content abuse"). One excellent guide beats three thin ones; every new guide needs its own intent and its own facts.                                                                                     | [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies); [AI features](https://developers.google.com/search/docs/appearance/ai-features) |
| City or country pages without real local information (doorway pages).                                                                                                                                                                                                    | [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)                                                                                  |
| Keyword stuffing: repeated phrases, lists of cities or countries with no purpose.                                                                                                                                                                                        | Same page                                                                                                                                                            |
| Rewriting or re-dating a page just to look fresh; padding to a word count.                                                                                                                                                                                               | [People-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)                                                              |
| Summarising other sites without adding anything.                                                                                                                                                                                                                         | Same page                                                                                                                                                            |
| Promising answers that do not exist (immigration, legal or financial outcomes). Send readers to the official source.                                                                                                                                                     | Same page                                                                                                                                                            |
| "AI optimisation" tricks: no `llms.txt`, special markup, content chunking or inauthentic brand mentions are needed. Ordinary good SEO is the AI-features strategy.                                                                                                       | [AI features](https://developers.google.com/search/docs/appearance/ai-features)                                                                                      |
| Third-party sponsored content on our domain written to borrow its ranking (site reputation abuse). We publish no such content.                                                                                                                                           | [Spam policies](https://developers.google.com/search/docs/essentials/spam-policies)                                                                                  |
| Relying on FAQ rich results. Google stopped showing them on 7 May 2026 and removed the documentation on 15 June 2026. We keep FAQs because readers ask those questions and the answers can be quoted; the existing FAQPage markup is harmless but brings no rich result. | [FAQPage page](https://developers.google.com/search/docs/appearance/structured-data/faqpage)                                                                         |

## Business rules that sit on top (from the owner's documents)

- Prices only as published on the site, with CAD, tax, autopay discount and province.
  Sources: `docs/LAUNCH_PLANS.md`, `docs/OPEN_INPUTS.md`, live pages.
- Canadian Plans is an authorised reseller (pre-arrival) and sales agent (internet,
  bring-your-own-phone mobile), never "the carrier".
- Nothing is paid on the website; Canadian Plans charges no SIM, activation or shipping fee;
  the provider bills after activation.
- No invented statistics, quotes, reviews, customer counts or people.

## What currently ranks (observed 2 Dec 2026)

For "best SIM card for international students Canada before arrival" the results are
university pages (SFU, West Vancouver Schools), student-services portals (student.com, IDP),
and pre-arrival sellers (PhoneBox, CanadianSIM, SIM for Canada, Abroad Cube). Most are
seller pages with 2024 to 2025 prices. For "keep Indian number in Canada OTP" the results are
carrier blogs (Vi, Airtel), Public Mobile and Koodo community threads, and reseller posts; none gives
a clear, sourced order of steps. For "port a number to Canada from abroad" the results are VoIP and
business-porting guides and one settlement blog saying foreign numbers cannot be ported to
Canadian carriers. The gaps we fill: eligibility by immigration status, honest limits (what
cannot be done), the order of first-week steps, and facts tied to a named official source.

## Review notes, 3 December 2026

- **Site name in titles.** `documentTitle` (`apps/site-1/src/lib/page-metadata.ts`) adds
  " | Canadian Plans" only when the result stays within 60 characters, so guide titles of 50
  to 60 characters show without the site name. That is acceptable under Google's title-link
  guidance (the site name is recommended, not required), and the brief asked for 50 to 60
  characters. Changing the title code is outside guide content and was not done.
- **India results not observed.** The search tool used here returns US results only, so what
  ranks for these queries in India was not observed. Check it with Search Console or a
  browser set to India once the guides are indexed.
- **Forums and real questions.** Reddit threads did not come up in the search tool. Carrier
  community forums (Koodo, Public Mobile, Bell, Fido) and university international-office
  warnings did, and they added: scam callers also pose as the CBSA, RCMP, tax agency or the
  student's university; number transfers fail on name or account-number mismatches and
  unanswered confirmation texts; customers who left Canada report final bills, refunds and
  collections they could not handle from abroad. These were added to the new guides as
  reported experience, not as rules.
- **Pages that blocked automated reading** (crtc.gc.ca, some rogers.com support pages): facts
  from them are worded with a pointer to check the current page.
