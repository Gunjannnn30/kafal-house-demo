import { why } from '../data/story';
import { Reveal } from './Reveal';

export function Why() {
  return (
    <section className="section" aria-labelledby="why-heading">
      <div className="shell">
        <Reveal>
          <p className="label">03 — Why people come back</p>
          <h2 className="h2" id="why-heading" style={{ marginTop: '0.9rem', maxWidth: '24ch' }}>
            Three things we refuse to cut corners on.
          </h2>
        </Reveal>

        <div className="why__grid">
          {why.map((card, index) => (
            <Reveal key={card.n} delay={index * 70}>
              <article className="why__card">
                <span className="why__n">{card.n}</span>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
