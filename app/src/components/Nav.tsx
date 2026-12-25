import { useEffect, useState } from 'react';
import { useStatus } from '../lib/open';

type Props = {
  query: string;
  onQuery: (value: string) => void;
};

const TABS = ['Delivery', 'Dine-out', 'Takeaway'];

export function Nav({ query, onQuery }: Props) {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState(0);
  const status = useStatus();

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header className={`nav ${stuck ? 'is-stuck' : ''}`}>
        <div className="shell nav__inner">
          <a className="brand" href="#top" aria-label="Kafal House">
            Kafal<em>House</em>
          </a>

          <div className="nav__search">
            <span className="nav__loc">
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 1.5a4.5 4.5 0 0 1 4.5 4.5c0 3-4.5 8.5-4.5 8.5S3.5 9 3.5 6A4.5 4.5 0 0 1 8 1.5Z" fill="none" stroke="currentColor" strokeWidth="1.3" />
                <circle cx="8" cy="6" r="1.6" fill="currentColor" />
              </svg>
              Dehradun
              <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true">
                <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </span>
            <label className="nav__input">
              <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <path d="M11 11l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(event) => onQuery(event.target.value)}
                placeholder="Search for a dish, a coffee or a table"
                aria-label="Search the café"
              />
            </label>
          </div>

          <div className="nav__right">
            <a className="nav__link" href="#house">
              Our story
            </a>
            <a className="nav__link" href="#visit">
              Visit
            </a>
            <a className="btn btn-red" href="#reserve">
              Book a table
            </a>
            <button
              className="nav__burger"
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true">
                <path d="M0 1h18M0 7h18M0 13h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className="tabs-bar">
        <div className="shell">
          <div className="tabs" role="tablist" aria-label="Ways to order">
            {TABS.map((label, index) => (
              <button
                key={label}
                role="tab"
                type="button"
                className="tabbtn"
                aria-selected={tab === index}
                onClick={() => setTab(index)}
              >
                {label}
                {index === 1 && (
                  <span className={`dot ${status.open ? '' : 'dot--closed'}`} aria-hidden="true" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="drawer" data-open={open} aria-hidden={!open} style={{ display: open ? 'flex' : 'none' }}>
        <div className="drawer__top">
          <span className="brand">
            Kafal<em>House</em>
          </span>
          <button className="nav__burger" type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="drawer__links">
          {[
            ['#menu', 'Order online'],
            ['#house', 'Our story'],
            ['#visit', 'Visit us'],
            ['#reserve', 'Book a table'],
          ].map(([href, label]) => (
            <a className="drawer__link" key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
