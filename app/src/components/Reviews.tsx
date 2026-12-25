import { reviews } from "../data/reviews";
import { shop } from "../data/shop";

function Stars({ n }: { n: number }) {
  return (
    <span className="stars" aria-label={`${n} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= n ? "star is-on" : "star"}>★</span>
      ))}
    </span>
  );
}

export default function Reviews() {
  const avg = reviews.reduce((n, r) => n + r.rating, 0) / reviews.length;

  return (
    <section className="reviews" id="reviews">
      <div className="reviews__head">
        <div>
          <p className="eyebrow">Reviews</p>
          <h2>What people say after they leave</h2>
        </div>
        <div className="reviews__score">
          <b>{avg.toFixed(1)}</b>
          <Stars n={Math.round(avg)} />
          <span>{reviews.length} sample reviews</span>
        </div>
      </div>

      <p className="reviews__note">
        These are sample reviews written for this demo café. Kafal House is fictional, so the guests below are invented
        and the ratings are not real.
      </p>

      <div className="reviews__grid">
        {reviews.map((r) => (
          <article className="review" key={r.id}>
            <header>
              <span className="review__avatar" aria-hidden="true">{r.initials}</span>
              <div>
                <b>{r.name}</b>
                <span className="review__meta">{r.visits}</span>
              </div>
              <Stars n={r.rating} />
            </header>
            <h3>{r.title}</h3>
            <p>{r.body}</p>
            <footer>
              <span>Ordered {r.ordered}</span>
              <time>{r.date}</time>
            </footer>
          </article>
        ))}
      </div>

      <p className="reviews__cta">
        Been in? Tell us what you had. <a href={`https://wa.me/${shop.phoneHref.replace("+", "")}`} target="_blank" rel="noreferrer">Send it on WhatsApp</a>
      </p>
    </section>
  );
}
