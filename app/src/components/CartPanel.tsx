import { allDishes } from "../data/menu";
import { shop } from "../data/shop";

type Props = {
  cart: Record<string, number>;
  add: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  onCheckout: () => void;
};

export function cartLines(cart: Record<string, number>) {
  return allDishes.filter((d) => (cart[d.id] ?? 0) > 0).map((d) => ({ dish: d, qty: cart[d.id] }));
}

export function cartTotals(cart: Record<string, number>) {
  const lines = cartLines(cart);
  const itemTotal = lines.reduce((n, l) => n + l.dish.price * l.qty, 0);
  const gst = Math.round(itemTotal * shop.gstRate);
  return { lines, itemTotal, gst, total: itemTotal + gst, count: lines.reduce((n, l) => n + l.qty, 0) };
}

export default function CartPanel({ cart, add, remove, clear, onCheckout }: Props) {
  const { lines, itemTotal, gst, total, count } = cartTotals(cart);

  return (
    <aside className="cart" aria-label="Your cart">
      <header className="cart__head">
        <h2>Cart</h2>
        {count > 0 && (
          <button className="cart__clear" type="button" onClick={clear}>
            Clear
          </button>
        )}
      </header>

      {count === 0 ? (
        <div className="cart__empty">
          <p>Nothing here yet.</p>
          <span>Add a coffee and a croissant and the bill appears here.</span>
        </div>
      ) : (
        <>
          <ul className="cart__items">
            {lines.map(({ dish, qty }) => (
              <li key={dish.id}>
                <div className="cart__line">
                  <span className={dish.veg ? "veg veg--sm" : "veg veg--sm veg--non"}><span /></span>
                  <p>{dish.name}</p>
                  <div className="stepper stepper--sm">
                    <button type="button" onClick={() => remove(dish.id)} aria-label={`Remove one ${dish.name}`}>−</button>
                    <span>{qty}</span>
                    <button type="button" onClick={() => add(dish.id)} aria-label={`Add one more ${dish.name}`}>+</button>
                  </div>
                  <b>₹{dish.price * qty}</b>
                </div>
              </li>
            ))}
          </ul>

          <div className="bill">
            <h3>Bill details</h3>
            <div className="bill__row">
              <span>Item total</span>
              <span>₹{itemTotal}</span>
            </div>
            <div className="bill__row">
              <span>GST (5%)</span>
              <span>₹{gst}</span>
            </div>
            <div className="bill__row bill__row--total">
              <span>To pay</span>
              <span>₹{total}</span>
            </div>
          </div>

          <button className="btn btn--red btn--block" type="button" onClick={onCheckout}>
            Proceed to checkout
          </button>
          <p className="cart__note">This is a sample site. Nothing is charged and no order is placed.</p>
        </>
      )}
    </aside>
  );
}
