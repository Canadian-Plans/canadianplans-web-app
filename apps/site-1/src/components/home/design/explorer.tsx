import { categoryHrefs, homeRedesign } from '@content/home-redesign';
import { redesignCategory } from '@content/category-redesign';
import { homeArtwork } from '@content/final-artwork';
import { FinalArt } from '@/components/shared/final-art';

export function HomeExplorer() {
  const { serviceRows, serviceSpotlight } = homeRedesign;
  return (
    <section className="cp-final-home-explorer" aria-labelledby="home-service-offer">
      <div className="cp-figma-container cp-final-home-rows">
        <article className="cp-final-home-offer">
          <div className="cp-final-home-offer-art cp-final-art-slot" aria-hidden="true">
            <FinalArt asset={homeArtwork.offer} sizes="(max-width: 768px) 100vw, 384px" />
          </div>
          <div className="cp-final-home-service-copy">
            <p className="cp-final-home-service-eyebrow">{serviceSpotlight.eyebrow}</p>
            <h2 id="home-service-offer">{serviceSpotlight.title}</h2>
            <p>{serviceSpotlight.body}</p>
            <ul>
              {serviceSpotlight.features.map((feature) => (
                <li key={feature}>
                  <span aria-hidden="true">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a
              className="cp-hd-pill-btn cp-final-home-offer-button"
              href={serviceSpotlight.action.href}
            >
              {serviceSpotlight.action.label}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
        {serviceRows.map((row) => {
          const category = redesignCategory(row.key);
          return (
            <article className="cp-final-home-service" id={`cat-${row.key}`} key={row.key}>
              <div className="cp-final-home-service-copy">
                <p className="cp-final-home-service-eyebrow">{row.eyebrow}</p>
                <h2>{row.title}</h2>
                <p>{category.feature.body}</p>
                <div className="cp-final-home-service-actions">
                  <a className="cp-hd-pill-btn cp-hd-pill-brand" href={categoryHrefs[row.key]}>
                    {row.action}
                  </a>
                  <span>
                    {category.banner.pricePrefix} <strong>{category.banner.price}</strong>
                    {category.banner.priceSuffix}
                  </span>
                </div>
              </div>
              <div className="cp-final-home-service-art cp-final-art-slot" aria-hidden="true">
                <FinalArt asset={homeArtwork.serviceRows[row.key]} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
