import { shop } from "../data/shop";

export default function Footer() {
  return (
    <footer className="foot" id="visit">
      <div className="foot__in">
        <div className="foot__brand">
          <p className="foot__word">Kafal<span>House</span></p>
          <p className="foot__line">
            {shop.address}
            <br />
            <a href={`tel:${shop.phoneHref}`}>{shop.phone}</a>
          </p>
          <p className="foot__hours">Open every day, {shop.openHour}am to 11pm</p>
          <div className="foot__cta">
            <a className="btn btn--red btn--sm" href="#book">Book a table</a>
            <a className="btn btn--ghost btn--sm" href={shop.mapsUrl} target="_blank" rel="noreferrer">Get directions</a>
          </div>
        </div>

        <div className="foot__cols">
          <div>
            <h4>Kafal House</h4>
            <a href="#top">Our story</a>
            <a href="#menu">The menu</a>
            <a href="#menu">Coffee &amp; chai</a>
            <a href="#menu">Bakery</a>
          </div>
          <div>
            <h4>Visit</h4>
            <a href="#visit">Rajpur Road</a>
            <a href="#book">Book a table</a>
            <a href={shop.mapsUrl} target="_blank" rel="noreferrer">Directions</a>
            <a href={`tel:${shop.phoneHref}`}>Call us</a>
          </div>
          <div>
            <h4>More</h4>
            <a href="#menu">Order online</a>
            <a href="#visit">Events at the café</a>
            <a href="#visit">Work with us</a>
            <a href="#visit">FAQs</a>
          </div>
        </div>
      </div>

      <div className="foot__legal">
        <p>
          Kafal House is a fictional café built as a sample website: the address, phone number, prices, ratings and
          menu are placeholders. The design and code are real. © 2026 Kafal House.
        </p>
      </div>
    </footer>
  );
}
