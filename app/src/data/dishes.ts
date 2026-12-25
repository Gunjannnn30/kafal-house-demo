/* The listings: what a guest can order or sit down for. Shaped like a
   marketplace card — photo, rating, tags, price, area, opening state. */
import bakePhoto from '../assets/photos/bake.jpg';
import beansPhoto from '../assets/photos/beans.jpg';
import counterPhoto from '../assets/photos/counter.jpg';
import espressoPhoto from '../assets/photos/espresso.jpg';
import heroPhoto from '../assets/photos/hero.jpg';
import pourPhoto from '../assets/photos/pour.jpg';
import roomPhoto from '../assets/photos/room.jpg';

export type Dish = {
  name: string;
  photo: string;
  alt: string;
  rating: number;
  tags: string;
  price: string;
  priceNote: string;
  area: string;
  distance: string;
  offer?: string;
  badge?: string;
  search: string;
};

export const dishes: Dish[] = [
  {
    name: 'Filter kaapi',
    photo: pourPhoto,
    alt: 'Coffee being poured into a cup',
    rating: 4.6,
    tags: 'South Indian, Coffee, Breakfast',
    price: '₹140',
    priceNote: 'per cup',
    area: 'Rajpur Road, Dehradun',
    distance: '0.4 km',
    offer: 'Flat 10% OFF',
    search: 'filter kaapi coffee south indian breakfast',
  },
  {
    name: 'Kafal iced latte',
    photo: heroPhoto,
    alt: 'An iced latte on a table by the window',
    rating: 4.8,
    tags: 'Coffee, Cold brew, House special',
    price: '₹220',
    priceNote: 'per glass',
    area: 'Rajpur Road, Dehradun',
    distance: '0.4 km',
    offer: 'Flat 15% OFF',
    badge: 'Bestseller',
    search: 'kafal iced latte cold coffee house special',
  },
  {
    name: 'Cortado',
    photo: espressoPhoto,
    alt: 'Espresso running from a portafilter into a cup',
    rating: 4.7,
    tags: 'Coffee, Espresso, Quick bite',
    price: '₹160',
    priceNote: 'per cup',
    area: 'Rajpur Road, Dehradun',
    distance: '0.4 km',
    search: 'cortado espresso coffee',
  },
  {
    name: 'Butter croissant',
    photo: bakePhoto,
    alt: 'Croissants cooling on a tray',
    rating: 4.6,
    tags: 'Bakery, French, Breakfast',
    price: '₹130',
    priceNote: 'per piece',
    area: 'Rajpur Road, Dehradun',
    distance: '0.4 km',
    offer: 'Flat 10% OFF',
    search: 'butter croissant bakery french breakfast',
  },
  {
    name: 'Bal mithai brownie',
    photo: beansPhoto,
    alt: 'Dark roasted coffee beans',
    rating: 4.9,
    tags: 'Dessert, Kumaoni, Bakery',
    price: '₹140',
    priceNote: 'per slice',
    area: 'Rajpur Road, Dehradun',
    distance: '0.4 km',
    badge: 'Must try',
    search: 'bal mithai brownie dessert kumaoni bakery',
  },
  {
    name: 'The window table',
    photo: roomPhoto,
    alt: 'People sitting at tables in a warm cafe',
    rating: 4.7,
    tags: 'Dine-in, Café, Work friendly',
    price: '₹250',
    priceNote: 'for two',
    area: 'Rajpur Road, Dehradun',
    distance: '0.4 km',
    search: 'window table dine in cafe work friendly',
  },
  {
    name: 'The counter',
    photo: counterPhoto,
    alt: 'An espresso machine and chalkboard behind a counter',
    rating: 4.5,
    tags: 'Dine-in, Coffee bar, Roastery',
    price: '₹300',
    priceNote: 'for two',
    area: 'Rajpur Road, Dehradun',
    distance: '0.4 km',
    search: 'counter coffee bar roastery dine in',
  },
];

export const collections = [
  { title: 'Best coffee in Dehradun', count: 12, photo: pourPhoto },
  { title: 'Pahadi plates to try', count: 9, photo: roomPhoto },
  { title: 'Bakes out at seven', count: 6, photo: bakePhoto },
  { title: 'Tables to work from', count: 15, photo: counterPhoto },
];

export const filters = ['Filters', 'Offers', 'Rating: 4.5+', 'Pet friendly', 'Outdoor seating', 'Open now'];
