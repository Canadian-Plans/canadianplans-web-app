import { categoryHrefs, homeRedesign } from '@content/home-redesign';

export function HomePicker() {
  const picker = homeRedesign.picker;
  return (
    <div className="cp-final-home-picker">
      <h2>{picker.title}</h2>
      <ul>
        {picker.cards.map((card) => (
          <li key={card.key}>
            <a href={categoryHrefs[card.key]}>
              <strong>{card.title}</strong>
              <span className="cp-final-home-picker-art" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HomeBenefits() {
  const benefits = homeRedesign.benefits;
  return (
    <section className="cp-hd-section cp-hd-benefits" aria-labelledby="home-benefits-title">
      <div className="cp-hd-inner">
        <p className="cp-hd-eyebrow">{benefits.eyebrow}</p>
        <h2 id="home-benefits-title" className="cp-hd-section-title">
          {benefits.title}
        </h2>
        <ul>
          {benefits.items.map((item) => (
            <li key={item.title} data-tone={item.tone}>
              <div className="cp-final-benefit-copy">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
              <div className="cp-final-benefit-art" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
