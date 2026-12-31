import type { Metadata } from 'next';
import { finalSiteFooter, siteChrome } from '@content/site-chrome';
import { fromIndiaLanding } from '@content/landing/from-india';
import { Footer } from '@/components/shared/chrome';
import { SiteHeader } from '@/components/shared/site-header';
import { componentAssets } from '@content/components';
import { FromIndiaFinal } from '@/components/landing/from-india-final';
import { pageMetadata } from '@/lib/page-metadata';
import { publicRobots } from '@/lib/seo';
import '../../../landing-kit.css';
import '../../../(pre-arrival)/pre-arrival-sim/final-frame.css';
import './final-frame.css';

const siteFooterBrand = 'Canadian Plans';
const page = fromIndiaLanding;

export const metadata: Metadata = pageMetadata(page.path, {
  title: page.title,
  description: page.description,
  robots: publicRobots('/pre-arrival-sim/from-india'),
});

export default function FromIndiaPage() {
  return (
    <>
      <a className="cp-arrival-skip" href={`#${page.mainId}`}>
        {page.skip}
      </a>
      <SiteHeader planHref="#plans" content={siteChrome} />
      <FromIndiaFinal />
      <Footer
        brand={siteFooterBrand}
        content={finalSiteFooter}
        assets={componentAssets}
        brandHref="/"
      />
    </>
  );
}
