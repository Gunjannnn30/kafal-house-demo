import { shop } from "../data/shop";

type Props = {
  cartCount: number;
  onCart: () => void;
  query: string;
  onQuery: (q: string) => void;
};

export default function Header({ cartCount, onCart, query, onQuery }: Props) {
  return (
    <header className="topbar">
      <div className="topbar__in">
        <a className="brand" href="#top" aria-label={`${shop.name}, back to top`}>
          Kafal<span>House</span>
        </a>

        <label className="locate">
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 1.6c2.6 0 4.7 2.1 4.7 4.7 0 3.4-4.7 8.1-4.7 8.1S3.3 9.7 3.3 6.3C3.3 3.7 5.4 1.6 8 1.6Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="8" cy="6.2" r="1.6" fill="currentColor" />
          </svg>
          <span>{shop.area}</span>
        </label>

        <div className="search">
          <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="m10.6 10.6 3 3" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search the menu"
            aria-label="Search the menu"
          />
          {query !== "" && (
            <button className="search__clear" type="button" onClick={() => onQuery("")} aria-label="Clear the search">
              ✕
            </button>
          )}
        </div>

        <nav className="topbar__links" aria-label="Sections">
          <a href="#menu">Menu</a>
          <a href="#story">The café</a>
          <a href="#reviews">Reviews</a>
          <a href="#book">Book a table</a>
        </nav>

        <button className="btn btn--solid btn--sm" onClick={onCart} type="button">
          Cart{cartCount > 0 ? ` · ${cartCount}` : ""}
        </button>
      </div>
    </header>
  );
}
