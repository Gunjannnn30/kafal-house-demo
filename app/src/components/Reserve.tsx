import { useMemo, useState } from 'react';
import { cafe } from '../data/site';
import { reserveSteps } from '../data/story';
import { useStatus } from '../lib/open';
import { waLink } from '../lib/wa';
import { Reveal } from './Reveal';

const PEOPLE = ['1', '2', '3', '4', '5', '6', '7', '8 or more'];

/* Half-hour slots from opening to an hour before the kitchen stops. */
const SLOTS = [
  '8:00 am', '8:30 am', '9:00 am', '9:30 am', '10:00 am', '10:30 am', '11:00 am', '11:30 am',
  '12:00 pm', '12:30 pm', '1:00 pm', '1:30 pm', '2:00 pm', '2:30 pm', '3:00 pm', '3:30 pm',
  '4:00 pm', '4:30 pm', '5:00 pm', '5:30 pm', '6:00 pm', '6:30 pm', '7:00 pm', '7:30 pm',
  '8:00 pm', '8:30 pm', '9:00 pm', '9:30 pm',
];

function todayInIST(): string {
  // en-CA formats as YYYY-MM-DD, which is exactly what <input type="date"> wants.
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
}

function prettyDate(value: string): string {
  if (!value) return '';
  const date = new Date(`${value}T12:00:00`);
  return new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).format(date);
}

/* The form has no server behind it. It writes the message a person would have
   typed, then hands it to WhatsApp — which is how a small café actually takes
   bookings, and it means there is nothing to maintain or secure. */
export function Reserve() {
  const status = useStatus();
  const [name, setName] = useState('');
  const [people, setPeople] = useState('2');
  const [date, setDate] = useState(todayInIST());
  const [time, setTime] = useState('7:00 pm');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const message = useMemo(() => {
    const lines = [
      `Hi ${cafe.name}, I'd like to book a table for ${people} on ${prettyDate(date)} at ${time}.`,
    ];
    if (name.trim()) lines.push(`Name: ${name.trim()}`);
    if (note.trim()) lines.push(`Note: ${note.trim()}`);
    return lines.join('\n');
  }, [name, people, date, time, note]);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!date || date < todayInIST()) {
      setError('Pick today or a date after today — we cannot book a table in the past.');
      return;
    }
    if (!name.trim()) {
      setError('Add a name so we know whose table to hold.');
      return;
    }
    setError('');
    window.open(waLink(message), '_blank', 'noopener,noreferrer');
  }

  return (
    <section className="section reserve" id="reserve" aria-labelledby="reserve-heading">
      <div className="shell reserve__grid">
        <Reveal>
          <div>
            <p className="label">07 — Reservations</p>
            <h2 className="h2" id="reserve-heading" style={{ marginTop: '0.9rem' }}>
              Hold a table for the evening.
            </h2>
            <p className="reserve__lede">
              {status.open
                ? `We are open now, ${status.detail}. Write to us and someone will reply from the counter.`
                : `We are closed right now — ${status.detail}. Send the message anyway; we answer before we open.`}
            </p>

            <ol className="steps">
              {reserveSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>

            <p className="reserve__note">
              Groups of eight or more: give us a day’s notice and we will set the long table by the window.
            </p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <form className="form" onSubmit={onSubmit} noValidate>
            <h3>Book a table</h3>

            <div className="form__row">
              <div className="field">
                <label htmlFor="name">Your name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Aarav"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="people">People</label>
                <select id="people" name="people" value={people} onChange={(event) => setPeople(event.target.value)}>
                  {PEOPLE.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form__row">
              <div className="field">
                <label htmlFor="date">Date</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  min={todayInIST()}
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="time">Time</label>
                <select id="time" name="time" value={time} onChange={(event) => setTime(event.target.value)}>
                  {SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field">
              <label htmlFor="note">Anything we should know?</label>
              <textarea
                id="note"
                name="note"
                placeholder="Window table if it is free, one high chair, a birthday at eight…"
                value={note}
                onChange={(event) => setNote(event.target.value)}
              />
            </div>

            <button className="btn btn-primary" type="submit">
              Send on WhatsApp
            </button>

            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}

            <p className="preview">
              <b>What will be sent:</b> {message.replace(/\n/g, ' · ')}
            </p>
            <p className="form__note">No payment, no booking fee. We confirm by reply.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
