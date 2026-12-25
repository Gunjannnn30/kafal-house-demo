import bakePhoto from '../assets/photos/bake.jpg';

export function Offer() {
  return (
    <section className="section" aria-labelledby="offer-heading">
      <div className="shell">
        <div className="offer">
          <div>
            <h3 id="offer-heading">Flat 20% off your first order</h3>
            <p>On every coffee and bake, all week. Dine in or take away — show the code at the counter.</p>
            <span className="offer__code">Use code KAFAL20</span>
          </div>
          <div className="offer__art">
            <img src={bakePhoto} alt="Croissants on a tray" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
