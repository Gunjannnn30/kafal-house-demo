import { useMemo, useState } from "react";
import { sections, type Dish } from "../data/menu";

type Props = {
  cart: Record<string, number>;
  add: (id: string) => void;
  remove: (id: string) => void;
  query: string;
  onQuery: (q: string) => void;
  onCheckout: () => void;
};

function VegMark({ veg, small }: { veg: boolean; small?: boolean }) {
  return (
    <span className={`${small ? "veg veg--sm" : "veg"}${veg ? "" : " veg--non"}`} title={veg ? "Vegetarian" : "Non-vegetarian"}>
      <span />
    </span>
  );
}

function DishRow({ dish, qty, add, remove }: { dish: Dish; qty: number; add: (id: string) => void; remove: (id: string) => void }) {
  return (
    <article className="dish">
      <div className="dish__text">
        <div className="dish__marks">
          <VegMark veg={dish.veg} />
          {dish.tag && <span className="tag">{dish.tag}</span>}
        </div>
        <h3>{dish.name}</h3>
        <p className="dish__price">₹{dish.price}</p>
        {dish.serves && <p className="dish__serves">Serves {dish.serves}</p>}
        <p className="dish__desc">{dish.desc}</p>
      </div>

      <div className="dish__media">
        <img src={dish.photo} alt={dish.name} loading="lazy" />
        {qty === 0 ? (
          <button className="add" type="button" onClick={() => add(dish.id)} aria-label={`Add ${dish.name} to cart`}>
            ADD
          </button>
        ) : (
          <div className="stepper" role="group" aria-label={`Quantity of ${dish.name}`}>
            <button type="button" onClick={() => remove(dish.id)} aria-label={`Remove one ${dish.name}`}>−</button>
            <span>{qty}</span>
            <button type="button" onClick={() => add(dish.id)} aria-label={`Add one more ${dish.name}`}>+</button>
          </div>
        )}
      </div>
    </article>
  );
}

export default function MenuPanel({ cart, add, remove, query, onQuery, onCheckout }: Props) {
  const [active, setActive] = useState(sections[0].id);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sections;
    return sections
      .map((s) => ({
        ...s,
        items: s.items.filter((d) => `${d.name} ${d.desc} ${d.tag ?? ""}`.toLowerCase().includes(q)),
      }))
      .filter((s) => s.items.length > 0);
  }, [query]);

  const jump = (id: string) => {
    setActive(id);
    const el = document.getElementById(`sec-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const count = shown.reduce((n, s) => n + s.items.length, 0);

  return (
    <div className="menu" id="menu">
      <aside className="menu__side" aria-label="Menu categories">
        <p className="menu__sideTitle">Menu</p>
        <ul>
          {sections.map((s) => (
            <li key={s.id}>
              <button type="button" className={active === s.id ? "is-active" : ""} onClick={() => jump(s.id)}>
                <span>{s.title}</span>
                <em>{s.items.length}</em>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <div className="menu__main">
        <div className="menu__bar">
          <h2>Order Online</h2>
          <label className="menu__search">
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="m10.6 10.6 3 3" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <input
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Search within menu"
              aria-label="Search within the menu"
            />
            {query !== "" && (
              <button className="search__clear" type="button" onClick={() => onQuery("")} aria-label="Clear the search">
                ✕
              </button>
            )}
          </label>
        </div>

        <div className="notice">
          <span className="notice__tick">✓</span>
          <span>Ordering for pickup at <b>Kafal House, Rajpur Road</b></span>
          <button className="notice__change" type="button" onClick={onCheckout}>CHANGE</button>
        </div>

        {query.trim() !== "" && count > 0 && (
          <p className="menu__count">
            {count} {count === 1 ? "dish" : "dishes"} match “{query.trim()}”
          </p>
        )}

        {shown.length === 0 && (
          <div className="empty">
            <span className="empty__cup" aria-hidden="true">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M4 8h11v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Z" />
                <path d="M15 9h2.5a2.5 2.5 0 0 1 0 5H15" />
                <path d="M7 3.5c.6.8.6 1.4 0 2.2M11 3.5c.6.8.6 1.4 0 2.2" />
              </svg>
            </span>
            <h3>Sorry, we don’t have “{query.trim()}” on the menu.</h3>
            <p>
              Kafal House only serves what is on this page. We have coffee and chai, a bakery counter, pahadi plates
              from the home kitchen, and sandwiches. Try one of these instead:
            </p>
            <div className="empty__chips">
              {["Filter kaapi", "Butter croissant", "Pahadi thali", "Cold brew"].map((s) => (
                <button key={s} type="button" onClick={() => onQuery(s)}>{s}</button>
              ))}
            </div>
            <div className="empty__actions">
              <button className="btn btn--ghost btn--sm" type="button" onClick={() => onQuery("")}>
                Clear the search and see the whole menu
              </button>
            </div>
          </div>
        )}

        {shown.map((s) => (
          <section className="group" id={`sec-${s.id}`} key={s.id}>
            <header className="group__head">
              <h3>{s.title}</h3>
              <span>{s.items.length} items</span>
              <p>{s.note}</p>
            </header>
            <div className="group__list">
              {s.items.map((d) => (
                <DishRow key={d.id} dish={d} qty={cart[d.id] ?? 0} add={add} remove={remove} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
