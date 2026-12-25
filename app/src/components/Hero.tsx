import { useStatus } from '../lib/open';

type Props = {
  query: string;
  onQuery: (value: string) => void;
};

export function Hero({ query, onQuery }: Props) {
  const status = useStatus();

  return (
    <section className="hero" id="top">
      <div className="shell">
        <h1 className="hero__title">Kafal House, Rajpur Road</h1>
        <p className="hero__sub">
          Coffee roasted here on Tuesdays, pahadi plates from a home kitchen, and a table you can sit at
          for three hours. Delivery, takeaway or dine-in.
        </p>

        <div className="hero__search">
          <input
            type="search"
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder="Search for a dish, a coffee or a table"
            aria-label="Search the café"
          />
          <a className="btn btn-red" href="#menu">
            Find a dish
          </a>
        </div>

        <div className="hero__meta">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <span className={`dot ${status.open ? '' : 'dot--closed'}`} aria-hidden="true" />
            {status.open ? `Open now · ${status.detail}` : `Closed · ${status.detail}`}
          </span>
          <span>★ 4.7 (1,284 ratings)</span>
          <span>12 tables · no time limit</span>
          <span>₹250 for two</span>
        </div>
      </div>
    </section>
  );
}
