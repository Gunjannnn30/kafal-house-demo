import { useEffect, useState } from 'react';
import { hours } from '../data/site';

/* The café runs on India Standard Time. Rather than trusting the visitor's
   clock (a phone abroad would say the wrong thing), every calculation is done
   on IST parts pulled out of Intl, which knows the timezone rules. */

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const LONG_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export type Status = {
  open: boolean;
  closingSoon: boolean;
  label: string;
  detail: string;
  progress: number;
  today: number;
  minutesLeft: number;
  clock: string;
};

function istParts(date = new Date()): { day: number; minutes: number; clock: string } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const day = Math.max(0, WEEKDAYS.indexOf(get('weekday')));
  const hour = Number(get('hour')) % 24;
  const minute = Number(get('minute'));
  return { day, minutes: hour * 60 + minute, clock: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}` };
}

export function clock(minutes: number): string {
  const h24 = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  const suffix = h24 >= 12 ? 'pm' : 'am';
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  return m === 0 ? `${h} ${suffix}` : `${h}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function dayName(index: number, long = false): string {
  return (long ? LONG_DAYS : WEEKDAYS)[index] ?? '';
}

export function statusAt(now = new Date()): Status {
  const { day, minutes, clock: clockText } = istParts(now);
  const today = hours[day];
  const isOpen = minutes >= today.open && minutes < today.close;

  if (isOpen) {
    const minutesLeft = today.close - minutes;
    const span = today.close - today.open;
    return {
      open: true,
      closingSoon: minutesLeft <= 45,
      label: minutesLeft <= 45 ? 'Closing soon' : 'Open now',
      detail: `till ${clock(today.close)}`,
      progress: Math.min(1, Math.max(0, (minutes - today.open) / span)),
      today: day,
      minutesLeft,
      clock: clockText,
    };
  }

  // Closed: find the next service, today later or on a following day.
  let offset = minutes < today.open ? 0 : 1;
  let next = hours[(day + offset) % 7];
  while (next.open >= next.close) {
    offset += 1;
    next = hours[(day + offset) % 7];
  }
  const when = offset === 0 ? '' : offset === 1 ? 'tomorrow ' : `${LONG_DAYS[(day + offset) % 7]} `;
  return {
    open: false,
    closingSoon: false,
    label: 'Closed',
    detail: `opens ${when}${clock(next.open)}`,
    progress: 0,
    today: day,
    minutesLeft: 0,
    clock: clockText,
  };
}

/* Re-renders every half minute so the pill, the board and the hours table are
   never more than thirty seconds stale. */
export function useStatus(): Status {
  const [status, setStatus] = useState<Status>(() => statusAt());
  useEffect(() => {
    const id = window.setInterval(() => setStatus(statusAt()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}

export function hoursLabel(index: number): string {
  const { open, close } = hours[index];
  return `${clock(open)} – ${clock(close)}`;
}

export function kitchenClose(index: number): string {
  return clock(hours[index].close - 30);
}
