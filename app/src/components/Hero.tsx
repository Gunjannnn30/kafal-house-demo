import { HeroScene } from '../art/HeroScene';
import { Stamp } from '../art/Stamp';
import { facts } from '../data/site';
import { useStatus } from '../lib/open';

export function Hero() {
  const status = useStatus();

  return (
    <section className="hero" id="top">
      <div className="shell hero__grid">
        <div>
          <p className="label">Rajpur Road · Dehradun · Since 2019</p>
          <h1 className="display">
            Coffee with the <em className="em">mountain</em> in the window.
          </h1>
          <p className="lead hero__lede">
            A twelve-table coffee house above the bazaar. We roast in small batches on Tuesdays, cook
            pahadi food the way it is cooked at home, and never hurry anyone out of a chair.
          </p>

          <div className="hero__actions">
            <a className="btn btn-primary" href="#reserve">
              Book a table
            </a>
            <a className="btn btn-ghost" href="#menu">
              See the menu
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="hero__facts">
            {facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <b>{fact.value}</b>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__art">
          <Stamp />
          <div className="hero__panel">
            <HeroScene />
          </div>
          <div className="hero__open">
            <span className="pill__dot" data-open={status.open} aria-hidden="true" style={{ background: status.open ? '#2f7d5f' : 'var(--clay)' }} />
            <span>
              <b>{status.open ? status.label : 'Closed now'}</b>
              <span>{status.detail} · Indian Standard Time</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
