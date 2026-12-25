import { shop } from "../data/shop";
import { openState } from "../lib/hours";
import room from "../assets/photos/room.jpg";
import counter from "../assets/photos/counter.jpg";
import bake from "../assets/photos/bake.jpg";

type Props = { onCart: () => void };

export default function RestHead({ onCart }: Props) {
  const state = openState();
  return (
    <section className="head" id="top">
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
          <h1>{shop.name}</h1>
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
            <span className="rate__label">Dining Ratings</span>
            <span className="rate__count">{shop.ratingCount.toLocaleString("en-IN")}</span>
          </div>
          <div className="rate">
            <span className="rate__pill">{shop.deliveryRating.toFixed(1)} <b>★</b></span>
            <span className="rate__label">Delivery Ratings</span>
            <span className="rate__count">{shop.deliveryCount.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>

      <div className="head__actions">
        <a className="pill" href={shop.mapsUrl} target="_blank" rel="noreferrer">Direction</a>
        <a className="pill" href={`https://wa.me/${shop.phoneHref.replace("+", "")}`} target="_blank" rel="noreferrer">Share</a>
        <a className="pill" href="#menu">Reviews</a>
        <a className="pill" href="#book">Book a table</a>
        <button className="pill pill--solid" onClick={onCart} type="button">Order online</button>
      </div>

      <div className="gallery">
        <figure className="gallery__big">
          <img src={room} alt="The room at Kafal House: long tables, chairs and the window on Rajpur Road" />
          <figcaption>The room, Rajpur Road</figcaption>
        </figure>
        <div className="gallery__side">
          <img src={counter} alt="The counter and the espresso machine at Kafal House" />
          <img src={bake} alt="Croissants coming out of the oven at Kafal House" />
        </div>
        <span className="gallery__tag">The café</span>
      </div>

      <div className="tabs" role="tablist" aria-label="Restaurant sections">
        <a role="tab" aria-selected="false" href="#top">Overview</a>
        <a role="tab" aria-selected="true" className="is-active" href="#menu">Order Online</a>
        <a role="tab" aria-selected="false" href="#menu">Menu</a>
        <a role="tab" aria-selected="false" href="#book">Book a Table</a>
        <a role="tab" aria-selected="false" href="#visit">Photos</a>
      </div>
    </section>
  );
}
