/* Every fact a client would change lives here: the name, the address, the
   phone, the hours and the small numbers on the page. Nothing else in the
   code hard-codes a business detail. */

export type Service = { open: number; close: number }; // minutes from midnight

export const cafe = {
  name: 'Kafal House',
  sub: 'Coffee & Kitchen',
  road: 'Rajpur Road',
  city: 'Dehradun',
  street: '12 Rajpur Road, near the Clock Tower',
  area: 'Dehradun, Uttarakhand 248001',
  since: 2019,
  phone: '+91 90000 00000',
  phoneHref: 'tel:+919000000000',
  whatsapp: '919000000000', // country code + number, digits only, for wa.me links
  email: 'hello@kafalhouse.example',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Clock+Tower+Dehradun',
  roastDay: 2, // Tuesday, 0 = Sunday
  tables: 12,
  forTwo: '₹250',
} as const;

/* Index 0 is Sunday, 1 is Monday, and so on. Times are minutes from midnight
   so the open/closed logic never parses a string. */
export const hours: Service[] = [
  { open: 9 * 60, close: 22 * 60 }, // Sunday
  { open: 8 * 60, close: 22 * 60 }, // Monday
  { open: 8 * 60, close: 22 * 60 }, // Tuesday
  { open: 8 * 60, close: 22 * 60 }, // Wednesday
  { open: 8 * 60, close: 22 * 60 }, // Thursday
  { open: 8 * 60, close: 23 * 60 }, // Friday
  { open: 8 * 60, close: 23 * 60 }, // Saturday
];

export const kitchenLeadMinutes = 30;

export const nav = [
  { href: '#menu', label: 'Menu' },
  { href: '#house', label: 'The house' },
  { href: '#visit', label: 'Visit' },
  { href: '#reserve', label: 'Reserve' },
];

export const ticker = [
  'Single-origin, roasted here on Tuesdays',
  'Pahadi kitchen, family recipes',
  'No time limit on a chair',
  'Filter water is free, always',
  'Cards and UPI',
];

export const facts = [
  { label: 'Open', value: '8 am – 10 pm' },
  { label: 'Tables', value: '12, no time limit' },
  { label: 'For two', value: '₹250, coffee included' },
];
