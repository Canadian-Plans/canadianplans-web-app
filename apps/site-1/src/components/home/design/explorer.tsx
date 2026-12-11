import { categoryHrefs, homeRedesign } from '@content/home-redesign';
import { redesignCategory } from '@content/category-redesign';
import { HomeArt } from './art';

export function HomeExplorer() {
  const { serviceRows, serviceSpotlight } = homeRedesign;
  return (
    <section className="cp-final-home-explorer" aria-labelledby="home-service-offer">
      <div className="cp-figma-container cp-final-home-rows">
        <article className="cp-final-home-offer">
          <div className="cp-final-home-service-art">
            <HomeArt name={serviceSpotlight.art} />
          </div>
          <div className="cp-final-home-service-copy">
            <p className="cp-final-home-service-eyebrow">{serviceSpotlight.eyebrow}</p>
            <h2 id="home-service-offer">{serviceSpotlight.title}</h2>
            <p>{serviceSpotlight.body}</p>
            <ul>
              {serviceSpotlight.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a
              className="cp-hd-pill-btn cp-final-home-offer-button"
              href={serviceSpotlight.action.href}
            >
              {serviceSpotlight.action.label}
            </a>
          </div>
        </article>
        {serviceRows.map((row) => {
          const category = redesignCategory(row.key);
          return (
            <article className="cp-final-home-service" id={`cat-${row.key}`} key={row.key}>
              <div className="cp-final-home-service-copy">
                <p className="cp-final-home-service-eyebrow">{category.banner.eyebrow}</p>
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
              <div className="cp-final-home-service-art">
                <HomeArt name={category.art} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
