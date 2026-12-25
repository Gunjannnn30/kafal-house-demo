import { shop } from "../data/shop";
import { openState } from "../lib/hours";

type Props = { onCart: () => void };

export default function RestHead({ onCart }: Props) {
  const state = openState();

  return (
    <section className="head">
      <nav className="crumbs" aria-label="Breadcrumb">
        <a href="#top">Home</a>
        <span>/</span>
        <a href="#top">India</a>
        <span>/</span>
        <a href="#top">Dehradun</a>
        <span>/</span>
        <a href="#top">Rajpur Road</a>
        <span>/</span>
        <span className="crumbs__now">{shop.name}</span>
      </nav>

      <div className="head__row">
        <div className="head__id">
          <p className="head__cuisines">{shop.cuisines.join(", ")}</p>
          <p className="head__address">{shop.address}</p>
          <p className="head__state">
            <span className={state.open ? "dot dot--open" : "dot"} />
            <span className={state.open ? "state state--open" : "state"}>{state.label}</span>
            <span className="head__detail">· {state.detail}</span>
            <span className="head__sep" />
            <a className="head__phone" href={`tel:${shop.phoneHref}`}>{shop.phone}</a>
          </p>
        </div>

        <div className="head__ratings">
          <div className="rate">
            <span className="rate__pill">{shop.rating.toFixed(1)} <b>★</b></span>
            <span className="rate__label">Dining</span>
            <span className="rate__count">{shop.ratingCount.toLocaleString("en-IN")}</span>
          </div>
          <div className="rate">
            <span className="rate__pill">{shop.deliveryRating.toFixed(1)} <b>★</b></span>
            <span className="rate__label">Delivery</span>
            <span className="rate__count">{shop.deliveryCount.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>

      <div className="head__actions">
        <a className="pill" href={shop.mapsUrl} target="_blank" rel="noreferrer">Direction</a>
        <button
          className="pill"
          type="button"
          onClick={() => {
            const url = window.location.href;
            if (navigator.share) void navigator.share({ title: "Kafal House", url }).catch(() => {});
            else void navigator.clipboard?.writeText(url);
          }}
        >
          Share
        </button>
        <a className="pill" href="#reviews">Reviews</a>
        <a className="pill" href="#gallery">Photos</a>
        <a className="pill" href="#book">Book a table</a>
        <button className="pill pill--solid" onClick={onCart} type="button">Order online</button>
      </div>

      <div className="tabs" role="tablist" aria-label="Sections of this page">
        <a role="tab" aria-selected="true" className="is-active" href="#menu">Order Online</a>
        <a role="tab" aria-selected="false" href="#story">The café</a>
        <a role="tab" aria-selected="false" href="#gallery">Photos</a>
        <a role="tab" aria-selected="false" href="#reviews">Reviews</a>
        <a role="tab" aria-selected="false" href="#book">Book a Table</a>
        <a role="tab" aria-selected="false" href="#visit">Visit</a>
      </div>
    </section>
  );
}
