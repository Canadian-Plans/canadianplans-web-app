import { CpButton, CpFaqAccordion } from '@canadian-plans/ui/canadian-plans';
import { finalFrameHeroes } from '@content/final-frame-heroes';
import { finalHomeInternet as content } from '@content/home-internet-final';
import { internetLandingPage, internetLandingShared } from '@content/home-internet-landing';
import { finalSiteFooter, siteChrome } from '@content/site-chrome';
import { SectionHead } from '@/components/landing-kit/landing';
import { LandingStickyCta } from '@/components/landing-kit/sticky';
import { Footer } from '@/components/shared/chrome';
import { FinalFrameHero } from '@/components/shared/final-frame-hero';
import { SiteHeader } from '@/components/shared/site-header';
import { buildLandingSchema, serializeLandingSchema } from '@/lib/landing-schema';
import { siteBaseUrl } from '@/lib/seo';
import { finalArtwork, finalIcons } from '@content/final-artwork';
import type { FinalArtworkAsset } from '@content/final-artwork';
import type { LandingFaq } from '@content/landing-kit';
import { FinalArt, FinalIcon } from '@/components/shared/final-art';

const hero = finalFrameHeroes[internetLandingPage.path];

export function HomeInternetOverview() {
  if (!hero) throw new Error('Missing Home Internet final hero content');
  const schema = buildLandingSchema(
    siteBaseUrl(),
    internetLandingPage.breadcrumb,
    content.faq.items,
  );

  return (
    <>
      <a href={`#${internetLandingShared.mainId}`} className="cp-lp-skip">
        {internetLandingShared.skip}
      </a>
      <SiteHeader content={siteChrome} planHref={hero.primary.href} />
      <main id={internetLandingShared.mainId} tabIndex={-1} className="cp-hi-overview">
        <script
          id="home-internet-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeLandingSchema(schema) }}
        />
        <FinalFrameHero copy={hero} artwork={finalArtwork.homeInternet} />
        <ProvinceDirectory />
        <SpeedGuide />
        <Included />
        <Installation />
        <MovingDay />
        <MovingChecklist />
        <InternetAndTv />
        <HomeInternetFaq />
        <FinalCallout />
      </main>
      <LandingStickyCta
        title={internetLandingPage.sticky.title}
        detail={internetLandingPage.sticky.detail}
        button={internetLandingShared.stickyButton}
      />
      <Footer brand={siteChrome.brand} content={finalSiteFooter} brandHref="/" />
    </>
  );
}

function Artwork({ asset }: { asset: FinalArtworkAsset }) {
  return <FinalArt asset={asset} />;
}

function ProvinceDirectory() {
  const provinces = content.provinces;
  return (
    <section id="plans" className="cp-hi-section cp-hi-provinces" aria-labelledby="plans-title">
      <div className="cp-figma-container cp-hi-flow">
        <SectionHead id="plans" align="center" {...provinces} />
        <div className="cp-hi-map">
          <div className="cp-hi-map-visual cp-final-art-slot">
            <FinalArt
              asset={provinces.mapArtwork}
              decorative={false}
              sizes="(max-width: 768px) 100vw, 832px"
            />
          </div>
          <div className="cp-hi-map-sidebar">
            <div className="cp-hi-map-card">
              <p>{provinces.mapTitle}</p>
              <h3>{provinces.mapHeading}</h3>
              <span>{provinces.mapHelp}</span>
            </div>
            <ul className="cp-hi-map-legend">
              <li>{provinces.available}</li>
              <li>{provinces.unavailable}</li>
            </ul>
          </div>
        </div>
        <nav aria-label={provinces.mapTitle}>
          <ul className="cp-hi-province-links">
            {provinces.links.map((province) => (
              <li key={province.href}>
                <a href={province.href}>
                  <strong>{province.label}</strong>
                  <span>
                    {provinces.actionLabel} <span aria-hidden="true">→</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

export function SpeedGuide() {
  const speeds = content.speeds;
  return (
    <section id="speed" className="cp-hi-section cp-hi-speed" aria-labelledby="speed-title">
      <div className="cp-figma-container cp-hi-flow">
        <SectionHead id="speed" align="center" {...speeds} />
        <ul className="cp-hi-trio">
          {speeds.cards.map((tier) => {
            const featured = 'featured' in tier && tier.featured;
            return (
              <li
                className="cp-hi-speed-card"
                data-featured={featured || undefined}
                key={tier.title}
              >
                <div className="cp-hi-speed-top">
                  <span aria-hidden="true">
                    <FinalIcon asset={tier.icon} />
                  </span>
                  {featured ? <strong>{speeds.featuredLabel}</strong> : null}
                </div>
                <div className="cp-hi-speed-audience">
                  <h3>{tier.title}</h3>
                  <p>{tier.audience}</p>
                </div>
                <div className="cp-hi-speed-suggestion">
                  <p>{speeds.speedLabel}</p>
                  <strong>{tier.speed}</strong>
                </div>
                <ul className="cp-hi-speed-uses">
                  {tier.uses.map((use) => (
                    <li key={use}>
                      <span aria-hidden="true">✓</span>
                      {use}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <div className="cp-hi-speed-note">
          <p>
            <span aria-hidden="true">
              <FinalIcon asset={finalIcons.chat} />
            </span>
            {speeds.note}
          </p>
          <a href={speeds.guide.href}>
            {speeds.guide.label}
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Included() {
  const included = content.included;
  return (
    <section
      id="included"
      className="cp-hi-section cp-hi-included"
      aria-labelledby="included-title"
    >
      <div className="cp-figma-container cp-hi-flow">
        <SectionHead id="included" align="center" {...included} />
        <ul className="cp-hi-trio">
          {included.cards.map((card) => (
            <li className="cp-hi-included-card" key={card.title}>
              <div className="cp-hi-included-art cp-final-art-slot" aria-hidden="true">
                <Artwork asset={card.artwork} />
              </div>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** `primary` replaces "Choose a province" where the page already is one province. */
export function Installation({
  primary,
}: { primary?: { readonly label: string; readonly href: string } } = {}) {
  const installation = {
    ...content.installation,
    primary: primary ?? content.installation.primary,
  };
  return (
    <section
      id="how-it-works"
      className="cp-hi-section cp-hi-installation"
      aria-labelledby="home-internet-install-title"
    >
      <div className="cp-figma-container cp-hi-flow">
        <div className="cp-hi-install-head">
          <h2 id="home-internet-install-title" className="cp-hi-display">
            {installation.title}
          </h2>
          <p>{installation.lead}</p>
          <div className="cp-hi-actions">
            <CpButton asChild>
              <a href={installation.primary.href}>{installation.primary.label}</a>
            </CpButton>
            <CpButton asChild tone="outline-brand">
              <a href={installation.secondary.href}>{installation.secondary.label}</a>
            </CpButton>
          </div>
        </div>
        <div className="cp-hi-install-grid">
          <ol className="cp-hi-install-steps">
            {installation.steps.map((step, index) => (
              <li key={step.title}>
                <div aria-hidden="true">
                  <span>{installation.stepLabel}</span>
                  <strong>{index + 1}</strong>
                </div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="cp-hi-photo cp-hi-install-photo cp-final-art-slot" aria-hidden="true">
            <Artwork asset={installation.artwork} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function MovingDay({
  action,
}: { action?: { readonly label: string; readonly href: string } } = {}) {
  const moveIn = { ...content.moveIn, action: action ?? content.moveIn.action };
  return (
    <section
      id="showcase-move-in"
      className="cp-hi-section"
      aria-labelledby="home-internet-moving-title"
    >
      <div className="cp-figma-container cp-hi-move-grid">
        <div className="cp-hi-photo cp-hi-move-photo cp-final-art-slot" aria-hidden="true">
          <Artwork asset={moveIn.artwork} />
        </div>
        <div className="cp-hi-move-copy">
          <p className="cp-hi-eyebrow">{moveIn.eyebrow}</p>
          <h2 id="home-internet-moving-title" className="cp-hi-display">
            {moveIn.title}
          </h2>
          <p>{moveIn.body}</p>
          <CpButton asChild>
            <a href={moveIn.action.href}>{moveIn.action.label}</a>
          </CpButton>
        </div>
      </div>
    </section>
  );
}

export function MovingChecklist() {
  const checklist = content.checklist;
  return (
    <section id="who" className="cp-hi-section cp-hi-checklist" aria-labelledby="who-title">
      <div className="cp-figma-container cp-hi-flow">
        <SectionHead id="who" align="center" {...checklist} />
        <ul className="cp-hi-trio">
          {checklist.cards.map((card) => (
            <li className="cp-hi-checklist-card" key={card.title}>
              <p className="cp-hi-eyebrow">{card.eyebrow}</p>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function InternetAndTv() {
  const tv = content.tv;
  return (
    <section id="tv" className="cp-hi-section" aria-labelledby="tv-title">
      <div className="cp-figma-container cp-hi-tv">
        <div className="cp-hi-tv-art cp-final-art-slot" aria-hidden="true">
          <Artwork asset={content.heroArtwork} />
        </div>
        <div className="cp-hi-tv-copy">
          <p className="cp-hi-eyebrow">{tv.eyebrow}</p>
          <h2 id="tv-title" className="cp-hi-display">
            {tv.title}
          </h2>
          <p>{tv.body}</p>
          <ul>
            {tv.benefits.map((benefit) => (
              <li key={benefit}>
                <span aria-hidden="true">✓</span>
                {benefit}
              </li>
            ))}
          </ul>
          <CpButton asChild tone="amber">
            <a href={tv.action.href}>
              {tv.action.label}
              <span aria-hidden="true">→</span>
            </a>
          </CpButton>
        </div>
      </div>
    </section>
  );
}

export function HomeInternetFaq({
  items = content.faq.items,
  defaultOpenId = 'availability',
  name = 'home-internet-faq',
}: {
  items?: readonly LandingFaq[];
  defaultOpenId?: string;
  name?: string;
} = {}) {
  const faq = content.faq;
  return (
    <section id="faq" className="cp-hi-section" aria-labelledby="home-internet-faq-title">
      <div className="cp-figma-container cp-hi-faq">
        <div className="cp-hi-faq-copy">
          <p className="cp-hi-eyebrow">{faq.eyebrow}</p>
          <h2 id="home-internet-faq-title" className="cp-hi-display">
            {faq.title}
          </h2>
          <p>{faq.lead}</p>
          <div className="cp-hi-faq-help">
            <strong>{faq.supportTitle}</strong>
            <p>{faq.supportBody}</p>
            <CpButton asChild>
              <a href={faq.action.href}>{faq.action.label}</a>
            </CpButton>
          </div>
        </div>
        <CpFaqAccordion
          items={items}
          name={name}
          defaultOpenId={defaultOpenId}
          symbols={{ expand: '+', collapse: '×' }}
        />
      </div>
    </section>
  );
}

export function FinalCallout({
  final = content.final,
}: {
  final?: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly primary: { readonly label: string; readonly href: string };
    readonly secondary: { readonly label: string; readonly href: string };
  };
} = {}) {
  return (
    <section className="cp-hi-final" aria-labelledby="home-internet-final-title">
      <div className="cp-figma-container cp-final-frame-callout">
        <div className="cp-hi-final-copy">
          <p className="cp-hi-eyebrow">{final.eyebrow}</p>
          <h2 id="home-internet-final-title">{final.title}</h2>
          <p>{final.subtitle}</p>
        </div>
        <div>
          <CpButton asChild tone="white">
            <a href={final.primary.href}>
              {final.primary.label}
              <span aria-hidden="true">→</span>
            </a>
          </CpButton>
          <CpButton asChild tone="outline-inverse">
            <a href={final.secondary.href}>
              {final.secondary.label}
              <span aria-hidden="true">→</span>
            </a>
          </CpButton>
        </div>
      </div>
    </section>
  );
}
