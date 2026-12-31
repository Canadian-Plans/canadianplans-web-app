import type { ReactNode } from 'react';
import { CpButton } from '@canadian-plans/ui/canadian-plans';
import type { FinalArtworkAsset } from '@content/final-artwork';
import type { FinalFrameHeroCopy } from '@content/final-frame-heroes';
import { FinalArt } from './final-art';

export function FinalFrameHero({
  copy,
  media,
  artwork,
  badge,
}: {
  copy: FinalFrameHeroCopy;
  media?: ReactNode;
  /** Final-frame artwork for the media slot; a photo fills it, 3D art sits near the top. */
  artwork?: FinalArtworkAsset;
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
        <div
          className="cp-final-frame-hero-media"
          data-media={artwork ? (artwork.fit === 'cover' ? 'photo' : 'art') : undefined}
        >
          {artwork ? (
            <FinalArt
              asset={artwork}
              decorative={false}
              priority
              sizes="(max-width: 768px) 100vw, 480px"
            />
          ) : null}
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
