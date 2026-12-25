import { cafe } from '../data/site';
import { bookText, waLink } from '../lib/wa';

export function MobileBar() {
  return (
    <div className="mobilebar">
      <a className="btn btn-outline" href={cafe.phoneHref}>
        Call
      </a>
      <a className="btn btn-red" href={waLink(bookText)} target="_blank" rel="noopener noreferrer">
        Book a table
      </a>
    </div>
  );
}
