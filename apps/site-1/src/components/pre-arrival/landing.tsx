import { CpButton } from '@canadian-plans/ui/canadian-plans';
import { preArrivalFinal as copy, preArrivalFinalHero } from '@content/pre-arrival-final';
import {
  preArrivalLandingPage as page,
  preArrivalLandingShared as shared,
} from '@content/pre-arrival-landing';
import { finalSiteFooter, siteChrome } from '@content/site-chrome';
import { LandingFaqSection, SectionHead } from '@/components/landing-kit/landing';
import { LandingStickyCta } from '@/components/landing-kit/sticky';
import { Tick } from '@/components/landing-kit/plan-cards';
import { Footer } from '@/components/shared/chrome';
import { FinalFrameHero } from '@/components/shared/final-frame-hero';
import { SiteHeader } from '@/components/shared/site-header';
import { buildLandingSchema, serializeLandingSchema } from '@/lib/landing-schema';
import { siteBaseUrl } from '@/lib/seo';
import { FinalPreArrivalPlans } from './final-plans';
import { finalArtwork, finalIcons } from '@content/final-artwork';
import { FinalArt, FinalIcon } from '@/components/shared/final-art';

const audiencePhotos = [
  finalArtwork.audienceStudents,
  finalArtwork.audienceWorkers,
  finalArtwork.audienceNewResidents,
  finalArtwork.audienceVisitors,
];

function Included() {
  const { talk, international, hotspot, esim, usa, advisor, ...heading } = copy.included;
  return (
    <section id="included" className="cp-arrival-section" aria-labelledby="included-title">
      <div className="cp-figma-container cp-arrival-stack">
        <SectionHead id="included" {...heading} align="center" />
        <div className="cp-arrival-bento">
          <div className="cp-arrival-bento-row" data-row="main">
            <article className="cp-arrival-benefit" data-tile="talk">
              <div className="cp-arrival-tile-art cp-final-art-slot" aria-hidden="true">
                <FinalArt asset={finalArtwork.phoneTalk} sizes="320px" />
              </div>
              <span className="cp-arrival-kicker">{talk.label}</span>
              <h3>{talk.title}</h3>
              <p>{talk.body}</p>
            </article>
            <article className="cp-arrival-benefit" data-tile="international">
              <div className="cp-arrival-tile-art cp-final-art-slot" aria-hidden="true">
                <FinalArt
                  asset={finalArtwork.callHomeTall}
                  sizes="(max-width: 768px) 100vw, 380px"
                />
              </div>
              <span className="cp-arrival-kicker">{international.label}</span>
              <h3>{international.title}</h3>
              <strong>{international.subtitle}</strong>
              <p>{international.body}</p>
            </article>
            <article className="cp-arrival-benefit" data-tile="hotspot">
              <div className="cp-arrival-tile-art cp-final-art-slot" aria-hidden="true">
                <FinalArt asset={finalArtwork.phoneHotspot} sizes="222px" />
              </div>
              <span className="cp-arrival-kicker">{hotspot.label}</span>
              <h3>{hotspot.title}</h3>
              <p>{hotspot.body}</p>
            </article>
          </div>
          <div className="cp-arrival-bento-row" data-row="secondary">
            <article className="cp-arrival-benefit" data-tile="esim">
              <div className="cp-arrival-benefit-email">
                <span className="cp-arrival-benefit-icon" aria-hidden="true">
                  <FinalIcon asset={finalIcons.email} />
                </span>
                <div>
                  <h3>{esim.title}</h3>
                  <p>{esim.label}</p>
                </div>
              </div>
              <ul>
                {esim.points.map((point) => (
                  <li key={point}>
                    <Tick />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
            <article className="cp-arrival-benefit" data-tile="usa">
              <span className="cp-arrival-benefit-icon" aria-hidden="true">
                <FinalIcon asset={finalIcons.globe} />
              </span>
              <span className="cp-arrival-kicker">{usa.label}</span>
              <h3>{usa.title}</h3>
              <p>{usa.body}</p>
            </article>
            <article className="cp-arrival-benefit" data-tile="advisor">
              <span className="cp-arrival-advisors" aria-hidden="true">
                {advisor.initials.map((initial) => (
                  <span key={initial}>{initial}</span>
                ))}
              </span>
              <h3>{advisor.title}</h3>
              <p>{advisor.body}</p>
              <a href={advisor.action.href}>{advisor.action.label}</a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function How() {
  const { title, lead, actions, label, steps } = copy.how;
  return (
    <section
      id="how-it-works"
      className="cp-arrival-section cp-arrival-how"
      aria-labelledby="how-it-works-title"
    >
      <div className="cp-figma-container cp-arrival-stack">
        <header className="cp-arrival-how-head">
          <h2 id="how-it-works-title">{title}</h2>
          <p>{lead}</p>
          <div className="cp-arrival-actions">
            {actions.map((action, index) => (
              <CpButton asChild tone={index === 0 ? 'primary' : 'outline'} key={action.href}>
                <a href={action.href}>{action.label}</a>
              </CpButton>
            ))}
          </div>
        </header>
        <div className="cp-arrival-how-body">
          <ol>
            {steps.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden="true">
                  {label}
                  <strong>{index + 1}</strong>
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="cp-arrival-how-photo cp-final-art-slot" aria-hidden="true">
            <FinalArt asset={finalArtwork.advisorDesk} />
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneGuide() {
  const { guide } = copy.phone;
  return (
    <div className="cp-arrival-phone-guide">
      <header>
        <h3>{guide.title}</h3>
        <p>{guide.lead}</p>
      </header>
      <div className="cp-arrival-guide-phones">
        <div className="cp-arrival-guide-phone-group">
          <div className="cp-arrival-guide-phone" aria-hidden="true">
            <div className="cp-arrival-guide-screen">
              <span className="cp-arrival-dial-code">{guide.code}</span>
              <div className="cp-arrival-dial-keys">
                {guide.keys.map((key) => (
                  <span key={key}>{key}</span>
                ))}
              </div>
              <span className="cp-arrival-dial-call" />
            </div>
          </div>
          <p>
            <span aria-hidden="true">1</span>
            {guide.steps[0]}
          </p>
        </div>
        <div className="cp-arrival-guide-phone-group">
          <div className="cp-arrival-guide-phone" data-device-info aria-hidden="true">
            <div className="cp-arrival-guide-screen">
              <div className="cp-arrival-guide-sheet">
                <strong>{guide.device}</strong>
                <p>
                  {guide.eid}
                  <span>{guide.number}</span>
                </p>
                <div className="cp-arrival-guide-barcode" />
                {guide.examples.map((example) => (
                  <div key={example}>
                    <small>{example}</small>
                    <div className="cp-arrival-guide-barcode" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p>
            <span aria-hidden="true">2</span>
            {guide.steps[1]}
          </p>
        </div>
      </div>
      <p className="cp-arrival-guide-result">
        <Tick />
        {guide.result}
      </p>
    </div>
  );
}

function Compatibility() {
  const { eyebrow, title, lead, checks, action } = copy.phone;
  return (
    <section
      id="compatibility"
      className="cp-arrival-section"
      aria-labelledby="compatibility-title"
    >
      <div className="cp-figma-container cp-arrival-compatibility">
        <PhoneGuide />
        <div>
          <SectionHead id="compatibility" eyebrow={eyebrow} title={title} lead={lead} />
          <ul>
            {checks.map((check) => (
              <li key={check.title}>
                <span aria-hidden="true">
                  <FinalIcon asset={finalIcons[check.icon]} />
                </span>
                <div>
                  <h3>{check.title}</h3>
                  <p>{check.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <a className="cp-arrival-link" href={action.href}>
            {action.label} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const { items, action, note, ...heading } = copy.why;
  return (
    <section
      id="showcase-why-number"
      className="cp-arrival-section cp-arrival-why"
      aria-labelledby="why-book-title"
    >
      <div className="cp-figma-container cp-arrival-stack">
        <SectionHead id="why-book" {...heading} align="center" />
        <div className="cp-arrival-why-split">
          <div className="cp-arrival-why-photo cp-final-art-slot" aria-hidden="true">
            <FinalArt asset={finalArtwork.travellerFeature} />
          </div>
          <div className="cp-arrival-why-cards">
            {items.map((item) => (
              <article key={item.label}>
                <span>{item.label}</span>
                <h3>{item.title}</h3>
                <ul>
                  {item.points.map((point) => (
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

function Comparison() {
  const { eyebrow, title, lead, label, feature, columns, rows, yes, no, note } = copy.comparison;
  return (
    <section
      id="compare"
      className="cp-arrival-section cp-arrival-comparison"
      aria-labelledby="compare-title"
    >
      <div className="cp-figma-container cp-arrival-stack">
        <SectionHead id="compare" eyebrow={eyebrow} title={title} lead={lead} align="center" />
        <div className="cp-lp-table-wrap" role="region" aria-label={label} tabIndex={0}>
          <table className="cp-lp-table">
            <caption className="sr-only">{label}</caption>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">{feature}</span>
                </th>
                {columns.map((column) => (
                  <th scope="col" key={column}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((value, index) => (
                    <td key={columns[index]}>
                      {typeof value === 'boolean' ? (
                        <>
                          <span className="sr-only">{value ? yes : no}</span>
                          <span aria-hidden="true" data-check={value}>
                            {value ? '✓' : '×'}
                          </span>
                        </>
                      ) : (
                        value
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {note ? <p className="cp-arrival-note">{note}</p> : null}
      </div>
    </section>
  );
}

function Audience() {
  const { items, india, ...heading } = copy.audience;
  return (
    <section
      id="who"
      className="cp-arrival-section cp-arrival-audience"
      aria-labelledby="who-title"
    >
      <div className="cp-figma-container cp-arrival-stack">
        <SectionHead id="who" {...heading} align="center" />
        <ul>
          {items.map(({ title, body, action }, index) => (
            <li key={title}>
              <div className="cp-arrival-audience-photo cp-final-art-slot" aria-hidden="true">
                <FinalArt
                  asset={audiencePhotos[index] ?? finalArtwork.audienceVisitors}
                  sizes="(max-width: 768px) 100vw, 278px"
                />
              </div>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
                <a className="cp-arrival-link" href={action.href}>
                  {action.label} <span aria-hidden="true">→</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
        <a className="cp-arrival-link" href={india.href}>
          {india.label} <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

function Final() {
  const { eyebrow, title, subtitle, primary, secondary } = copy.final;
  return (
    <section
      className="cp-figma-container cp-arrival-final"
      aria-labelledby="pre-arrival-final-title"
    >
      <div className="cp-final-frame-callout">
        <span className="cp-arrival-kicker">{eyebrow}</span>
        <h2 id="pre-arrival-final-title">
          {title[0]} <br />
          {title[1]}
        </h2>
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

export function PreArrivalLanding() {
  const schema = buildLandingSchema(siteBaseUrl(), page.breadcrumb, copy.faq);
  return (
    <>
      <a className="cp-lp-skip" href={`#${shared.mainId}`}>
        {shared.skip}
      </a>
      <SiteHeader content={siteChrome} planHref="#plans" promo={false} />
      <main id={shared.mainId} className="cp-lp-main cp-arrival-final-frame" tabIndex={-1}>
        <script
          id={`${shared.key}-schema`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeLandingSchema(schema) }}
        />
        <FinalFrameHero
          copy={preArrivalFinalHero}
          artwork={finalArtwork.preArrivalEsim}
          badge={copy.badge}
        />
        <FinalPreArrivalPlans />
        <Included />
        <How />
        <Compatibility />
        <Why />
        <Comparison />
        <Audience />
        <LandingFaqSection
          shared={{ ...shared, faqIntro: copy.faqIntro }}
          page={{ ...page, faq: copy.faq }}
        />
        <Final />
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
