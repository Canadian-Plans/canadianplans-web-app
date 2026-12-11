'use client';

import { useState } from 'react';
import type { ChromeContent } from '@content/components';
import { componentAssets } from '@content/components';
import { Navigation } from './component-lab-client';

/**
 * Shared storefront navigation: the Final Degsin site header on every page. The old
 * utility bar and promo strip are retired; support links live in the footer and menu.
 */
export function SiteHeader({
  content,
  planHref,
  chatHref = content.contact.href,
}: {
  content: ChromeContent;
  planHref: string;
  /** Where the mobile chat button goes; the contact page points it at its own options. */
  chatHref?: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="cp-site-header" data-final-frame>
      <Navigation
        content={content}
        assets={componentAssets}
        brandHref="/"
        compactDesktop
        menuOpen={menuOpen}
        onMenuOpenChange={setMenuOpen}
        onAction={() => {
          setMenuOpen(false);
          window.location.assign(planHref);
        }}
        onContact={() => window.location.assign(chatHref)}
      />
    </div>
  );
}
