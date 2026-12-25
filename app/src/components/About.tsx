import { cafe } from '../data/site';
import { story } from '../data/story';
import { dayName, hoursLabel, useStatus } from '../lib/open';
import { Reveal } from './Reveal';

const WEEK = [1, 2, 3, 4, 5, 6, 0];

export function About() {
  const status = useStatus();

  return (
    <>
      <section className="section" id="house" aria-labelledby="house-heading">
        <div className="shell split">
          <Reveal>
            <div className="about">
              <h2 className="h2" id="house-heading">
                {story.heading}
              </h2>
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginTop: '1.25rem' }}>
                {story.facts.map((fact) => (
                  <div key={fact.k}>
                    <div style={{ fontSize: '0.6875rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                      {fact.k}
                    </div>
                    <div style={{ fontWeight: 500, marginTop: '0.15rem' }}>{fact.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div>
              <table className="hours">
                <tbody>
                  {WEEK.map((index) => (
                    <tr key={index} className={index === status.today ? 'is-today' : undefined}>
                      <td>{dayName(index, true)}</td>
                      <td>{hoursLabel(index)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="muted" style={{ marginTop: '0.75rem', fontSize: 'var(--t-sm)' }}>
                Kitchen stops half an hour before the doors. Open every day of the year.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" id="visit" aria-labelledby="visit-heading">
        <div className="shell split">
          <Reveal>
            <div className="about">
              <h2 className="h2" id="visit-heading">
                Visit us
              </h2>
              <p style={{ marginTop: '0.85rem' }}>{cafe.street}</p>
              <p>{cafe.area}</p>
              <p style={{ marginTop: '0.85rem' }}>
                <a href={cafe.phoneHref} style={{ color: 'var(--red)', fontWeight: 500 }}>
                  {cafe.phone}
                </a>{' '}
                · call or WhatsApp
              </p>
              <p className="muted" style={{ marginTop: '0.5rem', fontSize: 'var(--t-sm)' }}>
                Above the bazaar, first floor, blue door. Two-wheeler parking behind the building.
              </p>
              <a
                className="btn btn-outline"
                href={cafe.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginTop: '1rem' }}
              >
                Open in Maps
              </a>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div style={{ borderRadius: 'var(--r)', overflow: 'hidden', border: '1px solid var(--line)' }}>
              <img
                src={new URL('../assets/photos/counter.jpg', import.meta.url).href}
                alt="The counter at Kafal House"
                style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
