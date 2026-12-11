'use client';

import { useId, useState, type ReactNode } from 'react';
import { usePlanFinder } from '@/components/shared/plan-finder-provider';
import { FinderLink } from '@/components/shared/finder-link';
import { homeRedesign } from '@content/home-redesign';

type Audience = keyof typeof homeRedesign.hero.audiences;
/**
 * Slide order: newcomers first, because people moving to Canada are the primary audience
 * (owner, 22 October 2026) and the server-rendered slide carries the page's H1. The carousel
 * and tabs move together.
 */
const slides = ['newcomer', 'resident'] as const satisfies readonly Audience[];

/** Home headline and finder, with the existing audience controls and offers. */
export function HomeHero({ servicePicker }: { servicePicker: ReactNode }) {
  const h = homeRedesign.hero;
  const [index, setIndex] = useState(0);
  const audience = slides[index] ?? 'resident';
  const a = h.audiences[audience];
  const openFinder = usePlanFinder();
  const needId = useId();
  const fieldId = useId();
  const step = (delta: number) => setIndex((i) => (i + delta + slides.length) % slides.length);
  return (
    <>
      <section className="cp-hd-section cp-hd-hero" aria-labelledby="home-title">
        <div className="cp-hd-hero-card" data-audience={audience}>
          <div className="cp-hd-hero-copy">
            <p className="cp-hd-hero-dealer">{a.eyebrow}</p>
            <h1 id="home-title" className="cp-hd-h cp-hd-hero-title">
              {a.title}
            </h1>
            <p className="cp-hd-hero-lead">{a.description}</p>
            <div className="cp-hd-home-actions">
              <FinderLink className="cp-hd-pill-btn cp-hd-pill-brand" href={h.primary.href}>
                {h.primary.label}
              </FinderLink>
              <a className="cp-hd-pill-btn cp-hd-pill-outline" href={h.secondary.href}>
                {h.secondary.label}
              </a>
            </div>
          </div>
        </div>
      </section>
      {servicePicker}
      <section className="cp-hd-section cp-hd-audience" aria-label={h.toggleLabel}>
        <div className="cp-hd-inner cp-hd-hero-copy">
          <div className="cp-hd-tabs" role="group" aria-label={h.toggleLabel}>
            {slides.map((key, i) => (
              <button
                key={key}
                type="button"
                className="cp-hd-tab"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              >
                {h.audiences[key].tab}
              </button>
            ))}
          </div>
          <div className="cp-hd-hero-price">
            <strong>{a.price}</strong>
            {a.chips.map((chip) => (
              <span key={chip} className="cp-hd-chip">
                {chip}
              </span>
            ))}
          </div>
          <form
            className="cp-hd-finder"
            onSubmit={(event) => {
              event.preventDefault();
              openFinder();
            }}
          >
            <label className="cp-hd-field cp-hd-field-need" htmlFor={needId}>
              {h.needLabel}
              <select id={needId}>
                {a.needs.map((need) => (
                  <option key={need}>{need}</option>
                ))}
              </select>
            </label>
            <label className="cp-hd-field cp-hd-field-detail" htmlFor={fieldId}>
              {a.fieldLabel}
              <input id={fieldId} type="text" placeholder={a.fieldHint} />
            </label>
            <button type="submit" className="cp-hd-btn cp-hd-btn-ink cp-hd-finder-submit">
              {a.cta}
            </button>
          </form>
          <div className="cp-hd-hero-trust">
            {h.assurances.map((item) => (
              <span key={item}>
                <span className="cp-hd-tick" aria-hidden="true">
                  ✓
                </span>{' '}
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="cp-hd-carousel">
          <button type="button" aria-label={h.carousel.previous} onClick={() => step(-1)}>
            ‹
          </button>
          {slides.map((key, i) => (
            <button
              key={key}
              type="button"
              className="cp-hd-dot"
              aria-label={`${h.carousel.slide} ${i + 1}: ${h.audiences[key].tab}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
          <button type="button" aria-label={h.carousel.next} onClick={() => step(1)}>
            ›
          </button>
        </div>
      </section>
    </>
  );
}
