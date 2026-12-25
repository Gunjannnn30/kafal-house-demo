import { cafe } from '../data/site';
import { bookText, waLink } from '../lib/wa';

/* Two taps matter on a phone: call, and book. Everything else is in the menu. */
export function MobileBar() {
  return (
    <div className="mobilebar">
      <a className="btn btn-ghost" href={cafe.phoneHref}>
        Call
      </a>
      <a className="btn btn-primary" href={waLink(bookText)} target="_blank" rel="noopener noreferrer">
        Book a table
      </a>
    </div>
  );
}
