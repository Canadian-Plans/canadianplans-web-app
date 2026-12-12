import { pageMetadata } from '@/lib/page-metadata';
import type { Metadata } from 'next';
import { CpButton } from '@canadian-plans/ui/canadian-plans';
import {
  businessAssets,
  businessChrome,
  businessCopy,
  businessFaq,
  businessQuoteContact,
} from '@content/business-internet';
import { categoryPages, redesignCategory } from '@content/category-redesign';
import { Footer } from '@/components/shared/chrome';
import { SiteHeader } from '@/components/shared/site-header';
import { finalSiteFooter } from '@content/site-chrome';
import { BusinessInternetSections } from '@/components/business-internet/sections';
import { BusinessQuoteForm } from '@/components/business-internet/quote-form';

export const metadata: Metadata = pageMetadata('/business-internet', {
  title: businessCopy.title,
  robots: { index: false, follow: false },
});

function BusinessQuoteLinks() {
  const { quote } = businessCopy;
  const { instructions, email, phone } = businessQuoteContact;
  return (
    <section
      id="quote"
      className="cp-figma-container cp-business-quote"
      aria-labelledby="business-quote-title"
    >
      <div className="cp-final-business-intro">
        <p className="cp-final-business-eyebrow">{quote.eyebrow}</p>
        <h2 id="business-quote-title">{quote.title}</h2>
        <p>{quote.description}</p>
      </div>
      <div className="cp-business-quote-form">
        <p>{instructions}</p>
        <div className="flex flex-wrap items-center gap-4">
          <CpButton asChild>
            <a href={email.href}>{email.label}</a>
          </CpButton>
          <CpButton asChild tone="outline-brand">
            <a href={phone.href}>{phone.label}</a>
          </CpButton>
        </div>
      </div>
    </section>
  );
}

export default function BusinessInternetPage() {
  const page = categoryPages.business;
  return (
    <>
      <a className="cp-business-skip" href={`#${page.mainId}`}>
        {businessCopy.skip}
      </a>
      <SiteHeader planHref={page.planHref} content={businessChrome} />
      <BusinessInternetSections
        category={redesignCategory('business')}
        page={page}
        faqItems={businessFaq}
        plans={
          process.env.VERCEL_ENV === 'production' ? <BusinessQuoteLinks /> : <BusinessQuoteForm />
        }
      />
      <Footer
        brand={businessChrome.brand}
        content={finalSiteFooter}
        assets={businessAssets}
        brandHref="/"
      />
    </>
  );
}
