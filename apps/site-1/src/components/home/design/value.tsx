import { homeRedesign } from '@content/home-redesign';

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
          {value.items.map((item) => (
            <li key={item.title}>
              <div className="cp-final-home-value-art" aria-hidden="true" />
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
