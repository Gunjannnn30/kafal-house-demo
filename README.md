# Kafal House — a café website, built like a restaurant page on a delivery app, with video, a working cart and a checkout

**Live:** https://gunjannnn30.github.io/kafal-house-demo/

Kafal House is a made-up café on Rajpur Road, Dehradun. This repository is its website: a search-led hero, a collection row, a filterable grid of dishes with photographs, ratings, prices and live opening hours, an offer band, a reservation form that sends a WhatsApp message, and a footer built like a listings site's.

It is a **sample site**. The phone number, address, prices and reviews are placeholders. The design, the code and the copy are real, and the whole thing is built so a real café could take it over by editing two files.

---

## 1. Why this exists

Most small businesses in India that want a website get one of two things: a WordPress install with a stack of plugins nobody maintains, or a ₹15,000 template that breaks the first time the menu changes. Meanwhile the things a café actually needs are few and fixed:

1. Are you open right now, and until when?
2. What do you sell, and what does it cost?
3. Where are you, and how do I call you?
4. Can I book a table without phoning during service?

None of those need a database, and all of them need to look right on a phone, because that is where the customer is standing when they search. So this project has two jobs:

- **It is a demonstration.** It shows a real business page — typography, layout, responsive behaviour, accessibility, copy, live state — not a project card about one.
- **It is a reusable template.** Everything a client would change lives in `app/src/data/` (hours, address, phone, menu) and one CSS file (colours, type). Section 8 is the handover document.

The design brief: **the page you land on after opening one restaurant.** The structure a food-delivery site uses — location and search in the header, tabs for delivery / dine-out / takeaway, a collection row, filter chips, and cards that carry a photograph, a rating, the cuisine tags, the price, the area and the distance — applied to a single café. It reads as somewhere you can order from or walk into, which is what a local business actually needs. Photographs are free-to-use Unsplash stand-ins; a real client replaces them with their own.

---

## 2. What is on the page

| Section | What it does |
| --- | --- |
| Header | Wordmark, section links, a live "Open now / Closed" pill, and a booking button. On a phone it collapses to a full-screen menu. |
| Header | Wordmark, a location pill, a search box that filters the menu as you type, the section links, and a cart button that shows how many items are in it. |
| Tabs | Delivery / Dine-out / Takeaway, with the open state shown on the dine-out tab. |
| Restaurant head | Breadcrumb, the café's name, two rating chips with counts, the cuisines, the address, open or closed right now in Indian time, the phone, and the action pills. |
| Photo strip | One large photograph of the room, two smaller ones beside it. |
| Tabs | Overview, Order Online, Menu, Book a Table, Photos. |

| Menu | A sticky category list with item counts, a search within the menu, and 24 dish cards: a real photograph, a veg or non-veg mark, the name, price, serving size, description, a badge, and an ADD button that becomes a quantity stepper. |
| Cart | Item lines with steppers, Clear, and a bill: item total, GST at 5%, and the total. The cart survives a reload. |
| Checkout | A summary, a plain note that this is a demo with no payment taken, and a button that sends the order to the café on WhatsApp. |

| The house | Why the café is called Kafal, plus the week's hours with today marked. |
| Visit | Address, phone, a photograph of the counter and a link to the map. |
| Reserve | A form that composes a WhatsApp message: name, people, date, time, note. |
| Footer | Wordmark, country and language selects, four link columns, social icons, address, and the legal line with the sample-site note. |
| Mobile bar | Two fixed buttons on a phone: Call and Book a table. |

---

## 2b. Video, checkout, reviews and the palette

| Part | What it does |
| --- | --- |
| Hero video | A muted, looping clip of coffee being poured, with a poster frame. Under reduced motion the poster still is shown instead of a playing video. |
| The cafe section | Three more clips: the roaster, the beans, and the sign on Rajpur Road after dark, each with a caption. |
| Checkout | Three steps: delivery or pickup with an address form; a payment method (UPI, card, netbanking, or pay at the cafe) with its own fields; then a confirmation with an order number, an ETA and the bill. It is a demo: nothing is charged, nothing is stored, nothing leaves the page. |
| Reviews | Six sample reviews with ratings, dates and what each guest ordered, under a visible note that the cafe is fictional. |
| Photos | Nine photographs of the room, the counter, the terrace and the people who work there. |
| Palette | Deep pine green, warm cream, burnt amber and clay. No red and white. |

All four video clips come from Pexels under their free licence and are committed to the repository, so the page never asks another server for them.

## 3. How the repository is laid out

GitHub Pages serves this repository from `main`, folder `/`, so **the repository root is the published site**. The built files have to sit next to the source.

```
/                         the built site, served by GitHub Pages
  index.html              the page itself
  assets/                 the built JavaScript, CSS and fonts, named with a content hash
  .nojekyll               tells GitHub Pages to serve the files as they are
  app/                    the source project that builds everything above
    index.html            the template Vite starts from
    package.json          the dependency list and the scripts
    vite.config.ts        build settings, including the base path
    tailwind.config.ts    the design tokens handed to Tailwind
    postcss.config.js     the CSS pipeline
    tsconfig.json         TypeScript settings
    src/
      main.tsx            mounts React onto the page
      App.tsx             the order of the sections
      styles.css          fonts, tokens, and every component style
      data/site.ts        name, address, phone, hours, nav, facts
      data/menu.ts        the menu
      data/story.ts       story, why cards, day timeline, reviews
      lib/open.ts         the open/closed logic
      lib/wa.ts           the WhatsApp link builder
      components/         one file per section
      assets/photos/      the photographs (Unsplash, free to use)
      assets/fonts/       the two self-hosted typefaces
```

**Rule:** everything in the root that is `index.html`, `assets/` or `.nojekyll` is build output. Do not edit it by hand. Edit `app/` and rebuild.

---

## 4. The tech stack, in detail

Each piece below is here for a reason. If a piece were removed, the sentence after it would stop being true.

**Node.js and npm.** Node runs JavaScript outside a browser; npm is its package manager. They are only needed to build the site, never to visit it. `npm install` reads `package.json` and downloads the tools into `node_modules/` (never committed).

**React 18.** The page is built from components: small functions that return a piece of the page. React is what lets the menu re-filter, the open state update itself and the form preview update as you type, without writing DOM code by hand. A component is a function; its *props* are the inputs it receives; its *state* is the memory it keeps between renders (`useState`).

**TypeScript.** JavaScript plus types. A type says what shape a value has — `Item` in `menu.ts` says every dish has a `name`, a `price` and an optional `desc` and `tags`. If a component asks for `item.prce`, the build fails before anything ships. Types cost nothing at runtime: they are erased.

**Vite 5.** The dev server and the bundler. In development it serves files as the browser asks for them, so a change appears in under a second. For production it *bundles*: it follows every import, throws away what is unused, and writes a small number of files into `dist/`. Each output file gets a **content hash** in its name (`index-DxQCsyvW.js`) — the name changes when the content changes, which is how browsers can cache the file forever and still never show a stale copy.

**Tailwind CSS 3.** A utility-first CSS framework: instead of writing new class names, you compose small ones (`flex`, `gap-4`, `text-sm`). Its real value here is the config file: `tailwind.config.ts` maps the whole design system — colours, type sizes, spacing — onto CSS variables, so no component can quietly invent a font size that is not in the scale.

**PostCSS and Autoprefixer.** PostCSS runs plugins over the CSS. Autoprefixer adds the vendor prefixes older browsers need, so the source stays clean.

**CSS custom properties (variables).** `--paper`, `--ink`, `--forest`, `--t-clamp`… defined once in `:root` in `styles.css` and used everywhere. One edit changes the palette across the site, including inside the SVG illustrations, which read the same variables.

**Self-hosted font.** One typeface: **Inter**, in three weights, downloaded into `src/assets/fonts/` and declared with `@font-face`, so the page never asks a third-party server for a font. `font-display: swap` means text is readable immediately in a fallback and swaps when the file arrives. One family, one scale: the page sets sizes from the `--t-*` tokens and nothing invents its own.

**Photography.** Seven JPEGs in `src/assets/photos/`, imported as modules so Vite hashes them and rewrites the URLs for the base path. They are sized and compressed before they go in (the largest is 470 kB), served from the same origin, and every one has real `alt` text. `object-fit: cover` crops them to the layout box instead of stretching them, and `loading="lazy"` keeps the ones below the fold off the first paint.

**SVG for the interface.** Icons and the arrow are inline SVG: paths in the markup, about 200 bytes each, no sprite sheet and no icon font.

**GitHub Pages.** Static hosting straight from the repository: no server, no database, no build minutes. It serves whatever is committed to `main`.

**`.nojekyll`.** GitHub Pages runs Jekyll (a blog engine) over the files by default. This empty file turns that off, so files and folders starting with an underscore are served as-is.

---

## 5. How the page actually works

**Open, closed, and "closing soon"** (`src/lib/open.ts`). The café's hours are seven pairs of minutes from midnight in `site.ts`. `statusAt()` reads the current time *in Asia/Kolkata* through `Intl.DateTimeFormat`, so a visitor in another timezone still sees Dehradun's real state; it then compares that time with today's service, works out the next opening if the café is shut, and returns a label, a detail line and how far through the day the service is. `useStatus()` re-runs it every 30 seconds, so a page left open all evening stays correct.

**The menu** (`src/data/menu.ts` → `components/MenuSection.tsx`). Categories and dishes are data. The active tab and the search text are the only state; everything else is derived from them with `useMemo`, which recomputes the filtered list only when one of those two changes. Prices are integers and the ₹ sign is added at render.

**The reservation form** (`components/Reserve.tsx`). There is no server and no database. The form builds the exact message a person would have typed, shows it live in a preview box, and on submit opens `https://wa.me/<number>?text=<message>` in a new tab — WhatsApp's own "send a message" link. Validation is two rules: the name cannot be blank, and the date cannot be in the past. `todayInIST()` uses the `en-CA` locale because it formats dates as `YYYY-MM-DD`, which is exactly what `<input type="date">` expects.

**Reveals** (`components/Reveal.tsx`). Each block observes itself with `IntersectionObserver` and adds a class the first time it enters the viewport, then disconnects. That is cheaper than a scroll listener, and `prefers-reduced-motion` turns the whole thing off in CSS.

**The drawer** (`components/Nav.tsx`). The mobile menu is a full-screen panel, not a dropdown. Opening it locks the page behind it (`body { overflow: hidden }`), Escape closes it, and it is a sibling of the header rather than a child — a `backdrop-filter` on the header would otherwise become the containing block for a fixed-position child and trap the panel inside the 72-pixel header.

---

## 6. How to run it

```bash
cd app
npm install        # once
npm run dev        # http://localhost:5173/kafal-house-demo/
npm run build      # type-check, then build into app/dist
npm run preview    # serve the built output to check it
```

The dev server serves the site under `/kafal-house-demo/`, because that is the base path the build uses (see below). Opening `http://localhost:5173/` without the folder will give a 404 — that is the base path doing its job, not a bug.

---

## 7. How to deploy

Two rules, and breaking either one gives you a blank page:

1. **The base path is `/kafal-house-demo/`.** The site lives in a subfolder of `gunjannnn30.github.io`, so every asset URL must start with that folder. It is set once in `vite.config.ts` (`base`). Rename the repository and this string has to change with it.
2. **The build output goes to the repository root.** Pages serves `main`, folder `/`. So after `npm run build`:

```bash
cd app && npm run build
rm -rf ../assets ../index.html
cp -r dist/index.html dist/assets ..
```

Then commit and push. Pages rebuilds in about a minute; the commit itself is the deploy.

---

## 8. Changing it for a real café

Everything below is a single edit. Nothing else in the code hard-codes a business fact.

| What | Where |
| --- | --- |
| Name, address, phone, email, map link | `app/src/data/site.ts` → `cafe` |
| Opening hours | `app/src/data/site.ts` → `hours` (minutes from midnight, Sunday first) |
| The ticker lines, the three hero facts | `app/src/data/site.ts` |
| Menu categories, dishes, prices, tags | `app/src/data/menu.ts` |
| Story, quote, why cards, day timeline, reviews | `app/src/data/story.ts` |
| Colours, type scale, spacing, corner radii | `app/src/styles.css` → `:root` |
| Fonts | `app/src/assets/fonts/` and the `@font-face` block |
| The photographs | `app/src/assets/photos/` — swap in the client's own, keeping the same file names |
| The "Sample site" note | `app/src/components/Footer.tsx` — delete it for a real client |

Two things to do beyond the data: replace the placeholder phone number in `site.ts` (`phoneHref` and `whatsapp` are separate — one is `tel:`, the other is digits only for `wa.me`), and delete the sample note in the footer.

---

## 9. Accessibility and performance

- Semantic landmarks (`header`, `main`, `section`, `footer`), one `h1`, and headings in order.
- Every form field has a real `<label>`; the search box has an accessible name; errors are announced with `role="alert"`.
- The open/closed state is `aria-live="polite"`, so a screen reader hears it change rather than reading a stale value.
- Colour contrast is checked against the cream background: body text is `#4C433B` on `#FBF5EC` (about 8:1), headings are near-black.
- Focus is always visible: `:focus-visible` draws a 2px clay outline offset from the element.
- `prefers-reduced-motion` disables the reveals, the marquee, the rotating stamp and the pulsing dot.
- No tracking, no cookies, no third-party requests. The only network requests are the page's own files.
- The page is about 1.6 MB of photographs plus two fonts and 56 kB of gzipped JavaScript, and every photograph is lazy-loaded below the fold.

---

## 10. Glossary

**Base path** — the folder a site is served from. `https://example.com/kafal-house-demo/` has the base `/kafal-house-demo/`.

**Bundle** — the single file (or few files) a bundler produces from many source files.

**Component** — a function that returns part of a page. **Props** are its inputs; **state** is what it remembers between renders.

**Content hash** — the random-looking part of a built filename (`index-DxQCsyvW.js`), derived from the file's contents. Change the file, change the name, and browsers fetch the new one.

**CSS custom property** — a variable written `--name: value` and read with `var(--name)`.

**Derived value** — something computed from state rather than stored. The filtered menu is derived; the search text is state.

**IntersectionObserver** — a browser API that tells you when an element enters or leaves the viewport.

**`nojekyll`** — an empty file that stops GitHub Pages from running Jekyll over the site.

**Optical size** — a font axis that adjusts letterforms for the size they are set at, so large text is drawn finer than small text.

**Static site** — a site made of files that are served as they are, with no server-side code running per request.

**Utility class** — a CSS class that does one thing (`flex`, `mt-4`), composed in the markup instead of writing a new rule.

**Variable font** — one font file that contains a range of weights or widths, instead of a separate file for each.

**`viewBox`** — the coordinate system an SVG is drawn in; the SVG then scales to whatever size the layout gives it.

**`wa.me`** — WhatsApp's link format for opening a chat with a pre-filled message: `https://wa.me/<number>?text=<message>`.

---

## 11. Frequently asked questions

**Is the café real?**
No. Kafal House is invented for this demo. The address, phone number, prices and reviews are placeholders, and the footer says so.

**Where does the reservation go?**
Nowhere yet: the form opens WhatsApp with the message written, and a person sends it. That is deliberate — a café with one phone does not need a booking database, and a form that silently emails a dead inbox is worse than no form.

**Why is the phone number in two formats?**
`phoneHref` is `tel:+91…` for the Call button; `whatsapp` is digits only, because `wa.me` rejects spaces, plus signs and brackets.

**Where do the photographs come from?**
Unsplash, whose licence allows free commercial use without attribution. They are stand-ins for a real café's own photography; the handover table says which folder to replace. They are committed to the repository rather than hot-linked, so the site makes no third-party requests and cannot break when someone else's CDN changes.

**Why does the open/closed state use Indian time instead of the visitor's?**
The café is in Dehradun. A visitor checking from Dubai should see Dehradun's hours, not their own.

**Why is the menu in a data file and not in the markup?**
So the search and the tabs have something to filter, and so a price change is one character rather than an HTML edit in three places.

**Why not use Next.js?**
Nothing here needs a server. A static build is faster to load, free to host, and has no runtime to keep patched.

**Why is there an `app/` folder inside the published site?**
The repository root has to hold the built files for Pages to serve them, and the source has to live somewhere. `app/` is that somewhere, and the build never touches it.

**The page is blank after I renamed the repository. What happened?**
The base path in `vite.config.ts` still points at the old folder name. Change it and rebuild.

**Why does the built CSS have class names I have never seen?**
Tailwind generates only the utilities the markup actually uses, so the CSS is small. If a class only exists inside a string built at runtime, Tailwind cannot see it — keep class names literal.

**Can I add a real booking backend later?**
Yes. `Reserve.tsx` is one `onSubmit` handler; swap the `window.open(...)` for a `fetch` to your endpoint and keep the same form state and validation.

---

## 12. Design notes

- **One palette, two typefaces, one scale.** Cream paper, near-black ink, forest green, clay. Sizes come from `--t-*` variables, spacing from `--s-*`-style tokens; nothing invents its own.
- **Rules instead of boxes.** Sections are separated by hairlines and space, not by cards with shadows. The one place a shadow appears is the thing that should float: the illustration and the reservation form.
- **The numbers are live.** The hours, the open state and the progress bar are computed, not typed. A static "Open 8–10" on a site that is closed at 3am is a small lie that costs trust.
- **Mobile is not a shrunken desktop.** The art moves above the headline, the nav becomes a full-screen panel, the menu becomes one column, and two buttons stick to the bottom where a thumb is.

---

**Built by Gunjan Jain.** Design and code are original; the business is fictional. If you want this for a real café, section 8 is the whole handover.
