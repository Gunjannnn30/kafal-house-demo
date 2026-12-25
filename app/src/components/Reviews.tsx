import { reviews } from '../data/story';
import { Reveal } from './Reveal';

export function Reviews() {
  return (
    <section className="section" aria-labelledby="reviews-heading">
      <div className="shell">
        <Reveal>
          <p className="label">05 — In the guest book</p>
          <h2 className="h2" id="reviews-heading" style={{ marginTop: '0.9rem', maxWidth: '26ch' }}>
            What regulars say when nobody asks them.
          </h2>
        </Reveal>

        <div className="reviews__grid">
          {reviews.map((review, index) => (
            <Reveal key={review.name} delay={index * 70}>
              <figure className="review" style={{ margin: 0, height: '100%' }}>
                <blockquote className="review__quote" style={{ margin: 0 }}>
                  “{review.quote}”
                </blockquote>
                <figcaption>
                  <div className="review__name">{review.name}</div>
                  <div className="review__meta">{review.meta}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
