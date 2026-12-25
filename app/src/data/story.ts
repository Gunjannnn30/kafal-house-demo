/* The words that are not the menu: why the place exists, how a day runs, and
   what regulars say. Kept apart from the components so they can be edited
   without opening any code. */

export const story = {
  label: 'The house',
  heading: 'Named after a berry that grows an hour above us.',
  paragraphs: [
    'Kafal is the Garhwali name for the bayberry that ripens on the ridges above Mussoorie in May. It is tart, dark and impossible to ship, which is exactly why we built a café around it instead of a shop.',
    'We opened in 2019 with twelve tables and one rule: nobody gets hurried out of a chair. The beans come from a single farm above Chamba and are roasted in a 1 kg drum on Tuesdays. The kitchen is Sunita’s — she grew up in Pauri, and the gutke, the bhatt and the jhangore chutney are her family recipes.',
    'Students come at four and leave at eight. That is the point of the room.',
  ],
  quote: '“The best table in Dehradun is the one by the window at four in the afternoon, when the light comes across the ridge.”',
  quoteBy: 'A regular, in the guest book',
  facts: [
    { k: 'Roasted', v: 'In-house, 1 kg drum, Tuesdays' },
    { k: 'Kitchen', v: 'Garhwali and Kumaoni home cooking' },
    { k: 'Room', v: 'Twelve tables, plugs at every one' },
  ],
};

export const why = [
  {
    n: '01',
    title: 'Roasted here, weekly',
    body: 'Green beans from a single farm above Chamba, roasted in a 1 kg drum every Tuesday morning. If it is more than ten days old, it does not go in your cup.',
  },
  {
    n: '02',
    title: 'A chair is yours for the afternoon',
    body: 'No time limit, no minimum order, plugs at every table and Wi-Fi that holds a call. Students come at four and leave at eight. That is the point.',
  },
  {
    n: '03',
    title: 'Cooked the way home cooks it',
    body: 'The kitchen is run by Sunita, who grew up in Pauri. The gutke, the bhatt and the jhangore chutney are her family recipes, not a menu consultant’s.',
  },
];

export const day = [
  { time: '7:00 am', what: 'The oven goes on', note: 'Croissants and the banana loaf, before anyone is in.' },
  { time: '8:00 am', what: 'Doors open', note: 'Filter kaapi, eggs, and the first of the morning regulars.' },
  { time: '11:00 am', what: 'The long tables fill', note: 'Laptops out. Nobody is asked how long they are staying.' },
  { time: '2:00 pm', what: 'Kitchen slows down', note: 'Bakes come out of the case and the room goes quiet.' },
  { time: '4:00 pm', what: 'Students arrive', note: 'Plugs, Wi-Fi, cold brew, and the window seat argument.' },
  { time: '7:30 pm', what: 'Dinner service', note: 'Thalis, momos and the pahadi plates come off the pass.' },
  { time: '10:00 pm', what: 'Last cup', note: 'The lights go down slowly. Nobody is rushed out.' },
];

export const reviews = [
  {
    quote:
      'I came for one coffee and stayed for a semester. They never once asked me to order something else to keep the table.',
    name: 'Ritika S.',
    meta: 'Regular since 2021',
  },
  {
    quote:
      'The gutke taste like my grandmother’s, which is not a thing I expected to say about a café on Rajpur Road.',
    name: 'Anmol B.',
    meta: 'Sunday lunch, most weeks',
  },
  {
    quote:
      'Best flat white in Dehradun, and the only place where the Wi-Fi survives a two-hour call.',
    name: 'Devansh K.',
    meta: 'Works from the corner table',
  },
];

export const reserveSteps = [
  'Fill in the details — it takes ten seconds.',
  'The button opens WhatsApp with the message written for you.',
  'We reply to confirm. No payment, no booking fee, no account.',
];
