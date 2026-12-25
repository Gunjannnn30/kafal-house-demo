import { useEffect, useState } from 'react';
import { Mark } from '../art/Mark';
import { nav } from '../data/site';
import { useStatus } from '../lib/open';
import { bookText, waLink } from '../lib/wa';

export function Nav() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const status = useStatus();

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The drawer is a full screen panel; the page behind it must not scroll.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pillText = status.open
    ? `${status.label} · ${status.detail}`
    : `Closed · ${status.detail}`;

  return (
    <>
    <header className={`nav ${stuck ? 'is-stuck' : ''}`}>
      <div className="shell nav__inner">
        <a className="brand" href="#top" aria-label="Kafal House, back to the top">
          <Mark className="brand__mark" />
          <span>
            <span className="brand__name">Kafal House</span>
            <span className="brand__sub">Coffee &amp; Kitchen</span>
          </span>
        </a>

        <nav className="nav__links" aria-label="Sections">
          {nav.map((item) => (
            <a className="nav__link" key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav__right">
          <span className="pill" data-open={status.open} data-soon={status.closingSoon} aria-live="polite">
            <span className="pill__dot" aria-hidden="true" />
            {pillText}
          </span>
          <a className="btn btn-primary nav__book" href="#reserve">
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

      <div className="drawer" data-open={open} aria-hidden={!open}>
        <div className="drawer__top">
          <span className="brand">
            <Mark className="brand__mark" />
            <span>
              <span className="brand__name">Kafal House</span>
              <span className="brand__sub">Coffee &amp; Kitchen</span>
            </span>
          </span>
          <button
            className="nav__burger"
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav className="drawer__links" aria-label="Sections, mobile">
          {nav.map((item) => (
            <a className="drawer__link" key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="drawer__foot">
          <p className="pill" data-open={status.open} data-soon={status.closingSoon}>
            <span className="pill__dot" aria-hidden="true" />
            {pillText}
          </p>
          <a className="btn btn-primary" href="#reserve" onClick={() => setOpen(false)}>
            Book a table
          </a>
          <a className="btn btn-ghost" href={waLink(bookText)} target="_blank" rel="noopener noreferrer">
            Message us on WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
