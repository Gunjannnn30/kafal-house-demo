import { useEffect, useState } from "react";
import { shop } from "../data/shop";
import { openState } from "../lib/hours";
import { hero } from "../data/media";

export default function HeroVideo() {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduce(m.matches);
    set();
    m.addEventListener("change", set);
    return () => m.removeEventListener("change", set);
  }, []);

  const state = openState();

  return (
    <section className="hero" id="top">
      {reduce ? (
        <img className="hero__media" src={hero.poster} alt="Inside Kafal House, Dehradun" />
      ) : (
        <video
          className="hero__media"
          src={hero.src}
          poster={hero.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Video of the counter and the room at Kafal House"
        />
      )}
      <div className="hero__veil" />

      <div className="hero__in">
        <p className="hero__eyebrow">Rajpur Road · Dehradun · a coffee house since 2019</p>
        <h1>Kafal House</h1>
        <p className="hero__line">
          Coffee roasted in this room on Tuesdays, pahadi plates from a home kitchen, and a table you can sit at for
          three hours without anyone asking you to leave.
        </p>

        <div className="hero__meta">
          <span className="chip chip--rate">
            {shop.rating.toFixed(1)} ★ <em>{shop.ratingCount.toLocaleString("en-IN")} ratings</em>
          </span>
          <span className={state.open ? "chip chip--open" : "chip chip--closed"}>
            {state.label} · {state.detail}
          </span>
          <span className="chip chip--soft">{shop.kind}</span>
        </div>

        <div className="hero__cta">
          <a className="btn btn--amber" href="#menu">Order online</a>
          <a className="btn btn--outline" href="#book">Book a table</a>
          <a className="btn btn--outline" href="#story">See the café</a>
        </div>
      </div>

      <p className="hero__credit">Footage: Pexels, free to use</p>
    </section>
  );
}
