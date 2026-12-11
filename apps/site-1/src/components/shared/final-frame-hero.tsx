import type { ReactNode } from 'react';
import { CpButton } from '@canadian-plans/ui/canadian-plans';
import type { FinalFrameHeroCopy } from '@content/final-frame-heroes';

export function FinalFrameHero({
  copy,
  media,
  badge,
}: {
  copy: FinalFrameHeroCopy;
  media: ReactNode;
  badge?: { label: string; price: string; note: string };
}) {
  const points = (
    <ul className="cp-final-frame-hero-points">
      {copy.points.map((point) => (
        <li key={point}>
          <span aria-hidden="true">✓</span>
          {point}
        </li>
      ))}
    </ul>
  );

  return (
    <section className="cp-final-frame-hero" aria-labelledby="landing-title">
      <div className="cp-figma-container cp-final-frame-hero-inner">
        <div className="cp-final-frame-hero-copy">
          {copy.eyebrow ? <p className="cp-final-frame-hero-eyebrow">{copy.eyebrow}</p> : null}
          <h1 id="landing-title">
            {copy.title}
            {copy.titleAccent ? (
              <>
                {' '}
                <span className="cp-final-frame-hero-title-accent">{copy.titleAccent}</span>
              </>
            ) : null}
          </h1>
          <p className="cp-final-frame-hero-description">{copy.description}</p>
          {copy.pointsBeforeActions ? points : null}
          <div className="cp-final-frame-hero-actions">
            <CpButton asChild scale="large">
              <a href={copy.primary.href}>{copy.primary.label}</a>
            </CpButton>
            {copy.secondary ? (
              <CpButton asChild scale="large" tone="white">
                <a href={copy.secondary.href}>{copy.secondary.label}</a>
              </CpButton>
            ) : null}
          </div>
          {copy.pointsBeforeActions ? null : points}
        </div>
        <div className="cp-final-frame-hero-media">
          {media}
          {badge ? (
            <span className="cp-final-frame-hero-badge">
              <span>{badge.label}</span>
              <strong>{badge.price}</strong>
              <small>{badge.note}</small>
            </span>
          ) : null}
        </div>
      </div>
    </section>
  );
}
