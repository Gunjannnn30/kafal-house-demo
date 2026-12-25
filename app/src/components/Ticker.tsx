import { ticker } from '../data/site';

/* Two copies of the list, translated by half the track: the second copy walks
   in exactly as the first walks out, so the loop has no seam. */
export function Ticker() {
  const row = [...ticker, ...ticker];

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {row.map((item, index) => (
          <span className="ticker__item" key={`${item}-${index}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
