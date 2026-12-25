import { useMemo, useState } from 'react';
import { dishes, filters } from '../data/dishes';
import { useStatus } from '../lib/open';
import { Reveal } from './Reveal';

type Props = { query: string };

export function DishGrid({ query }: Props) {
  const [onlyOffers, setOnlyOffers] = useState(false);
  const status = useStatus();

  const list = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return dishes.filter((dish) => {
      if (onlyOffers && !dish.offer) return false;
      if (!needle) return true;
      return dish.search.includes(needle) || dish.name.toLowerCase().includes(needle);
    });
  }, [query, onlyOffers]);

  return (
    <section className="section" id="menu" aria-labelledby="menu-heading">
      <div className="shell">
        <div className="filters" role="group" aria-label="Filters">
          {filters.map((filter) => {
            const isOffers = filter === 'Offers';
            const active = isOffers && onlyOffers;
            return (
              <button
                key={filter}
                type="button"
                className="chip"
                aria-pressed={active}
                onClick={() => (isOffers ? setOnlyOffers((value) => !value) : undefined)}
              >
                {filter}
                {isOffers && active ? ' ✓' : ''}
              </button>
            );
          })}
        </div>

        <Reveal>
          <div className="sec-head" style={{ marginTop: '1.5rem' }}>
            <div>
              <h2 id="menu-heading">
                {query.trim() ? `Results for “${query.trim()}”` : 'Order our menu'}
              </h2>
              <p>
                {list.length} {list.length === 1 ? 'dish' : 'dishes'} ·{' '}
                {status.open ? 'delivering now' : status.detail}
              </p>
            </div>
          </div>

          <div className="grid">
            {list.map((dish) => (
              <article className="card" key={dish.name}>
                <div className="card__media">
                  <img src={dish.photo} alt={dish.alt} loading="lazy" />
                  {dish.badge && <span className="card__badge">{dish.badge}</span>}
                  {dish.offer && (
                    <span className="card__offer">
                      <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">
                        <circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                        <path d="M6 3.4v3.2l2 1.2" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" />
                      </svg>
                      {dish.offer}
                    </span>
                  )}
                </div>

                <div className="card__row">
                  <span className="card__name">{dish.name}</span>
                  <span className={`rating ${dish.rating >= 4.5 ? 'rating--good' : 'rating--mid'}`}>
                    {dish.rating.toFixed(1)} ★
                  </span>
                </div>

                <div className="card__meta">
                  <span>{dish.tags}</span>
                  <span>{dish.price}</span>
                </div>

                <div className="card__foot">
                  <span className={`card__open ${status.open ? 'card__open--now' : ''}`}>
                    {status.open ? 'Open now' : `Opens ${status.detail.replace('opens ', '')}`}
                  </span>
                  <span className="card__dist">
                    {dish.area.split(',')[0]} · {dish.distance}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {list.length === 0 && (
            <p className="muted" style={{ padding: '2rem 0' }}>
              Nothing matches “{query.trim()}”. Try “coffee”, “croissant” or “table”.
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
