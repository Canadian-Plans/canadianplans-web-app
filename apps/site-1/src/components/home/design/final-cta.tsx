import { homeRedesign } from '@content/home-redesign';
import { finalServiceArtwork } from '@content/final-artwork';
import { FinalArt } from '@/components/shared/final-art';

export function HomeFinalCta() {
  const f = homeRedesign.final;
  return (
    <section className="cp-hd-section cp-hd-final" aria-labelledby="final-title">
      <div className="cp-hd-final-box">
        <div className="cp-hd-final-head">
          <p className="cp-hd-eyebrow">{f.eyebrow}</p>
          <h2 id="final-title" className="cp-hd-h cp-hd-final-title">
            {f.title}
          </h2>
        </div>
        <ul className="cp-hd-tiles">
          {f.tiles.map((tile) => (
            <li key={tile.key}>
              <a className="cp-hd-tile" href={tile.href}>
                <span className="cp-hd-tile-icon cp-final-art-slot" aria-hidden="true">
                  <FinalArt asset={finalServiceArtwork[tile.key]} sizes="187px" />
                </span>
                <span className="cp-hd-tile-copy">
                  <strong>{tile.title}</strong>
                  <span>{tile.ask}</span>
                </span>
                <span className="cp-hd-tile-go">
                  {tile.action}
                  <span aria-hidden="true">→</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="cp-hd-final-unsure">
          <span>{f.unsure}</span>
          <a className="cp-hd-pill-btn" href={f.advisor.href}>
            {f.advisor.label}
            <span aria-hidden="true">→</span>
          </a>
        </p>
      </div>
    </section>
  );
}
