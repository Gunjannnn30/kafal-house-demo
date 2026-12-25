import counterPhoto from '../assets/photos/counter.jpg';
import { cafe } from '../data/site';
import { dayName, hoursLabel, kitchenClose, useStatus } from '../lib/open';
import { Reveal } from './Reveal';

/* Monday first, because that is how a person reads a week — the array in
   site.ts is Sunday first, because that is how JavaScript counts days. */
const WEEK = [1, 2, 3, 4, 5, 6, 0];

export function Visit() {
  const status = useStatus();

  return (
    <section className="section" id="visit" aria-labelledby="visit-heading">
      <div className="shell">
        <Reveal>
          <p className="label">06 — Visit</p>
          <h2 className="h2" id="visit-heading" style={{ marginTop: '0.9rem', maxWidth: '26ch' }}>
            Two minutes up from the Clock Tower.
          </h2>
        </Reveal>

        <div className="visit__grid">
          <Reveal>
            <div>
              <table className="hours">
                <caption>Opening hours · Indian Standard Time</caption>
                <tbody>
                  {WEEK.map((index) => (
                    <tr key={index} className={index === status.today ? 'is-today' : undefined}>
                      <td>{dayName(index, true)}</td>
                      <td>{hoursLabel(index)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ marginTop: '0.9rem', fontSize: 'var(--t-sm)', color: 'var(--ink-3)' }}>
                The kitchen stops half an hour before the doors — {kitchenClose(status.today)} today. We are
                open every day of the year.
              </p>

              <div className="visit__block" style={{ marginTop: '1.75rem' }}>
                <h3>Getting here</h3>
                <p>Auto or e-rickshaw from the Clock Tower: two minutes, ₹30–40.</p>
                <p>Two-wheelers park behind the building. Cars stay on Rajpur Road.</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div>
              <div className="visit__block">
                <h3>Find us</h3>
                <p>{cafe.street}</p>
                <p>{cafe.area}</p>
                <p style={{ color: 'var(--ink-3)' }}>
                  Above the bazaar, first floor, blue door. Two-wheeler parking behind the building.
                </p>
              </div>

              <div className="visit__block">
                <h3>Talk to us</h3>
                <p>
                  <a href={cafe.phoneHref}>{cafe.phone}</a> — call or WhatsApp
                </p>
                <p>
                  <a href={`mailto:${cafe.email}`}>{cafe.email}</a>
                </p>
              </div>

              <figure className="visit__fig" style={{ marginTop: '1.75rem' }}>
                <div className="visit__photo">
                  <img
                    src={counterPhoto}
                    alt="An espresso machine and a chalkboard menu behind the counter"
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span>Behind the counter</span>
                  <a href={cafe.mapsUrl} target="_blank" rel="noopener noreferrer">
                    Open in Maps
                  </a>
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
