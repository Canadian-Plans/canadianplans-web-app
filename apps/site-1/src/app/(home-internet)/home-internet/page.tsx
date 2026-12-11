import { pageMetadata } from '@/lib/page-metadata';
import { publicRobots } from '@/lib/seo';
import type { Metadata } from 'next';
import { internetLandingPage as page } from '@content/home-internet-landing';
import { HomeInternetOverview } from '@/components/home-internet/overview';
import './overview.css';

export const metadata: Metadata = pageMetadata(page.path, {
  title: page.title,
  description: page.description,
  robots: publicRobots(page.path),
});

export default function HomeInternetPage() {
  return <HomeInternetOverview />;
}
