import { gallery } from "../data/media";

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="gallery__head">
        <p className="eyebrow">Photos</p>
        <h2>The café, room by room</h2>
        <p className="gallery__lead">
          Nine photographs of the space, the counter and the people who work here. No stock interiors: this is the
          actual room, shot over a week in December.
        </p>
      </div>

      <div className="gallery__grid">
        {gallery.map((g) => (
          <figure key={g.caption} className={g.wide ? "gallery__item gallery__item--wide" : "gallery__item"}>
            <img src={g.src} alt={g.caption} loading="lazy" />
            <figcaption>{g.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
