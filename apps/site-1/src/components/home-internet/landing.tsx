import { CpBreadcrumb } from '@canadian-plans/ui/canadian-plans';
import type { InternetProvince } from '@content/home-internet';
import { finalArtwork } from '@content/final-artwork';
import type { FinalFrameHeroCopy } from '@content/final-frame-heroes';
import { internetLandingShared, internetProvincePlanCards } from '@content/home-internet-landing';
import type { LandingKitPage } from '@content/landing-kit';
import { finalSiteFooter, siteChrome } from '@content/site-chrome';
import { PlanCards, ProvincePlans } from '@/components/landing-kit/landing';
import { LandingStickyCta } from '@/components/landing-kit/sticky';
import { Footer } from '@/components/shared/chrome';
import { FinalFrameHero } from '@/components/shared/final-frame-hero';
import { SiteHeader } from '@/components/shared/site-header';
import { buildLandingSchema, serializeLandingSchema } from '@/lib/landing-schema';
import { siteBaseUrl } from '@/lib/seo';
import {
  FinalCallout,
  HomeInternetFaq,
  Included,
  Installation,
  InternetAndTv,
  MovingChecklist,
  MovingDay,
  SpeedGuide,
} from './overview';

/**
 * A province page in the final Home Internet design: the Figma hero, that province's
 * plans, then the same sections as /home-internet, with the province's FAQ and offer.
 */
export function InternetLanding({
  page,
  province,
}: {
  page: LandingKitPage;
  province: InternetProvince;
}) {
  const shared = internetLandingShared;
  const h = page.hero;
  const hero: FinalFrameHeroCopy = {
    eyebrow: h.eyebrow,
    title: h.title,
    description: h.lead,
    primary: h.primary,
    secondary: h.secondary,
    points: h.bullets.length ? h.bullets.slice(0, 3) : h.chips,
  };
  const schema = buildLandingSchema(siteBaseUrl(), page.breadcrumb, page.faq);
  const related = [...(page.moreLinks ? [page.moreLinks] : []), shared.related];

  return (
    <>
      <a href={`#${shared.mainId}`} className="cp-lp-skip">
        {shared.skip}
      </a>
      <SiteHeader planHref={h.primary.href} content={siteChrome} />
      <main id={shared.mainId} tabIndex={-1} className="cp-hi-overview cp-hi-province">
        <script
          id={`${shared.key}-schema`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeLandingSchema(schema) }}
        />
        <div className="cp-figma-container cp-hi-crumb">
          <CpBreadcrumb
            items={page.breadcrumb}
            label={shared.breadcrumbLabel}
            separator={shared.separator}
          />
        </div>
        <FinalFrameHero
          copy={hero}
          artwork={finalArtwork.homeInternet}
          badge={{ label: h.badge.top, price: `${h.badge.price}/mo`, note: page.plans.date }}
        />
        <ProvincePlans page={page}>
          <PlanCards cards={internetProvincePlanCards(province)} label={page.plans.cardsLabel} />
        </ProvincePlans>
        <SpeedGuide />
        <Included />
        <Installation primary={h.primary} />
        <MovingDay action={h.primary} />
        <MovingChecklist />
        <InternetAndTv />
        <HomeInternetFaq
          items={page.faq}
          defaultOpenId={page.faq[0]?.id ?? ''}
          name={`${shared.key}-faq`}
        />
        <section className="cp-hi-section cp-hi-related" aria-label={shared.related.title}>
          <div className="cp-figma-container cp-hi-related-groups">
            {related.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2>{group.title}</h2>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </section>
        <FinalCallout
          final={{
            eyebrow: h.eyebrow,
            title: page.final.title,
            subtitle: page.final.subtitle,
            primary: page.final.primary,
            secondary: shared.final.secondary,
          }}
        />
      </main>
      <LandingStickyCta
        title={page.sticky.title}
        detail={page.sticky.detail}
        button={shared.stickyButton}
      />
      <Footer brand={siteChrome.brand} content={finalSiteFooter} brandHref="/" />
    </>
  );
}
