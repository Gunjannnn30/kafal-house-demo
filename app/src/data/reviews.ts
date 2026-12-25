export type Review = {
  id: string;
  name: string;
  initials: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  ordered: string;
  visits: string;
};

export const reviews: Review[] = [
  {
    id: "r1",
    name: "Meher Ahluwalia",
    initials: "MA",
    rating: 5,
    date: "18 December 2026",
    title: "The filter kaapi is the real thing",
    body: "I have been looking for a filter coffee in Dehradun that is not just hot milk with a brown tint. This one is pulled between two tumblers and arrives with the foam still standing. I had it with the butter croissant, which shattered properly, and stayed two hours reading by the window. Nobody hurried me.",
    ordered: "Filter kaapi, butter croissant",
    visits: "Visited 4 times",
  },
  {
    id: "r2",
    name: "Rohit Bisht",
    initials: "RB",
    rating: 5,
    date: "9 December 2026",
    title: "The pahadi thali tastes like my grandmother's kitchen",
    body: "Kafuli, bhatt ki churkani and aloo ke gutke on one plate, with mandua roti and a spoon of ghee on top. I grew up in Pauri and this is the closest I have found in the city. The churkani is dark and slow-cooked the way it should be. Generous for ₹320.",
    ordered: "Pahadi thali, masala chai",
    visits: "Visited 7 times",
  },
  {
    id: "r3",
    name: "Ananya Semwal",
    initials: "AS",
    rating: 4,
    date: "2 December 2026",
    title: "Best place to work for a few hours",
    body: "Fast wifi, plug points along the long table, and nobody minds if you order one coffee and sit. Ask for the window table. The only reason it is not five stars is that it gets loud between 5 and 7, when the bakery counter fills up.",
    ordered: "Kafal iced latte, banana bread",
    visits: "Visited 12 times",
  },
  {
    id: "r4",
    name: "Kabir Nautiyal",
    initials: "KN",
    rating: 5,
    date: "24 November 2026",
    title: "Bal mithai brownie is a very good idea",
    body: "I did not expect a Kumaoni sweet to work inside a brownie, but the sugar coating on the bal mithai gives it a crunch the middle does not have. Warm, with the cold brew on the side. The staff offered to warm it again when I let it go cold talking.",
    ordered: "Bal mithai brownie, cold brew",
    visits: "Visited 3 times",
  },
  {
    id: "r5",
    name: "Priya Rawat",
    initials: "PR",
    rating: 5,
    date: "16 November 2026",
    title: "Booked the corner for a birthday, they were lovely",
    body: "Eight of us on a Saturday. I messaged on WhatsApp a day earlier and they kept the corner table with the plants. They brought the cheesecake out with a candle without being asked twice. The bill was fair and they split it four ways without sighing.",
    ordered: "Blueberry cheesecake, cortado, cappuccino",
    visits: "Visited 2 times",
  },
  {
    id: "r6",
    name: "Devansh Joshi",
    initials: "DJ",
    rating: 4,
    date: "3 November 2026",
    title: "Coffee is excellent, come before the croissants go",
    body: "The pour over changes weekly and the person at the bar will tell you what it is and where it came from. Go before noon if you want a croissant; by four they are usually done. The Maggi with mountain cheese is a silly order that turns out to be the right one on a cold day.",
    ordered: "Pour over, maggi, almond croissant",
    visits: "Visited 5 times",
  },
];
