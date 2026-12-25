/* The card. Prices are rupees, integers, and include taxes — the footnote under
   the menu says so. Tags are short: House, Veg, Egg, Spicy, New. */

export type Item = {
  name: string;
  price: number;
  desc?: string;
  tags?: string[];
};

export type Category = {
  id: string;
  label: string;
  blurb: string;
  items: Item[];
};

export const menu: Category[] = [
  {
    id: 'coffee',
    label: 'Coffee',
    blurb: 'One farm above Chamba. Roasted in a 1 kg drum every Tuesday, rested two days, ground to order.',
    items: [
      {
        name: 'Filter kaapi',
        price: 140,
        desc: 'Chicory blend, poured tall and served in a steel tumbler.',
      },
      {
        name: 'Flat white',
        price: 180,
        desc: 'Double shot, whole milk, no foam to hide behind.',
      },
      {
        name: 'Kafal iced latte',
        price: 220,
        desc: 'Cold espresso, milk and a spoon of kafal jam from Tehri.',
        tags: ['House'],
      },
      {
        name: '16-hour cold brew',
        price: 200,
        desc: 'Steeped overnight, served over one big cube.',
      },
      {
        name: 'Cortado',
        price: 160,
        desc: 'Equal parts espresso and steamed milk, in a small glass.',
      },
      {
        name: 'Pour over, single cup',
        price: 240,
        desc: 'Ask what is on the bar this week — it changes with the roast.',
        tags: ['New'],
      },
    ],
  },
  {
    id: 'chai',
    label: 'Chai & cold',
    blurb: 'For the people who came for the table, not the caffeine.',
    items: [
      { name: 'Masala chai', price: 90, desc: 'Boiled the long way, with ginger pounded in the mortar.' },
      { name: 'Kafal cooler', price: 190, desc: 'Kafal jam, lime, soda, a lot of ice.', tags: ['House'] },
      { name: 'Nimbu soda', price: 110, desc: 'Sweet, salted or mixed. Say which.' },
      { name: 'Hot chocolate', price: 180, desc: 'Dark, thick, 70% from a small shop in Mussoorie.' },
      { name: 'Butter tea', price: 120, desc: 'The mountain version. Salty, and it grows on you.' },
    ],
  },
  {
    id: 'kitchen',
    label: 'Kitchen',
    blurb: 'Sunita runs the kitchen. These are her family recipes, not a consultant’s.',
    items: [
      {
        name: 'Aloo ke gutke with poori',
        price: 160,
        desc: 'Garhwali street classic, jhangore ki chutney on the side.',
        tags: ['Veg', 'Spicy'],
      },
      {
        name: 'Mandua roti thali',
        price: 220,
        desc: 'Finger-millet roti, bhatt ki churkani, ghee, salad.',
        tags: ['Veg'],
      },
      {
        name: 'Pahadi maggi',
        price: 120,
        desc: 'Local herbs, tomato, and a fried egg for ₹30 more.',
        tags: ['Egg'],
      },
      {
        name: 'Steamed momos, eight',
        price: 150,
        desc: 'Veg or chicken, with a fiery tomato chutney.',
        tags: ['Spicy'],
      },
      {
        name: 'Bhatt ki churkani bowl',
        price: 190,
        desc: 'Black soybean curry, rice, and a spoon of ghee on top.',
        tags: ['Veg'],
      },
      {
        name: 'Egg bhurji on toast',
        price: 150,
        desc: 'Breakfast until noon, and again after four.',
        tags: ['Egg'],
      },
    ],
  },
  {
    id: 'bakes',
    label: 'Bakes',
    blurb: 'Baked at seven, gone by noon most days. When it is over, it is over.',
    items: [
      { name: 'Butter croissant', price: 130, desc: 'Laminated over two days, baked at 7 am.' },
      { name: 'Banana walnut loaf', price: 110, desc: 'A thick slice, warmed if you ask.' },
      { name: 'Sea-salt chocolate cookie', price: 80, desc: 'Soft middle, crisp edge.' },
      {
        name: 'Bal mithai brownie',
        price: 140,
        desc: 'Kumaoni mithai folded through, served warm.',
        tags: ['House'],
      },
      { name: 'Cinnamon knot', price: 120, desc: 'Cardamom in the sugar, not cinnamon alone.' },
    ],
  },
];

export const menuNotes = [
  'Prices include taxes.',
  'Oat milk ₹30 extra.',
  'Filter water is free, always.',
];
