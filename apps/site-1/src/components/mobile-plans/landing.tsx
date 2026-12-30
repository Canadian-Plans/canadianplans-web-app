import { CpButton, CpFaqAccordion } from '@canadian-plans/ui/canadian-plans';
import { finalFrameHeroes } from '@content/final-frame-heroes';
import { landingChrome } from '@content/landing-kit';
import { mobileLandingPage as page, mobilePlanCards } from '@content/mobile-plans-landing';
import { finalSiteFooter, siteChrome } from '@content/site-chrome';
import { LandingStickyCta } from '@/components/landing-kit/sticky';
import { Footer } from '@/components/shared/chrome';
import { FinalFrameHero } from '@/components/shared/final-frame-hero';
import { SiteHeader } from '@/components/shared/site-header';
import { buildLandingSchema, serializeLandingSchema } from '@/lib/landing-schema';
import { siteBaseUrl } from '@/lib/seo';
import { finalArtwork } from '@content/final-artwork';
import { FinalArt } from '@/components/shared/final-art';

function MobileSectionHead({
  id,
  eyebrow,
  title,
  lead,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <header className="cp-mobile-frame-heading">
      <p className="cp-mobile-frame-eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      <p>{lead}</p>
    </header>
  );
}

function MobilePricing() {
  const p = page.plans;
  return (
    <section id="plans" className="cp-mobile-frame-section" aria-labelledby="mobile-plans-heading">
      <div className="cp-figma-container cp-mobile-frame-stack">
        <MobileSectionHead
          id="mobile-plans-heading"
          eyebrow={p.eyebrow}
          title={p.title}
          lead={p.lead}
        />
        <ul className="cp-mobile-frame-cards">
          {mobilePlanCards.map((plan) => (
            <li key={plan.id} className="cp-mobile-frame-card" data-featured={plan.featured}>
              <p className="cp-mobile-frame-label">{plan.brand}</p>
              <h3>{plan.title}</h3>
              <p className="cp-mobile-frame-price">
                {plan.price} <span>{p.monthly}</span>
              </p>
              <p className="cp-mobile-frame-fine">{plan.paymentNote}</p>
              <p className="cp-mobile-frame-fine">{plan.summary}</p>
              <div className="cp-mobile-frame-benefits">
                <p>{p.included}</p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span aria-hidden="true">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="cp-mobile-frame-disclosure">{plan.dataTerms}</p>
              <CpButton asChild scale="large" tone={plan.featured ? 'primary' : 'white'}>
                <a href={plan.href} aria-label={`${p.action}: ${plan.title}`}>
                  {p.action}
                </a>
              </CpButton>
              <p className="cp-mobile-frame-card-foot">{p.payment}</p>
            </li>
          ))}
        </ul>
        <p className="cp-mobile-frame-note">{p.note}</p>
        <aside className="cp-mobile-frame-multiline">
          <h3>{p.multiLine.title}</h3>
          <p>{p.multiLine.detail}</p>
        </aside>
      </div>
    </section>
  );
}

function MobileComparison() {
  const c = page.comparison;
  return (
    <section
      id="compare"
      className="cp-mobile-frame-section"
      aria-labelledby="mobile-compare-heading"
    >
      <div className="cp-figma-container cp-mobile-frame-stack">
        <MobileSectionHead
          id="mobile-compare-heading"
          eyebrow={c.eyebrow}
          title={c.title}
          lead={c.lead}
        />
        <div
          className="cp-mobile-frame-table-wrap"
          role="region"
          aria-label={c.caption}
          tabIndex={0}
        >
          <table className="cp-mobile-frame-table" aria-describedby="mobile-compare-note">
            <caption className="sr-only">{c.caption}</caption>
            <thead>
              <tr>
                {c.columns.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((value, index) => (
                    <td key={c.columns[index + 1]}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="cp-mobile-frame-note" id="mobile-compare-note">
          {c.note}
        </p>
      </div>
    </section>
  );
}

function MobileSimChoices() {
  const s = page.sim;
  return (
    <section id="esim" className="cp-mobile-frame-section" aria-labelledby="mobile-sim-heading">
      <div className="cp-figma-container cp-mobile-frame-stack">
        <MobileSectionHead
          id="mobile-sim-heading"
          eyebrow={s.eyebrow}
          title={s.title}
          lead={s.lead}
        />
        <div className="cp-mobile-frame-sim-options">
          <article id="showcase-compatibility">
            <h3>{s.esim.title}</h3>
            <p>{s.esim.body}</p>
            <a href={s.esim.action.href}>{s.esim.action.label}</a>
          </article>
          <article>
            <h3>{s.physical.title}</h3>
            <p>{s.physical.body}</p>
            <strong>{s.physical.note}</strong>
          </article>
        </div>
      </div>
    </section>
  );
}

function MobileSwitching() {
  const s = page.switching;
  return (
    <section
      id="how-it-works"
      className="cp-mobile-frame-section cp-mobile-frame-how"
      aria-labelledby="mobile-how-heading"
    >
      <div className="cp-figma-container cp-mobile-frame-stack">
        <header>
          <h2 id="mobile-how-heading">{s.title}</h2>
          <p>{s.lead}</p>
          <div className="cp-mobile-frame-actions">
            {s.actions.map((action, index) => (
              <CpButton key={action.href} asChild tone={index === 0 ? 'primary' : 'outline-brand'}>
                <a href={action.href}>{action.label}</a>
              </CpButton>
            ))}
          </div>
        </header>
        <div className="cp-mobile-frame-switching">
          <ol>
            {s.steps.map((step, index) => (
              <li key={step.title}>
                <span className="cp-mobile-frame-step" aria-hidden="true">
                  <span>{s.stepLabel}</span>
                  <strong>{index + 1}</strong>
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="cp-mobile-frame-switch-photo cp-final-art-slot" aria-hidden="true">
            <FinalArt asset={finalArtwork.advisorDesk} />
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileFaq() {
  const f = page.faqIntro;
  return (
    <section id="faq" className="cp-mobile-frame-section" aria-labelledby="mobile-faq-heading">
      <div className="cp-figma-container cp-mobile-frame-faq">
        <div className="cp-mobile-frame-faq-intro">
          <p className="cp-mobile-frame-eyebrow">{f.eyebrow}</p>
          <h2 id="mobile-faq-heading">
            {f.title[0]}
            <br />
            {f.title[1]}
          </h2>
          <p>
            {f.lead} {f.creditCheckGuide.prompt}{' '}
            <a href={f.creditCheckGuide.href} className="underline">
              {f.creditCheckGuide.label}
            </a>
            .
          </p>
          <div className="cp-mobile-frame-faq-help">
            <h3>{f.helpTitle}</h3>
            <p>{f.helpBody}</p>
            <CpButton asChild>
              <a href={f.action.href}>{f.action.label}</a>
            </CpButton>
          </div>
        </div>
        <CpFaqAccordion
          items={page.faq}
          name="mobile-plans-faq"
          defaultOpenId={page.faq[0]?.id}
          symbols={f.symbols}
        />
      </div>
    </section>
  );
}

function MobileFinalCallout() {
  const f = page.final;
  return (
    <section
      className="cp-figma-container cp-mobile-frame-closing"
      aria-labelledby="mobile-cta-heading"
    >
      <div className="cp-mobile-frame-final-box">
        <header>
          <p className="cp-mobile-frame-eyebrow">{f.eyebrow}</p>
          <h2 id="mobile-cta-heading">
            {f.title[0]}
            <br />
            {f.title[1]}
          </h2>
          <p>{f.subtitle}</p>
        </header>
        <div className="cp-mobile-frame-actions">
          <CpButton asChild tone="white">
            <a href={f.primary.href}>
              {f.primary.label}
              <span aria-hidden="true">→</span>
            </a>
          </CpButton>
          <CpButton asChild tone="outline-inverse">
            <a href={f.secondary.href}>
              {f.secondary.label}
              <span aria-hidden="true">→</span>
            </a>
          </CpButton>
        </div>
      </div>
    </section>
  );
}

/** The complete Mobile Plans frame, using the live order links and shared storefront chrome. */
export function MobileLanding() {
  const hero = finalFrameHeroes[page.path]!;
  const schema = buildLandingSchema(siteBaseUrl(), page.breadcrumb, page.faq);
  return (
    <>
      <a href={`#${page.mainId}`} className="cp-lp-skip">
        {landingChrome.skip}
      </a>
      <SiteHeader content={siteChrome} planHref={hero.primary.href} />
      <main id={page.mainId} className="cp-mobile-frame" tabIndex={-1}>
        <script
          id="mobile-plans-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeLandingSchema(schema) }}
        />
        <FinalFrameHero copy={hero} artwork={finalArtwork.mobile5g} />
        <MobilePricing />
        <MobileComparison />
        <MobileSimChoices />
        <MobileSwitching />
        <MobileFaq />
        <MobileFinalCallout />
      </main>
      <LandingStickyCta {...page.sticky} />
      <Footer brand={siteChrome.brand} content={finalSiteFooter} brandHref="/" />
    </>
  );
}
