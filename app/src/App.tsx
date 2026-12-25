import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import RestHead from "./components/RestHead";
import MenuPanel from "./components/MenuPanel";
import CartPanel, { cartTotals } from "./components/CartPanel";
import Footer from "./components/Footer";
import { shop } from "./data/shop";
import "./styles.css";

const KEY = "kafal-cart-v1";

function readCart(): Record<string, number> {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    return typeof raw === "object" && raw ? (raw as Record<string, number>) : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [cart, setCart] = useState<Record<string, number>>(readCart);
  const [query, setQuery] = useState("");
  const [sheet, setSheet] = useState(false);
  const [checkout, setCheckout] = useState(false);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", sheet || checkout);
  }, [sheet, checkout]);

  const add = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const remove = (id: string) =>
    setCart((c) => {
      const next = { ...c };
      const q = (next[id] ?? 0) - 1;
      if (q <= 0) delete next[id];
      else next[id] = q;
      return next;
    });
  const clear = () => setCart({});

  const totals = cartTotals(cart);
  const orderText = useMemo(() => {
    const lines = totals.lines.map((l) => `${l.qty} × ${l.dish.name} — ₹${l.dish.price * l.qty}`);
    return [
      "Order from Kafal House (sample site)",
      "",
      ...lines,
      "",
      `Item total ₹${totals.itemTotal}`,
      `GST 5% ₹${totals.gst}`,
      `To pay ₹${totals.total}`,
      "",
      "Pickup at Kafal House, 12 Rajpur Road, Dehradun.",
    ].join("\n");
  }, [totals]);

  return (
    <>
      <Header cartCount={totals.count} onCart={() => setSheet(true)} query={query} onQuery={setQuery} />

      <main className="wrap">
        <RestHead onCart={() => setSheet(true)} />

        <div className="order">
          <MenuPanel cart={cart} add={add} remove={remove} query={query} onQuery={setQuery} />
          <div className="order__cart">
            <CartPanel cart={cart} add={add} remove={remove} clear={clear} onCheckout={() => setCheckout(true)} />
          </div>
        </div>

        <section className="book" id="book">
          <div className="book__copy">
            <h2>Book a table</h2>
            <p>
              Twelve tables, no time limit. Tell us when you are coming and we will keep the one by the window if it is
              free. Bookings are confirmed on WhatsApp.
            </p>
            <ul>
              <li>Open every day, {shop.openHour}am to 11pm</li>
              <li>Kitchen stops at 10:30pm</li>
              <li>Groups of eight or more, call ahead</li>
            </ul>
          </div>
          <form
            className="book__form"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const text = [
                "Table request at Kafal House (sample site)",
                "",
                `Name: ${data.get("name")}`,
                `People: ${data.get("people")}`,
                `When: ${data.get("when")}`,
                `Note: ${data.get("note") || "—"}`,
              ].join("\n");
              window.open(`https://wa.me/${shop.phoneHref.replace("+", "")}?text=${encodeURIComponent(text)}`, "_blank");
            }}
          >
            <label>
              Name
              <input name="name" required placeholder="Your name" />
            </label>
            <div className="book__two">
              <label>
                People
                <select name="people" defaultValue="2">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>
              <label>
                When
                <input name="when" required type="datetime-local" />
              </label>
            </div>
            <label>
              Anything we should know
              <textarea name="note" rows={2} placeholder="Window table, birthday, pram, quiet corner…" />
            </label>
            <button className="btn btn--red btn--block" type="submit">Send the request on WhatsApp</button>
            <p className="book__fine">A person reads this and replies. No deposit.</p>
          </form>
        </section>
      </main>

      <Footer />

      {totals.count > 0 && (
        <button className="mbar" type="button" onClick={() => setSheet(true)}>
          <span>{totals.count} {totals.count === 1 ? "item" : "items"} · ₹{totals.total}</span>
          <span>View cart</span>
        </button>
      )}

      <div className={`sheet${sheet ? " is-open" : ""}`} aria-hidden={!sheet}>
        <button className="sheet__back" type="button" aria-label="Close cart" onClick={() => setSheet(false)} />
        <div className="sheet__panel" role="dialog" aria-label="Cart">
          <button className="sheet__close" type="button" onClick={() => setSheet(false)}>Close</button>
          <CartPanel
            cart={cart}
            add={add}
            remove={remove}
            clear={clear}
            onCheckout={() => {
              setSheet(false);
              setCheckout(true);
            }}
          />
        </div>
      </div>

      {checkout && (
        <div className="modal" role="dialog" aria-modal="true" aria-label="Checkout">
          <button className="modal__back" type="button" aria-label="Close checkout" onClick={() => setCheckout(false)} />
          <div className="modal__card">
            <h2>Checkout</h2>
            <p className="modal__sub">Pickup at Kafal House, Rajpur Road</p>
            <ul className="modal__list">
              {totals.lines.map((l) => (
                <li key={l.dish.id}>
                  <span>{l.qty} × {l.dish.name}</span>
                  <b>₹{l.dish.price * l.qty}</b>
                </li>
              ))}
            </ul>
            <div className="bill">
              <div className="bill__row"><span>Item total</span><span>₹{totals.itemTotal}</span></div>
              <div className="bill__row"><span>GST (5%)</span><span>₹{totals.gst}</span></div>
              <div className="bill__row bill__row--total"><span>To pay</span><span>₹{totals.total}</span></div>
            </div>
            <div className="modal__demo">
              <b>This is a demo.</b> No payment is taken, no card is asked for, and no order reaches the café. On the
              real site this is where the payment step would be.
            </div>
            <a
              className="btn btn--red btn--block"
              href={`https://wa.me/${shop.phoneHref.replace("+", "")}?text=${encodeURIComponent(orderText)}`}
              target="_blank"
              rel="noreferrer"
            >
              Send this order on WhatsApp
            </a>
            <button className="btn btn--ghost btn--block" type="button" onClick={() => setCheckout(false)}>
              Keep looking at the menu
            </button>
          </div>
        </div>
      )}
    </>
  );
}
