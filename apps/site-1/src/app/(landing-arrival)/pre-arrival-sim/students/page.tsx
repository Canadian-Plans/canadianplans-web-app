import type { Metadata } from 'next';
import { finalSiteFooter, siteChrome } from '@content/site-chrome';
import { studentsLanding } from '@content/landing/students';
import { Footer } from '@/components/shared/chrome';
import { SiteHeader } from '@/components/shared/site-header';
import { componentAssets } from '@content/components';
import { FinalStudentsPage } from '@/components/landing/students/final-page';
import { pageMetadata } from '@/lib/page-metadata';
import { publicRobots } from '@/lib/seo';

const siteFooterBrand = 'Canadian Plans';
const page = studentsLanding;

export const metadata: Metadata = pageMetadata(page.path, {
  title: page.title,
  description: page.description,
  robots: publicRobots('/pre-arrival-sim/students'),
});

export default function StudentsPage() {
  return (
    <>
      <a className="cp-arrival-skip" href={`#${page.mainId}`}>
        {page.skip}
      </a>
      <SiteHeader planHref="#plans" content={siteChrome} />
      <FinalStudentsPage />
      <Footer
        brand={siteFooterBrand}
        content={finalSiteFooter}
        assets={componentAssets}
        brandHref="/"
      />
    </>
  );
}
