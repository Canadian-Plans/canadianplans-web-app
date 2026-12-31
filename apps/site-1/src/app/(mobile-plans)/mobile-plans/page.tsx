import { pageMetadata } from '@/lib/page-metadata';
import { publicRobots } from '@/lib/seo';
import type { Metadata } from 'next';
import { mobileLandingPage as page } from '@content/mobile-plans-landing';
import { MobileLanding } from '@/components/mobile-plans/landing';

export const metadata: Metadata = pageMetadata(page.path, {
  title: page.title,
  description: page.description,
  robots: publicRobots(page.path),
});

export default function MobilePlansPage() {
  return <MobileLanding />;
}
