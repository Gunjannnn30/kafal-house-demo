import { useMemo, useState } from "react";
import { shop } from "../data/shop";
import { cartTotals } from "./CartPanel";

type Props = { cart: Record<string, number>; onClose: () => void; onDone: () => void };

const DELIVERY_FEE = 29;

export default function Checkout({ cart, onClose, onDone }: Props) {
  const { lines, itemTotal, gst, total } = cartTotals(cart);
  const [step, setStep] = useState(1);
  const [mode, setMode] = useState<"delivery" | "pickup">("delivery");
  const [pay, setPay] = useState<"upi" | "card" | "netbanking" | "counter">("upi");
  const [form, setForm] = useState({
    name: "", phone: "", address: "", area: "", pincode: "", note: "",
    upi: "", card: "", expiry: "", cvv: "", bank: "HDFC Bank",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderNo, setOrderNo] = useState<string | null>(null);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const grand = total + (mode === "delivery" ? DELIVERY_FEE : 0);

  const validate = (stage: 1 | 2) => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = "Tell us who the order is for.";
    if (!/^[0-9]{10}$/.test(form.phone.replace(/\D/g, ""))) e.phone = "A 10-digit phone number, please.";
    if (mode === "delivery") {
      if (form.address.trim().length < 4) e.address = "House or flat number, and the street.";
      if (form.area.trim().length < 2) e.area = "Which area of Dehradun?";
      if (!/^[0-9]{6}$/.test(form.pincode)) e.pincode = "Pincode is six digits.";
    }
    if (stage === 2 && pay === "upi" && !/^[\w.-]{2,}@[\w.-]{2,}$/.test(form.upi)) e.upi = "A UPI ID looks like name@bank.";
    if (stage === 2 && pay === "card") {
      const digits = form.card.replace(/\s/g, "");
      if (digits.length < 12) e.card = "A card number is 12 to 19 digits.";
      if (!/^[0-9]{2}\s*\/\s*[0-9]{2}$/.test(form.expiry)) e.expiry = "Expiry as MM/YY.";
      if (!/^[0-9]{3,4}$/.test(form.cvv)) e.cvv = "3 or 4 digits.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const place = () => {
    setOrderNo(`KH-${Math.floor(100000 + Math.random() * 899999)}`);
    setStep(3);
  };

  const waText = useMemo(() => [
    "Order from Kafal House (sample site)",
    orderNo ? `Order ${orderNo}` : "",
    "",
    ...lines.map((l) => `${l.qty} x ${l.dish.name} - Rs ${l.dish.price * l.qty}`),
    "",
    `Item total Rs ${itemTotal}`,
    `GST 5% Rs ${gst}`,
    mode === "delivery" ? `Delivery Rs ${DELIVERY_FEE}` : "Pickup",
    `To pay Rs ${grand}`,
    "",
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    mode === "delivery" ? `Address: ${form.address}, ${form.area}, ${form.pincode}` : "Pickup at 12 Rajpur Road",
    form.note ? `Note: ${form.note}` : "",
  ].filter(Boolean).join("\n"), [orderNo, lines, itemTotal, gst, grand, mode, form]);

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Checkout">
      <button className="modal__back" type="button" aria-label="Close checkout" onClick={onClose} />
      <div className="modal__card">
        <header className="co__head">
          <div>
            <p className="co__step">Step {step} of 3</p>
            <h2>{step === 3 ? "Order placed" : "Checkout"}</h2>
          </div>
          <button className="co__close" type="button" onClick={onClose} aria-label="Close">x</button>
        </header>

        <div className="co__demo">
          <b>Demo checkout.</b> No payment is taken, no card is charged and nothing is sent anywhere. Whatever you type
          stays on this page and disappears when you close it.
        </div>

        {step === 1 && (
          <>
            <div className="co__modes" role="group" aria-label="Delivery or pickup">
              <button type="button" className={mode === "delivery" ? "is-on" : ""} onClick={() => setMode("delivery")}>
                <b>Delivery</b>
                <span>Within 5 km · ₹{DELIVERY_FEE} · 30-40 min</span>
              </button>
              <button type="button" className={mode === "pickup" ? "is-on" : ""} onClick={() => setMode("pickup")}>
                <b>Pickup</b>
                <span>Rajpur Road · free · 15 min</span>
              </button>
            </div>

            <div className="co__fields">
              <label>
                Name
                <input value={form.name} onChange={set("name")} placeholder="Your name" />
                {errors.name && <em>{errors.name}</em>}
              </label>
              <label>
                Phone
                <input value={form.phone} onChange={set("phone")} placeholder="10-digit mobile number" inputMode="numeric" />
                {errors.phone && <em>{errors.phone}</em>}
              </label>

              {mode === "delivery" && (
                <>
                  <label>
                    Flat / house and street
                    <input value={form.address} onChange={set("address")} placeholder="12A Rajpur Road, first floor" />
                    {errors.address && <em>{errors.address}</em>}
                  </label>
                  <div className="co__two">
                    <label>
                      Area
                      <input value={form.area} onChange={set("area")} placeholder="Dalanwala" />
                      {errors.area && <em>{errors.area}</em>}
                    </label>
                    <label>
                      Pincode
                      <input value={form.pincode} onChange={set("pincode")} placeholder="248001" inputMode="numeric" />
                      {errors.pincode && <em>{errors.pincode}</em>}
                    </label>
                  </div>
                </>
              )}

              <label>
                Anything for the kitchen
                <textarea rows={2} value={form.note} onChange={set("note")} placeholder="Less sugar, extra ghee, no onion…" />
              </label>
            </div>

            <div className="bill">
              <div className="bill__row"><span>Item total</span><span>₹{itemTotal}</span></div>
              <div className="bill__row"><span>GST (5%)</span><span>₹{gst}</span></div>
              {mode === "delivery" && <div className="bill__row"><span>Delivery</span><span>₹{DELIVERY_FEE}</span></div>}
              <div className="bill__row bill__row--total"><span>To pay</span><span>₹{grand}</span></div>
            </div>

            <button className="btn btn--solid btn--block" type="button" onClick={() => { if (validate(1)) setStep(2); }}>
              Continue to payment
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <div className="co__pay" role="radiogroup" aria-label="Payment method">
              {([
                ["upi", "UPI", "Pay by UPI ID"],
                ["card", "Card", "Credit or debit"],
                ["netbanking", "Netbanking", "Any Indian bank"],
                ["counter", "Pay at the café", "Cash or card at the counter"],
              ] as const).map(([k, label, sub]) => (
                <button
                  key={k}
                  type="button"
                  role="radio"
                  aria-checked={pay === k}
                  className={pay === k ? "is-on" : ""}
                  onClick={() => setPay(k)}
                >
                  <b>{label}</b>
                  <span>{sub}</span>
                </button>
              ))}
            </div>

            <div className="co__fields">
              {pay === "upi" && (
                <label>
                  UPI ID
                  <input value={form.upi} onChange={set("upi")} placeholder="name@bank" autoComplete="off" />
                  {errors.upi && <em>{errors.upi}</em>}
                  <small>Demo only. Anything that looks like name@bank works.</small>
                </label>
              )}

              {pay === "card" && (
                <>
                  <label>
                    Card number
                    <input value={form.card} onChange={set("card")} placeholder="4111 1111 1111 1111" inputMode="numeric" autoComplete="off" />
                    {errors.card && <em>{errors.card}</em>}
                  </label>
                  <div className="co__two">
                    <label>
                      Expiry
                      <input value={form.expiry} onChange={set("expiry")} placeholder="MM/YY" autoComplete="off" />
                      {errors.expiry && <em>{errors.expiry}</em>}
                    </label>
                    <label>
                      CVV
                      <input value={form.cvv} onChange={set("cvv")} placeholder="123" inputMode="numeric" autoComplete="off" />
                      {errors.cvv && <em>{errors.cvv}</em>}
                    </label>
                  </div>
                  <small className="co__warn">
                    This is a demonstration. Never type a real card number here: nothing checks it and nothing keeps it.
                  </small>
                </>
              )}

              {pay === "netbanking" && (
                <label>
                  Bank
                  <select value={form.bank} onChange={set("bank")}>
                    {["HDFC Bank", "State Bank of India", "ICICI Bank", "Axis Bank", "Punjab National Bank", "Kotak Mahindra"].map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                  <small>Demo only. Choosing a bank here does not open a bank page.</small>
                </label>
              )}

              {pay === "counter" && (
                <p className="co__pay-note">Nothing to pay now. Tell the counter your order number when you arrive.</p>
              )}
            </div>

            <div className="bill">
              <div className="bill__row bill__row--total"><span>To pay</span><span>₹{grand}</span></div>
            </div>

            <button className="btn btn--solid btn--block" type="button" onClick={() => { if (validate(2)) place(); }}>
              Place the demo order
            </button>
            <button className="btn btn--ghost btn--block" type="button" onClick={() => setStep(1)}>Back</button>
          </>
        )}

        {step === 3 && (
          <>
            <div className="co__done">
              <span className="co__tick">✓</span>
              <p>Order <b>{orderNo}</b> for {form.name || "you"}</p>
              <span>
                {mode === "delivery"
                  ? `Delivering to ${form.address || "your address"}, ${form.area || "Dehradun"} in 30-40 minutes.`
                  : "Ready for pickup at 12 Rajpur Road in about 15 minutes."}
              </span>
            </div>

            <ul className="modal__list">
              {lines.map((l) => (
                <li key={l.dish.id}>
                  <span>{l.qty} × {l.dish.name}</span>
                  <b>₹{l.dish.price * l.qty}</b>
                </li>
              ))}
              <li className="modal__list-total"><span>To pay</span><b>₹{grand}</b></li>
            </ul>

            <p className="co__note">
              Paid by {pay === "upi" ? "UPI" : pay === "card" ? "card" : pay === "netbanking" ? form.bank : "cash at the counter"} — in this demo, nothing was charged.
            </p>

            <a
              className="btn btn--amber btn--block"
              href={`https://wa.me/${shop.phoneHref.replace("+", "")}?text=${encodeURIComponent(waText)}`}
              target="_blank"
              rel="noreferrer"
            >
              Send this order to the café on WhatsApp
            </a>
            <button className="btn btn--ghost btn--block" type="button" onClick={() => { onDone(); onClose(); }}>
              Start another order
            </button>
          </>
        )}
      </div>
    </div>
  );
}
