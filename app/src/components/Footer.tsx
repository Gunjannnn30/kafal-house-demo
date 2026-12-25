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
          <p className="foot__hours">Open every day, {shop.openHour}am to 11pm · kitchen till 10:30pm</p>
          <div className="foot__cta">
            <a className="btn btn--amber btn--sm" href="#book">Book a table</a>
            <a className="btn btn--ghost btn--sm" href={shop.mapsUrl} target="_blank" rel="noreferrer">Get directions</a>
          </div>
        </div>

        <div className="foot__cols">
          <div>
            <h4>Kafal House</h4>
            <a href="#story">Our story</a>
            <a href="#menu">The menu</a>
            <a href="#gallery">Photos of the café</a>
            <a href="#reviews">Guest reviews</a>
          </div>
          <div>
            <h4>Visit</h4>
            <a href={shop.mapsUrl} target="_blank" rel="noreferrer">Rajpur Road, Dehradun</a>
            <a href="#book">Book a table</a>
            <a href="#menu">Order online</a>
            <a href={`tel:${shop.phoneHref}`}>Call {shop.phone}</a>
          </div>
          <div>
            <h4>More</h4>
            <a href="#faq">FAQs</a>
            <a href="#visit">Opening hours</a>
            <a href={`https://wa.me/${shop.phoneHref.replace("+", "")}`} target="_blank" rel="noreferrer">Message on WhatsApp</a>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </div>

      <div className="foot__faq" id="faq">
        <h4>Questions we get</h4>
        <details>
          <summary>Do you take bookings?</summary>
          <p>Yes, through the form on this page. It sends a WhatsApp message and a person replies. No deposit.</p>
        </details>
        <details>
          <summary>Can I work from the café?</summary>
          <p>Yes. There are plug points along the long table and the wifi is free. We only ask that you keep the window table for people eating.</p>
        </details>
        <details>
          <summary>Is there parking?</summary>
          <p>Two cars in front and paid parking fifty metres up the road, beside the clock tower.</p>
        </details>
        <details>
          <summary>Do you deliver?</summary>
          <p>The checkout on this page offers pickup and delivery within 5 km of Rajpur Road.</p>
        </details>
      </div>

      <div className="foot__legal">
        <p>
          Kafal House is a fictional café built as a sample website: the address, phone number, prices, ratings, reviews
          and photography are placeholders. The design and code are real. Video footage from Pexels, used under their
          free licence. © 2026 Kafal House.
        </p>
        <div className="foot__social">
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://x.com/" target="_blank" rel="noreferrer">X</a>
        </div>
      </div>
    </footer>
  );
}
