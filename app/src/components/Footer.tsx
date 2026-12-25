import { Mark } from '../art/Mark';
import { cafe, nav } from '../data/site';

export function Footer() {
  return (
    <footer className="foot">
      <div className="shell">
        <div className="foot__grid">
          <div>
            <span className="brand">
              <Mark className="brand__mark" />
              <span>
                <span className="brand__name">{cafe.name}</span>
                <span className="brand__sub">{cafe.sub}</span>
              </span>
            </span>
            <p style={{ marginTop: '1rem' }}>
              {cafe.street}
              <br />
              {cafe.area}
            </p>
            <p style={{ marginTop: '0.4rem' }}>
              <a href={cafe.phoneHref}>{cafe.phone}</a>
            </p>
          </div>

          <div>
            <h4>The page</h4>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Hours</h4>
            <ul>
              <li>Monday – Thursday, 8 am – 10 pm</li>
              <li>Friday – Saturday, 8 am – 11 pm</li>
              <li>Sunday, 9 am – 10 pm</li>
              <li>Kitchen stops 30 minutes before</li>
            </ul>
          </div>
        </div>

        <p className="sample">
          <b>Sample site.</b> Kafal House is a made-up café. The phone number, address, menu, prices and
          quotes here are placeholders, and the reviews are written to show the layout. The design and the
          code are real, and everything above is meant to be replaced with a real business’s details — the
          README explains exactly where each one lives.
        </p>

        <p style={{ marginTop: '1.25rem', fontSize: '0.75rem', color: 'var(--ink-3)' }}>
          Built with React, TypeScript and Vite. Every picture on this page is drawn in code — there are no
          stock photographs.
        </p>
      </div>
    </footer>
  );
}
