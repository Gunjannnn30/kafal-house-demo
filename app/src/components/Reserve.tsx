import { useMemo, useState } from 'react';
import { cafe } from '../data/site';
import { useStatus } from '../lib/open';
import { waLink } from '../lib/wa';

const PEOPLE = ['1', '2', '3', '4', '5', '6', '7', '8 or more'];
const SLOTS = ['8:00 am', '9:00 am', '10:00 am', '11:00 am', '12:00 pm', '1:00 pm', '2:00 pm', '3:00 pm', '4:00 pm', '5:00 pm', '6:00 pm', '7:00 pm', '8:00 pm', '9:00 pm'];

function todayInIST(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
}

function prettyDate(value: string): string {
  if (!value) return '';
  return new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).format(
    new Date(`${value}T12:00:00`),
  );
}

export function Reserve() {
  const status = useStatus();
  const [name, setName] = useState('');
  const [people, setPeople] = useState('2');
  const [date, setDate] = useState(todayInIST());
  const [time, setTime] = useState('7:00 pm');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  const message = useMemo(() => {
    const lines = [`Hi ${cafe.name}, I'd like to book a table for ${people} on ${prettyDate(date)} at ${time}.`];
    if (name.trim()) lines.push(`Name: ${name.trim()}`);
    if (note.trim()) lines.push(`Note: ${note.trim()}`);
    return lines.join('\n');
  }, [name, people, date, time, note]);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!date || date < todayInIST()) {
      setError('Pick today or a date after today.');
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
        <div>
          <h2 className="h2" id="reserve-heading">
            Book a table
          </h2>
          <p className="muted" style={{ marginTop: '0.7rem', maxWidth: '38ch' }}>
            {status.open
              ? `We are open now, ${status.detail}. Send the details and someone replies from the counter.`
              : `We are closed right now — ${status.detail}. Send it anyway; we answer before we open.`}
          </p>
          <ul className="muted" style={{ marginTop: '1.25rem', paddingLeft: '1.1rem', fontSize: 'var(--t-sm)', display: 'grid', gap: '0.45rem' }}>
            <li>No payment, no booking fee, no account.</li>
            <li>Groups of eight or more: a day’s notice sets the long table.</li>
            <li>Tables are held for twenty minutes past the booking time.</li>
          </ul>
        </div>

        <form className="form" onSubmit={onSubmit} noValidate>
          <div className="form__row">
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" type="text" autoComplete="name" placeholder="Aarav" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="people">People</label>
              <select id="people" value={people} onChange={(e) => setPeople(e.target.value)}>
                {PEOPLE.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form__row">
            <div className="field">
              <label htmlFor="date">Date</label>
              <input id="date" type="date" min={todayInIST()} value={date} onChange={(e) => setDate(e.target.value)} required />
            </div>
            <div className="field">
              <label htmlFor="time">Time</label>
              <select id="time" value={time} onChange={(e) => setTime(e.target.value)}>
                {SLOTS.map((slot) => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="note">Anything we should know?</label>
            <textarea id="note" placeholder="Window table, a high chair, a birthday at eight…" value={note} onChange={(e) => setNote(e.target.value)} />
          </div>
          <button className="btn btn-red" type="submit">
            Send on WhatsApp
          </button>
          {error && <p className="error" role="alert">{error}</p>}
          <p className="preview">
            <b>What will be sent:</b> {message.replace(/\n/g, ' · ')}
          </p>
          <p className="form__note">We confirm by reply.</p>
        </form>
      </div>
    </section>
  );
}
