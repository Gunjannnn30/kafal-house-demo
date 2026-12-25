import { cafe } from '../data/site';

const COLUMNS = [
  { title: 'About Kafal House', links: ['Our story', 'The roast', 'The kitchen', 'Work with us', 'Contact us'] },
  { title: 'For guests', links: ['Order online', 'Book a table', 'Gift cards', 'Private hire', 'FAQs'] },
  { title: 'For the neighbourhood', links: ['Partner with us', 'Local suppliers', 'Events at the café'] },
  { title: 'Learn more', links: ['Privacy', 'Terms', 'Accessibility', 'Sitemap'] },
];

export function Footer() {
  return (
    <footer className="foot">
      <div className="shell">
        <div className="foot__top">
          <span className="brand" style={{ fontSize: '1.5rem' }}>
            Kafal<em>House</em>
          </span>
          <div className="foot__selects">
            <span className="select">
              <svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <path d="M1.5 8h13M8 1.5c2 2 2 11 0 13M8 1.5c-2 2-2 11 0 13" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              India
            </span>
            <span className="select">English</span>
          </div>
        </div>

        <div className="foot__cols">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h4>{column.title}</h4>
              <ul>
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#top">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '1.75rem', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          <div>
            <h4 style={{ fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Social links
            </h4>
            <div className="social">
              {['IG', 'X', 'FB', 'YT'].map((label) => (
                <a key={label} href="#top" aria-label={label}>
                  <span style={{ fontSize: '0.625rem', fontWeight: 600 }}>{label}</span>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Find us
            </h4>
            <p className="muted" style={{ fontSize: 'var(--t-sm)' }}>
              {cafe.street}, {cafe.area}
              <br />
              <a href={cafe.phoneHref} style={{ color: 'var(--ink-2)' }}>{cafe.phone}</a>
            </p>
          </div>
        </div>

        <p className="legal">
          By continuing past this page, you agree to our Terms of Service and Privacy Policy. Kafal House is a
          fictional café built as a sample website: the address, phone number, prices and ratings on this page
          are placeholders. The design and code are real. © 2026 Kafal House.
        </p>
      </div>
    </footer>
  );
}
