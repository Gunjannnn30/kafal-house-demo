import { Fragment, useMemo, useState } from 'react';
import espressoPhoto from '../assets/photos/espresso.jpg';
import bakePhoto from '../assets/photos/bake.jpg';
import pourPhoto from '../assets/photos/pour.jpg';
import { menu, menuNotes } from '../data/menu';
import { Reveal } from './Reveal';

const ALL = 'all';

/* Three things worth photographing, sitting above the full list. */
const featured = [
  {
    src: espressoPhoto,
    alt: 'Espresso running from a portafilter into a white cup',
    name: 'Cortado',
    price: 160,
    desc: 'Equal parts espresso and steamed milk, in a small glass.',
  },
  {
    src: bakePhoto,
    alt: 'Croissants cooling on a tray',
    name: 'Butter croissant',
    price: 130,
    desc: 'Laminated over two days, baked at seven.',
  },
  {
    src: pourPhoto,
    alt: 'Coffee being poured into a cup',
    name: 'Filter kaapi',
    price: 140,
    desc: 'Chicory blend, poured tall in a steel tumbler.',
  },
];

/* The menu is data, not markup: one array of categories, filtered by the tab
   and the search box. Prices are numbers and get the rupee sign at render, so
   a price change is a one-character edit. */
export function MenuSection() {
  const [active, setActive] = useState<string>(ALL);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return menu
      .filter((category) => active === ALL || category.id === active)
      .map((category) => ({
        ...category,
        items: category.items.filter((item) => {
          if (!needle) return true;
          return (
            item.name.toLowerCase().includes(needle) ||
            (item.desc ?? '').toLowerCase().includes(needle) ||
            (item.tags ?? []).some((tag) => tag.toLowerCase().includes(needle))
          );
        }),
      }))
      .filter((category) => category.items.length > 0);
  }, [active, query]);

  const count = filtered.reduce((total, category) => total + category.items.length, 0);

  return (
    <section className="section" id="menu" aria-labelledby="menu-heading">
      <div className="shell">
        <Reveal>
          <div className="menu__head">
            <div>
              <p className="label">01 — The menu</p>
              <h2 className="h2" id="menu-heading" style={{ marginTop: '0.9rem' }}>
                Short, seasonal, priced for students.
              </h2>
            </div>
            <p>
              Beans from a single farm above Chamba, roasted here every Tuesday and rested for two days.
              Everything below is on the card today.
            </p>
          </div>
        </Reveal>

        <div className="cards">
          {featured.map((dish) => (
            <article className="card" key={dish.name}>
              <div className="card__photo">
                <img src={dish.src} alt={dish.alt} loading="lazy" />
              </div>
              <div className="card__row">
                <span className="card__name">{dish.name}</span>
                <span className="card__price">₹{dish.price}</span>
              </div>
              <p className="card__desc">{dish.desc}</p>
            </article>
          ))}
        </div>

        <div className="menu__controls">
          <div className="tabs" role="tablist" aria-label="Menu categories">
            {[{ id: ALL, label: 'Everything' }, ...menu].map((category) => (
              <button
                key={category.id}
                className="tab"
                role="tab"
                type="button"
                aria-selected={active === category.id}
                onClick={() => setActive(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          <label className="search">
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M11 11l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search — try “momos”"
              aria-label="Search the menu"
            />
          </label>

          <span className="menu__count" aria-live="polite">
            {count} {count === 1 ? 'dish' : 'dishes'}
          </span>
        </div>

        <div className="menu__grid">
          {filtered.map((category) => (
            <Fragment key={category.id}>
              <div className="menu__cat">
                <h3>{category.label}</h3>
                <p>{category.blurb}</p>
              </div>
              {category.items.map((item) => (
                <article className="item" key={item.name}>
                  <div className="item__row">
                    <span className="item__name">
                      {item.name}
                      {item.tags?.map((tag) => (
                        <span className={`tag${tag === 'House' ? ' tag--house' : ''}`} key={tag}>
                          {tag}
                        </span>
                      ))}
                    </span>
                    <span className="item__lead" aria-hidden="true" />
                    <span className="item__price">₹{item.price}</span>
                  </div>
                  {item.desc && <p className="item__desc">{item.desc}</p>}
                </article>
              ))}
            </Fragment>
          ))}

          {count === 0 && (
            <p className="menu__empty">
              Nothing on the card matches “{query.trim()}”. Try “coffee”, “momos” or “brownie” — or clear
              the search and read the whole list.
            </p>
          )}
        </div>

        <div className="menu__foot">
          {menuNotes.map((note) => (
            <span key={note}>{note}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
