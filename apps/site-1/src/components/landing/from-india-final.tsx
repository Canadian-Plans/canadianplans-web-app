import { CpBreadcrumb, CpButton, CpFaqAccordion } from '@canadian-plans/ui/canadian-plans';
import { finalFrameHeroes } from '@content/final-frame-heroes';
import { fromIndiaLanding as copy } from '@content/landing/from-india';
import { FinalPreArrivalPlans } from '@/components/pre-arrival/final-plans';
import { FinalFrameHero } from '@/components/shared/final-frame-hero';
import { buildLandingSchema, serializeLandingSchema } from '@/lib/landing-schema';
import { siteBaseUrl } from '@/lib/seo';
import { FinalAudienceSteps } from './final-audience-steps';
import { finalArtwork } from '@content/final-artwork';
import { FinalArt } from '@/components/shared/final-art';

export function FromIndiaFinal() {
  const hero = finalFrameHeroes[copy.path];
  if (!hero) throw new Error('Missing From India hero content');
  const schema = buildLandingSchema(siteBaseUrl(), copy.breadcrumb.items, copy.faq.items);
  return (
    <main id={copy.mainId} tabIndex={-1} className="cp-india-final cp-arrival-final-frame">
      <script
        id="landing-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeLandingSchema(schema) }}
      />
      <div className="cp-figma-container cp-india-breadcrumb">
        <CpBreadcrumb {...copy.breadcrumb} />
      </div>
      <FinalFrameHero copy={hero} artwork={finalArtwork.travellerTall} />
      <FinalPreArrivalPlans
        content={copy.plans}
        afterLinks={
          <a className="cp-arrival-link" href={copy.plans.students.href}>
            {copy.plans.students.label}
          </a>
        }
      />
      <FinalAudienceSteps copy={copy.steps} />
      <WhyOrderBeforeFlying />
      <PhoneCompatibility />
      <IndiaFaq />
      <FinalAction />
    </main>
  );
}

function WhyOrderBeforeFlying() {
  const { eyebrow, title, lead, cards, action, note } = copy.why;
  return (
    <section id="guide" className="cp-india-why" aria-labelledby="india-why-title">
      <div className="cp-figma-container">
        <header>
          <p className="cp-india-kicker">{eyebrow}</p>
          <h2 id="india-why-title">{title}</h2>
          <p>{lead}</p>
        </header>
        <div className="cp-india-why-grid">
          <div className="cp-india-why-photo cp-final-art-slot" aria-hidden="true">
            <FinalArt asset={finalArtwork.callHomeWide} />
          </div>
          <div className="cp-india-why-cards">
            {cards.map(({ label, title, points }) => (
              <article key={title}>
                <p>{label}</p>
                <h3>{title}</h3>
                <ul>
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <CpButton asChild>
                  <a href={action.href}>{action.label}</a>
                </CpButton>
              </article>
            ))}
          </div>
        </div>
        <p className="cp-arrival-note">{note}</p>
      </div>
    </section>
  );
}

function PhoneCompatibility() {
  const { eyebrow, title, body, action, guide } = copy.phone;
  return (
    <section
      id="compatibility"
      className="cp-india-compatibility"
      aria-labelledby="india-phone-title"
    >
      <div className="cp-figma-container">
        <div className="cp-india-phone-art cp-final-art-slot cp-final-art-inset" aria-hidden="true">
          <FinalArt asset={finalArtwork.wifiDevices} sizes="320px" />
        </div>
        <div className="cp-india-phone-copy">
          <p className="cp-india-kicker">{eyebrow}</p>
          <h2 id="india-phone-title">{title}</h2>
          <p>{body}</p>
          <CpButton asChild>
            <a href={action.href}>{action.label}</a>
          </CpButton>
          <a className="cp-india-text-link" href={guide.href}>
            {guide.label}
          </a>
        </div>
      </div>
    </section>
  );
}

function IndiaFaq() {
  const { intro, items } = copy.faq;
  return (
    <section id="faq" className="cp-india-faq" aria-labelledby="india-faq-title">
      <div className="cp-figma-container">
        <header className="cp-rd-faq-intro">
          <p className="cp-india-kicker">{intro.eyebrow}</p>
          <h2 id="india-faq-title">{intro.title}</h2>
          <p>{intro.description}</p>
          <div className="cp-rd-faq-help">
            <strong>{intro.helpTitle}</strong>
            <p>{intro.helpBody}</p>
            <CpButton asChild>
              <a href={intro.helpAction.href}>{intro.helpAction.label}</a>
            </CpButton>
          </div>
        </header>
        <CpFaqAccordion
          items={items}
          name="india-faq"
          defaultOpenIds={items.map(({ id }) => id)}
          symbols={intro.symbols}
        />
      </div>
    </section>
  );
}

function FinalAction() {
  const { eyebrow, title, subtitle, primary, secondary } = copy.final;
  return (
    <section
      className="cp-figma-container cp-arrival-final cp-india-action"
      aria-labelledby="india-action-title"
    >
      <div className="cp-final-frame-callout">
        <p className="cp-arrival-kicker">{eyebrow}</p>
        <h2 id="india-action-title">{title}</h2>
        <p>{subtitle}</p>
        <div>
          <CpButton asChild tone="white">
            <a href={primary.href}>
              {primary.label} <span aria-hidden="true">→</span>
            </a>
          </CpButton>
          <CpButton asChild tone="outline-inverse">
            <a href={secondary.href}>
              {secondary.label} <span aria-hidden="true">→</span>
            </a>
          </CpButton>
        </div>
      </div>
    </section>
  );
}
