import heroPhoto from '../assets/photos/hero.jpg';
import { facts } from '../data/site';
import { useStatus } from '../lib/open';

export function Hero() {
  const status = useStatus();

  return (
    <section className="hero" id="top">
      <div className="shell hero__grid">
        <div>
          <p className="label">Rajpur Road · Dehradun</p>
          <h1 className="display">
            Coffee with the <em className="em">mountain</em> in the window.
          </h1>
          <p className="lead hero__lede">
            A twelve-table coffee house above the bazaar. Roasted here on Tuesdays, cooked the way it is
            cooked at home, and no hurry to leave.
          </p>

          <div className="hero__actions">
            <a className="btn btn-primary" href="#reserve">
              Book a table
            </a>
            <a className="link-arrow" href="#menu">
              See the menu
              <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="hero__meta">
            <span>{status.open ? `Open now · ${status.detail}` : `Closed · ${status.detail}`}</span>
            <span>{facts[1].value}</span>
            <span>{facts[2].value}</span>
          </div>
        </div>

        <figure className="hero__fig">
          <div className="hero__photo">
            <img
              src={heroPhoto}
              alt="An iced latte and a slice of cheesecake on a table by the window, with a cactus in a pot"
              width={1200}
              height={1500}
            />
          </div>
          <figcaption>
            <span>The window table</span>
            <span>Rajpur Road</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
