import { cafe } from '../data/site';
import { hoursLabel, kitchenClose, useStatus } from '../lib/open';
import { Reveal } from './Reveal';

/* The three things a person checks before leaving the house: are you open,
   when does the kitchen stop, and can I get a table. */
export function Board() {
  const status = useStatus();

  return (
    <section className="section" style={{ paddingTop: 0 }} aria-labelledby="today-heading">
      <div className="shell">
        <h2 className="sr-only" id="today-heading">
          Today at Kafal House
        </h2>
        <Reveal>
          <div className="board">
            <div className="board__cell">
              <p className="board__k">Right now</p>
              <p className="board__v" aria-live="polite">
                {status.open ? status.label : 'Closed'}
              </p>
              <p className="board__sub">{status.detail} · IST</p>
              {status.open && (
                <div className="bar" aria-hidden="true">
                  <span style={{ width: `${Math.round(status.progress * 100)}%` }} />
                </div>
              )}
            </div>
            <div className="board__cell">
              <p className="board__k">Today</p>
              <p className="board__v">{hoursLabel(status.today)}</p>
              <p className="board__sub">Kitchen stops at {kitchenClose(status.today)}</p>
            </div>
            <div className="board__cell">
              <p className="board__k">Tables</p>
              <p className="board__v">{cafe.tables}, no time limit</p>
              <p className="board__sub">Book on WhatsApp, or just walk in</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
