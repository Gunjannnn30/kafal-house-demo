import { day } from '../data/story';
import { Reveal } from './Reveal';

export function Day() {
  return (
    <section className="section day" aria-labelledby="day-heading">
      <div className="shell day__grid">
        <Reveal>
          <div>
            <p className="label">04 — A day here</p>
            <h2 className="h2" id="day-heading" style={{ marginTop: '0.9rem' }}>
              The room changes shape through the day.
            </h2>
            <p style={{ marginTop: '1.25rem', color: 'var(--ink-2)', maxWidth: '34ch' }}>
              Morning is coffee and eggs. Afternoon is laptops and quiet. Evening is the kitchen at full
              tilt. Come at whichever hour suits you — the door is open for all three.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="day__list">
            {day.map((row) => (
              <div className="day__row" key={row.time}>
                <span className="day__time">{row.time}</span>
                <div>
                  <p className="day__what">{row.what}</p>
                  <p className="day__note">{row.note}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
