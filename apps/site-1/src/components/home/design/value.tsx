import { homeRedesign } from '@content/home-redesign';
import { homeArtwork } from '@content/final-artwork';
import { FinalArt } from '@/components/shared/final-art';

export function HomeValue() {
  const { value } = homeRedesign;
  return (
    <section className="cp-hd-section cp-final-home-value" aria-labelledby="home-value-title">
      <div className="cp-hd-inner">
        <div className="cp-final-home-value-head">
          <p className="cp-hd-eyebrow">{value.eyebrow}</p>
          <h2 id="home-value-title" className="cp-hd-section-title">
            {value.title}
          </h2>
          <p>{value.description}</p>
        </div>
        <ul>
          {value.items.map((item, index) => (
            <li key={item.title}>
              <div className="cp-final-home-value-art cp-final-art-slot" aria-hidden="true">
                {homeArtwork.value[index] ? <FinalArt asset={homeArtwork.value[index]} /> : null}
              </div>
              <div className="cp-final-home-value-copy">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
