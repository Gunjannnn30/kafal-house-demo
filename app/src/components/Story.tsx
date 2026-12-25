import roomPhoto from '../assets/photos/room.jpg';
import { story } from '../data/story';
import { Reveal } from './Reveal';

export function Story() {
  return (
    <section className="section story" id="house" aria-labelledby="story-heading">
      <div className="shell story__grid">
        <Reveal>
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

        <Reveal delay={80}>
          <figure className="story__fig">
            <div className="story__photo">
              <img
                src={roomPhoto}
                alt="People sitting at tables inside a warm, plant-filled café"
                loading="lazy"
              />
            </div>
            <figcaption
              style={{
                marginTop: '0.7rem',
                fontSize: '0.6875rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--ink-3)',
              }}
            >
              The room, four in the afternoon
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
