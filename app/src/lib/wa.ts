import { cafe } from '../data/site';

/* wa.me takes the number with the country code and no punctuation, and the
   message as one URL-encoded parameter. Building it in one place means the
   header button, the reservation form and the mobile bar all send the same
   kind of link. */
export function waLink(text: string): string {
  return `https://wa.me/${cafe.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const bookText = `Hi ${cafe.name}, I'd like to book a table.`;
