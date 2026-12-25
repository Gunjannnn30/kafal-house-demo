import { collections } from '../data/dishes';
import { Reveal } from './Reveal';

export function Collections() {
  return (
    <section className="section" aria-labelledby="collections-heading">
      <div className="shell">
        <Reveal>
          <div className="sec-head">
            <div>
              <h2 id="collections-heading">Collections</h2>
              <p>Explore curated lists of our coffee, plates and corners, picked by the people who work here</p>
            </div>
            <a href="#menu">All collections →</a>
          </div>
          <div className="collections">
            {collections.map((collection) => (
              <a className="collection" key={collection.title} href="#menu">
                <img src={collection.photo} alt="" loading="lazy" />
                <span className="collection__body">
                  <span className="collection__title">{collection.title}</span>
                  <span className="collection__count">{collection.count} places ›</span>
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
