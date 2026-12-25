import { BerryBranch } from '../art/BerryBranch';
import { story } from '../data/story';
import { Reveal } from './Reveal';

export function Story() {
  return (
    <section className="section story" id="house" aria-labelledby="story-heading">
      <div className="shell story__grid">
        <Reveal>
          <figure style={{ margin: 0 }}>
            <div className="story__art">
              <BerryBranch />
            </div>
            <figcaption className="story__caption">
              Plate I — kafal, <em>Myrica esculenta</em>, picked on the Mussoorie ridge in May. The berry is
              too soft to travel, which is why it ends up in jam and never in a shop.
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={80}>
          <div className="story__body">
            <p className="label">02 — {story.label}</p>
            <h2 className="h2" id="story-heading" style={{ marginTop: '0.9rem' }}>
              {story.heading}
            </h2>
            <div style={{ marginTop: '1.25rem' }}>
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="story__quote">
              {story.quote}
              <cite>{story.quoteBy}</cite>
            </blockquote>

            <div className="story__facts">
              {story.facts.map((fact) => (
                <div className="story__fact" key={fact.k}>
                  <span>{fact.k}</span>
                  <strong style={{ fontWeight: 500 }}>{fact.v}</strong>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
