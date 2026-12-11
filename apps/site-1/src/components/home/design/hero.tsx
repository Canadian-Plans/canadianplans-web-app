import { FinderLink } from '@/components/shared/finder-link';
import { homeRedesign } from '@content/home-redesign';
import { HomePicker } from './picker';

export function HomeHero() {
  const { hero } = homeRedesign;
  return (
    <section className="cp-final-home-hero" aria-labelledby="home-title">
      <div className="cp-figma-container cp-final-home-hero-inner">
        <div className="cp-final-home-hero-copy">
          <p className="cp-hd-hero-dealer">{hero.eyebrow}</p>
          <h1 id="home-title">
            <span>{hero.title[0]}</span> <span>{hero.title[1]}</span>
          </h1>
          <p className="cp-final-home-intro">{hero.description}</p>
        </div>
        <div className="cp-hd-home-actions">
          <FinderLink className="cp-hd-pill-btn cp-hd-pill-brand" href={hero.primary.href}>
            {hero.primary.label}
          </FinderLink>
          <a className="cp-hd-pill-btn cp-hd-pill-outline" href={hero.secondary.href}>
            {hero.secondary.label}
          </a>
        </div>
        <HomePicker />
      </div>
    </section>
  );
}
