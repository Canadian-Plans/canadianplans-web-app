'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import type { ChromeContent } from '@content/components';
import { componentAssets } from '@content/components';
import { Navigation } from './component-lab-client';
import { PromoStrip, UtilityBar } from './chrome';

const finalFramePaths = new Set([
  '/',
  '/pre-arrival-sim',
  '/pre-arrival-sim/plans',
  '/home-internet',
  '/mobile-plans',
  '/business-internet',
  '/guides',
  '/pre-arrival-sim/students',
  '/pre-arrival-sim/from-india',
]);

/**
 * Shared storefront navigation, with each page’s existing support and promo links.
 */
export function SiteHeader({
  content,
  planHref,
  chatHref = content.contact.href,
  promo = true,
}: {
  content: ChromeContent;
  planHref: string;
  /** Where the mobile chat button goes; the contact page points it at its own options. */
  chatHref?: string;
  /** The home page has no promo strip (final homepage design, 16 October 2026). */
  promo?: boolean;
}) {
  const path = usePathname();
  const finalFrame = finalFramePaths.has(path) || path.startsWith('/guides/');
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="cp-site-header" data-final-frame={finalFrame || undefined}>
      <Navigation
        content={content}
        assets={componentAssets}
        brandHref="/"
        compactDesktop={finalFrame}
        menuOpen={menuOpen}
        onMenuOpenChange={setMenuOpen}
        onAction={() => {
          setMenuOpen(false);
          window.location.assign(planHref);
        }}
        onContact={() => window.location.assign(chatHref)}
      />
      {finalFrame ? null : (
        <>
          <UtilityBar content={content} assets={componentAssets} planHref={planHref} />
          {promo ? <PromoStrip content={content} /> : null}
        </>
      )}
    </div>
  );
}
