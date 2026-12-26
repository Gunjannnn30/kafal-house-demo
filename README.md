# Kafal House — a café website, built like a restaurant page on a food app, with video, a working cart and a checkout

**Live:** https://gunjannnn30.github.io/kafal-house-demo/

Kafal House is a made-up café on Rajpur Road, Dehradun. This repository is its website: a video hero, a full menu of 24 dishes with a photograph for each, a cart that adds up, a three-step checkout, a photo gallery of the room, six written reviews, a reservation form that sends a WhatsApp message, and a footer with real links.

It is a sample site. The café, the address, the phone number, the prices and the reviews are invented. The design, the code and the copy are real.

---

## Contents

1. [What this is, and what it is not](#1-what-this-is-and-what-it-is-not)
2. [Why I made it](#2-why-i-made-it)
3. [What you see, section by section](#3-what-you-see-section-by-section)
4. [Run it on your own machine](#4-run-it-on-your-own-machine)
5. [The stack, in detail](#5-the-stack-in-detail)
6. [How the cart works](#6-how-the-cart-works)
7. [How the checkout works](#7-how-the-checkout-works)
8. [How the menu data is organised](#8-how-the-menu-data-is-organised)
9. [How the search and the empty state work](#9-how-the-search-and-the-empty-state-work)
10. [How the video works](#10-how-the-video-works)
11. [How opening hours work in Indian time](#11-how-opening-hours-work-in-indian-time)
12. [Accessibility](#12-accessibility)
13. [Weight and speed](#13-weight-and-speed)
14. [How it deploys](#14-how-it-deploys)
15. [How to turn this into a real café's site](#15-how-to-turn-this-into-a-real-cafés-site)
16. [What is fake and what is real](#16-what-is-fake-and-what-is-real)
17. [What I tested](#17-what-i-tested)
18. [Frequently asked questions](#18-frequently-asked-questions)
19. [Glossary of every technical term used here](#19-glossary-of-every-technical-term-used-here)
20. [Skills this project uses](#20-skills-this-project-uses)
21. [Credits and licences](#21-credits-and-licences)

---

## 1. What this is, and what it is not

**It is** a single-page website for one café, built to look and behave like the page you land on when you open a restaurant inside a food-delivery app: the name, the ratings, the address, whether it is open, then the menu as the body of the page, with an ADD button on every dish, a cart that totals up, and a checkout.

**It is not:**

- a real business. There is no Kafal House on Rajpur Road. The phone number `+91 90000 00000` is a placeholder.
- a payment system. The checkout demonstrates the *flow* of paying. It never charges anything, never stores anything you type, and says so on every step.
- a backend. There is no server, no database and no login. Everything runs in the browser, and the whole site is static files.
- a template you can sell. It is one person's practice project, written to be read.

---

## 2. Why I made it

I wanted a portfolio piece that was not another dashboard or another to-do app. The things I actually wanted to get better at were these:

**State that has to stay correct.** A cart is the smallest honest version of a real application problem. Add an item, take one away, remove the last one, keep the number right in three places at once (the dish card, the cart panel, the button in the header), and make the total correct after a page reload. It is easy to get 90% right and embarrassing when the last 10% is wrong.

**A form that behaves.** The checkout has eleven fields across three steps with rules: a phone number that is ten digits, a pincode that is six, a UPI ID that looks like `name@bank`, a card number that is long enough. Writing validation that tells you *what* is wrong, on the step you are on, and not before, is the part of forms most people skip.

**Video on a page without ruining it.** Autoplaying video is usually a way to make a site slow. Doing it properly — a poster frame, muted, looping, and a still image instead of motion for anyone who has asked their system for reduced motion — is a small piece of craft I wanted to get right.

**Something that looks like a product.** The first two versions of this site were a design-led one-page site: big type, photographs, hairline rules. They looked like a portfolio piece, not like a website a café would actually use. The version you are looking at is built like a restaurant page on a delivery app, because that is the shape people already know how to use: search at the top, a list of things with a photo, a rating and a price, and a way to order in one tap. Getting from "looks designed" to "looks usable" was the most useful part of the whole exercise.

**Honesty in a demo.** The café is fictional, the reviews are written, the photographs are stock, the payments are simulated. Every one of those is said out loud on the page and in this file, in plain words, in the place where a visitor would look. A demo that pretends to be real is worse than no demo.

---

## 3. What you see, section by section

| Section | What it does | Where it lives |
| --- | --- | --- |
| Header | Wordmark, a location pill, a search box that filters the menu as you type, the section links, and a cart button that shows the item count | `components/Header.tsx` |
| Video hero | A muted, looping clip of coffee being poured, with the café's name, one paragraph, three facts (rating, open state, what kind of place it is) and three buttons over it | `components/HeroVideo.tsx` |
| Restaurant head | Breadcrumb, cuisines, address, open or closed right now in Indian time, the phone, two rating chips, and the action pills: Direction, Share, Reviews, Photos, Book a table, Order online | `components/RestHead.tsx` |
| Tabs | Order Online, The café, Photos, Reviews, Book a Table, Visit. Each one scrolls to its section | `components/RestHead.tsx` |
| Menu | A sticky category list with counts, a search within the menu, and 24 dish cards | `components/MenuPanel.tsx` |
| Dish card | Photograph, veg or non-veg mark, name, price, serving size, description, a Best seller or Must try tag, and an ADD button that becomes a − 1 + stepper | `components/MenuPanel.tsx` |
| Cart | Item lines with their own steppers, Clear, and a bill: item total, GST at 5%, and the total | `components/CartPanel.tsx` |
| Checkout | Three steps: delivery or pickup with an address form; a payment method with its own fields; a confirmation with an order number | `components/Checkout.tsx` |
| The café | Three more clips (the roaster, the beans, the sign after dark) and four facts about the room | `components/VideoStory.tsx` |
| Photos | Nine photographs of the room, the counter, the terrace and the people who work there | `components/Gallery.tsx` |
| Reviews | Six written reviews with ratings, dates and what each guest ordered, under a note that they are samples | `components/Reviews.tsx` |
| Book a table | A form that composes a WhatsApp message and opens it | `App.tsx` |
| Footer | Address, hours, working links to every section, an FAQ accordion, social links and the sample-site note | `components/Footer.tsx` |
| Mobile cart bar | On a phone, a bar at the bottom that opens the cart as a sheet | `App.tsx`, styles `.mbar`, `.sheet` |

---

## 4. Run it on your own machine

You need **Node.js 18 or newer**. Node is the program that runs JavaScript outside a browser; the build tools here are written in JavaScript and run on it. Install it from [nodejs.org](https://nodejs.org). To check what you have:

```bash
node --version     # should print v18.x or higher
npm --version      # npm ships with Node
```

Then, from the repository root:

```bash
cd app            # the source lives in app/, the built site lives at the root
npm install       # downloads the packages listed in package.json into node_modules/
npm run dev       # starts a local server, usually http://localhost:5173
```

`npm run dev` gives you a development server with **hot module replacement**: you save a file, the browser updates that part of the page without a reload. It is the fastest way to work.

To make the production build:

```bash
npm run build     # type-checks, then bundles into app/dist/
npm run preview   # serves app/dist/ locally so you can check the real build
npm run typecheck # TypeScript only, no build
```

**Why the source is in `app/` and the build output is at the root.** GitHub Pages serves a repository from its root (or from a `docs/` folder). It does not run a build. So the built files — `index.html` and `assets/` — are committed at the root, and the source sits in `app/` where it does not get served. After `npm run build`, the deploy step copies `app/dist/assets/*` into `/assets/` and `app/dist/index.html` to `/index.html`. That copy is the only manual step in the whole deploy, and section 14 spells it out.

---

## 5. The stack, in detail

### 5.1 Node.js

**What it is:** a runtime that lets JavaScript run outside a browser.

**Why it is here:** the tools that compile TypeScript, bundle the site and serve it locally are all Node programs. The site itself does not need Node at runtime — the browser only ever receives HTML, CSS, JavaScript, images and video.

**What it does here:** runs `vite`, `tsc` and `npm`.

### 5.2 npm, `package.json` and the lockfile

**What they are:** npm is the package manager that comes with Node. `package.json` is the shopping list and the command list for the project. `package-lock.json` records the exact version of every package that was installed, including the packages those packages depend on.

**Why the lockfile matters:** `package.json` says `"react": "^18.3.1"`, and the caret means "18.3.1 or any later 18.x". The lockfile pins the exact version so that your install and mine produce the same site. Without it, a build from six months ago and a build today can differ for reasons nobody can see.

**Two dependency lists:**

- `dependencies` — packages the built site needs at runtime. Here that is only `react` and `react-dom`.
- `devDependencies` — packages used to build or check the site, which never ship to the browser: `typescript`, `vite`, `@vitejs/plugin-react`, the React type definitions, and a few packages left over from earlier versions of this project (`tailwindcss`, `autoprefixer`, `postcss`, `@fontsource/*`). Those leftovers are unused; the styles are hand-written CSS and the fonts are self-hosted files. Removing them would shrink `npm install` a little, and is on the tidy-up list.

**Scripts** are short names for commands:

```json
"dev": "vite",
"build": "tsc --noEmit && vite build",
"preview": "vite preview",
"typecheck": "tsc --noEmit"
```

`npm run build` runs the type check *first*, so a type error stops the build instead of shipping a broken bundle.

### 5.3 Vite

**What it is:** the build tool. It runs the local development server and produces the production files.

**Why Vite and not something older:** Vite serves your source files to the browser as native ES modules during development, so the dev server starts in a fraction of a second no matter how big the project gets, and edits show up almost instantly. For production it uses Rollup to bundle everything into a small number of files.

**What it does in this project** (see `app/vite.config.ts`):

- `base: '/kafal-house-demo/'` — GitHub Pages serves this repository from a subfolder, so every URL the build writes has to start with `/kafal-house-demo/`. Get this wrong and the deployed site loads a blank page with 404s for every script.
- `build.target: 'es2019'` — the JavaScript syntax level to compile down to. `es2019` covers essentially every browser still in use.
- `assetsInlineLimit: 2048` — files smaller than 2 KB are inlined into the CSS or JavaScript as base64 instead of becoming separate requests.
- `assetsDir: 'assets'` — hashed files go in `assets/`.
- `cssCodeSplit: false` — all CSS goes into one file instead of one per component. With a single page, one stylesheet is fewer requests.

**Bundling, tree-shaking, minification, hashing** — four words that all happen at `npm run build`:

- **Bundling** joins many source files into a few output files.
- **Tree-shaking** drops code that nothing imports.
- **Minification** removes whitespace and shortens names: `styles.css` is 25 KB of readable CSS and about 20 KB minified.
- **Hashing** puts a fingerprint in the filename (`index-DTlkyAxB.js`). When the file changes, the name changes, so browsers can cache it forever and still get the new one. That is why the live page sometimes serves a stale file for a minute after a deploy: `index.html` itself is cached briefly by GitHub Pages, and it is `index.html` that points at the new hashed file.

### 5.4 React 18

**What it is:** a library for building a page out of components — small functions that return what a piece of the page should look like.

**Why React:** the cart, the search and the checkout are all cases where the page has to change in several places at once when one thing changes. With React you describe what the page should look like *for a given state*, and React works out what to change in the DOM. Doing that by hand with `document.querySelector` is where bugs like "the header count says 3 but the cart says 2" come from.

**How it is used here:**

- **Components** are files under `src/components/`. Each one is a function that takes **props** (inputs) and returns **JSX** (HTML-looking syntax that compiles to function calls).
- **State** is data a component owns and can change. `useState` is the hook for it. `App.tsx` owns the cart and the search text; `MenuPanel` owns which category is highlighted; `Checkout` owns which step you are on and what you have typed.
- **Lifting state up:** the cart lives in `App` because three separate places need to read it: the header button, the dish cards and the cart panel. If each kept its own copy they would drift apart.
- **`useEffect`** runs code after a render. It is used twice here: to save the cart to `localStorage` whenever it changes, and to add or remove the `no-scroll` class on `<body>` while a modal is open.
- **`useMemo`** caches a calculation between renders. The filtered menu is only recalculated when the search text changes, not on every keystroke elsewhere on the page.
- **`key`** props on lists (`key={dish.id}`) tell React which row is which, so adding an item does not make it re-render the whole list and lose the input focus.
- **Controlled inputs:** every input in the checkout has `value={form.name}` and `onChange`. React owns the value; the DOM follows. That is what makes validation and step-switching reliable.
- **StrictMode** in `main.tsx` double-invokes some functions in development on purpose, to surface side effects that are not safe to run twice. It does nothing in the production build.

### 5.5 TypeScript

**What it is:** JavaScript with types. You say what shape your data has, and a program (`tsc`) checks that you never use it wrongly.

**Why it earns its place here:** the cart is `Record<string, number>` — a lookup from dish id to quantity. With plain JavaScript, `cart[dishes.id]` where `dishes` is a typo returns `undefined`, which becomes `NaN` in the total, and the user sees `₹NaN`. TypeScript catches that before the code runs.

**Terms used in this repo:**

- **Type** and **interface** — a named description of an object's shape. `Dish` in `data/menu.ts` says a dish has an `id`, `name`, `price`, `desc`, `veg`, `photo` and optional `tag` and `serves`.
- **Union type** — a value that can be one of a fixed set: `"delivery" | "pickup"`, or `"upi" | "card" | "netbanking" | "counter"`. If you try to set a fifth payment method, the compiler stops you.
- **Optional property** — the `?` in `tag?: string` means the property may be missing.
- **`tsc --noEmit`** type-checks without producing files. That is what `npm run typecheck` runs, and what `npm run build` runs first.
- **`.tsx`** is the extension for a TypeScript file that contains JSX.

### 5.6 CSS

**What it is:** the language that styles the page. All of it is in `src/styles.css`, about 780 lines, hand-written.

**Why not Tailwind**, even though it is in `package.json`: a page with this many one-off shapes (a stepper overlapping a photograph, a sticky category rail, a sheet that slides up) reads more clearly as CSS with names than as long strings of utility classes. Tailwind is excellent for design systems with repeated tokens; this page is one screen with a lot of specific detail.

**The pieces that do real work here:**

- **Custom properties** (`--pine`, `--amber`, `--paper`) at the top of the file. The whole palette is eight lines; changing the site's colour is changing those lines.
- **CSS Grid** for the page layout: `grid-template-columns: minmax(0, 1fr) 340px` puts the menu and the cart side by side, and collapses to one column under 1040px. `minmax(0, 1fr)` rather than `1fr` is deliberate: a grid column will not shrink below its content's minimum width unless you say `minmax(0, …)`, which is what stops long dish names from blowing the layout out.
- **Flexbox** for rows: the header, the chips, the review card header.
- **Media queries** at 1040px, 900px and 700px. Those are the three points where something actually breaks: the cart stops fitting, the category rail becomes a horizontal strip, and the dish card's photograph has to get smaller.
- **`position: sticky`** for the header and the category rail, so both stay reachable while the menu scrolls.
- **`clamp()`** for type that scales with the window: `font-size: clamp(40px, 6.4vw, 76px)` means never smaller than 40px, never larger than 76px, and 6.4% of the window width in between.
- **`backdrop-filter: blur()`** for the frosted header and the chips over the video.
- **`transition`** on hover states, so the buttons and cards do not snap.

### 5.7 HTML

`index.html` is small and mostly a shell: `<html lang="en">`, a viewport meta tag so phones do not zoom out, a theme colour that tints the browser bar, the title, and `<div id="root">` where React mounts. Everything else is built by JavaScript. The one important detail for GitHub Pages is that the script tag points at `/kafal-house-demo/assets/index-*.js`, because of `base` in the Vite config.

### 5.8 Assets: images, video, fonts

- **Photographs** (10 of the café, 24 of dishes) are JPEG, cropped to fixed aspect ratios and compressed to about 40–80 KB each.
- **Video** is four MP4 files totalling 3.6 MB. Section 10 explains how they were made.
- **Fonts** are three weights of Inter in WOFF2, self-hosted in `assets/fonts/`. Self-hosting means no request to Google Fonts, no third-party cookie, and one less thing that can be slow or blocked.
- **`font-display: swap`** in the `@font-face` rules means text is drawn immediately in a fallback font and swaps when Inter arrives, instead of the page sitting blank.

### 5.9 The data layer

Four files in `src/data/`, deliberately separate from the components:

- `shop.ts` — the café: name, cuisines, address, phone, rating, price for two, opening hours, GST rate.
- `menu.ts` — four sections, 24 dishes, and a `dishById` lookup.
- `reviews.ts` — six reviews.
- `media.ts` — the video files and posters, and the gallery.

Keeping data out of components means a real café can change its menu by editing one file, and it means the components stay about layout and behaviour.

### 5.10 State management

`useState` in `App.tsx`, plus `localStorage` for persistence. No Redux, no Zustand, no context. Three pieces of state exist: the cart, the search text, and whether the cart sheet is open. A state library would be more machinery than the problem needs.

### 5.11 `Intl.DateTimeFormat` and time zones

The café's open state must be true in Dehradun even if the visitor is in London. `lib/hours.ts` asks `Intl.DateTimeFormat` for the current hour and minute **in `Asia/Kolkata`**, then compares them with the opening and closing hours:

```ts
const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false });
```

Using `new Date().getHours()` would have shown the *visitor's* clock, which is wrong for a café with one address.

### 5.12 `prefers-reduced-motion`

Some people get motion sickness from moving interfaces, and they can tell their operating system so. `matchMedia("(prefers-reduced-motion: reduce)")` reports that setting. When it is on, the hero and the café section render their poster frame instead of a playing video. Both components subscribe to changes, so flipping the setting takes effect without a reload.

### 5.13 HTML5 video, attribute by attribute

```html
<video src={hero.src} poster={hero.poster} autoplay muted loop playsinline preload="metadata" />
```

- **`autoplay`** starts it without a click. Browsers only allow that if the video is muted, which is the next attribute.
- **`muted`** is required for autoplay, and it is also the polite thing to do: nothing on this page should make noise on its own.
- **`loop`** repeats it, because a hero video is a moving photograph, not a film.
- **`playsinline`** stops iOS from taking the video full-screen when it starts.
- **`poster`** is the still image shown before the first frame decodes — which is what most people see on a slow connection, and what reduced-motion visitors see always.
- **`preload="metadata"`** fetches the duration and dimensions but not the whole file, so the hero does not compete with the menu for bandwidth on first load.

### 5.14 SVG icons inline

The map pin, the magnifier, the cup in the empty state, the tick in the pickup bar are inline SVG: a few lines of path data inside the markup. They scale cleanly, they take their colour from `currentColor`, and they cost no extra request. An icon font or an icon package would be a dependency and a download for six shapes.

### 5.15 Forms, validation and URL encoding

Every checkout field is a controlled input. On **Continue**, `validate(1)` checks only the address fields; on **Place order**, `validate(2)` checks the payment fields. Checking both at once is a classic bug: it was in this code an hour before it was fixed, and it meant the Continue button silently refused to move.

The rules, and why each exists:

- `form.name.trim().length < 2` — a name of one character is a typo, not a name.
- `/^[0-9]{10}$/.test(form.phone.replace(/\D/g, ""))` — strip everything that is not a digit, then require exactly ten. Indian mobile numbers are ten digits.
- `/^[0-9]{6}$/` for the pincode — Indian pincodes are six.
- `/^[\w.-]{2,}@[\w.-]{2,}$/` for UPI — `something@something`, which is the shape of a UPI ID.
- Card: at least 12 digits, expiry as `MM/YY`, CVV of 3 or 4 digits.

A **regular expression** (regex) is a pattern for matching text: `^` means start, `$` means end, `[0-9]{10}` means exactly ten digits.

`encodeURIComponent` is used on the WhatsApp message. It turns spaces, newlines, `&` and `₹` into percent-encoded text so the message survives being put inside a URL. Without it, a note containing `&` would cut the message off at that character.

### 5.16 Deep links

- **`tel:+91…`** opens the phone dialler on a phone.
- **`https://wa.me/<number>?text=<encoded>`** opens WhatsApp with a chat to that number and the message pre-filled. It does not send anything by itself: the visitor still has to press send.
- **Google Maps** link with the address as a query string opens directions.

### 5.17 Web Share and the clipboard

The Share pill calls `navigator.share()` where it exists (most phones), and falls back to copying the URL with `navigator.clipboard.writeText`. Both are wrapped so a refusal — a user cancelling the share sheet — does not throw an error into the console.

### 5.18 GitHub Pages, `.nojekyll` and the base path

GitHub Pages serves a repository as a website. By default it runs the files through **Jekyll**, a static-site generator that ignores files and folders whose names begin with an underscore. This project has none, but `.nojekyll` is committed anyway so that the deploy is predictable and files are served exactly as built.

The site is served from `https://gunjannnn30.github.io/kafal-house-demo/`, a subfolder, not a domain root. Every asset URL therefore has to include `/kafal-house-demo/`, which is what `base` in `vite.config.ts` does.

### 5.19 Git and the deploy key

The repository is `github.com/Gunjannnn30/kafal-house-demo`. Pushing over SSH uses a deploy key: a public key added to the repository with write access, and a private key kept on the machine doing the pushing. A deploy key is narrower than an account password — it opens one repository, not the whole account — which is the right shape for a build machine.

### 5.20 ffmpeg and how the video files were made

**ffmpeg** is a command-line program for converting audio and video. The four clips were downloaded from Pexels, then re-encoded to be small enough to ship:

```bash
ffmpeg -i source.mp4 -t 8 -vf "scale=1280:-2" -an \
  -c:v libx264 -crf 30 -preset veryfast -movflags +faststart out.mp4

ffmpeg -ss 1 -i out.mp4 -frames:v 1 -q:v 5 poster.jpg
```

- `-t 8` keeps eight seconds. A hero loop does not need to be long.
- `-vf "scale=1280:-2"` resizes to 1280px wide and lets ffmpeg keep the aspect ratio (`-2` makes the height an even number, which H.264 requires).
- `-an` removes the audio track. A muted video with an audio track is wasted bytes.
- `-c:v libx264` is the H.264 encoder — the one every browser plays.
- `-crf 30` is the quality dial: lower is better and bigger, higher is worse and smaller. 30 is the point where a coffee pour still looks good at 1280px.
- `-movflags +faststart` moves the index to the front of the file so playback can start before the whole file arrives.
- The second command pulls one frame out to use as the poster.

---

## 6. How the cart works

The cart is one object in `App.tsx`:

```ts
const [cart, setCart] = useState<Record<string, number>>(readCart);
// { "filter-kaapi": 2, "cortado": 1 }
```

Three functions change it, and nothing else does:

```ts
const add = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));

const remove = (id: string) =>
  setCart((c) => {
    const next = { ...c };
    const q = (next[id] ?? 0) - 1;
    if (q <= 0) delete next[id];   // the last one removes the line
    else next[id] = q;
    return next;
  });

const clear = () => setCart({});
```

Two details that matter:

1. **`setCart((c) => …)`** uses the updater form, so it always works from the latest value. `setCart({ ...cart, [id]: cart[id] + 1 })` reads `cart` from the render that created the handler, which is how double-clicks lose a quantity.
2. **Deleting at zero** rather than keeping a line with `0` means the cart never shows a dish nobody ordered, and the "is the cart empty" check is just `Object.keys(cart).length === 0`.

The totals are **derived**, never stored:

```ts
const itemTotal = lines.reduce((n, l) => n + l.dish.price * l.qty, 0);
const gst = Math.round(itemTotal * shop.gstRate);   // 5%
const total = itemTotal + gst;
```

Deriving them means they cannot disagree with the items. Storing a total is how carts end up charging ₹494 for ₹470 of food.

**Persistence:** one `useEffect` writes the cart to `localStorage` under the key `kafal-cart-v2` whenever it changes, and the initial state reads it back. Reload the page and the cart is still there. `localStorage` is a small key-value store in the browser: it survives a reload, it is per-device, and it never goes to a server. It holds dish ids and quantities — nothing personal, nothing payment-related.

**Three places, one source:** the header count, the dish card stepper and the cart panel all read the same `cart` object. There is no synchronising code, because there is nothing to synchronise.

---

## 7. How the checkout works

Three steps, in `components/Checkout.tsx`.

**Step 1 — who and where.** A delivery or pickup toggle, then name, phone, and — for delivery — flat and street, area, pincode, plus a note for the kitchen. Delivery adds ₹29; pickup is free.

**Step 2 — how to pay.** Four methods: UPI, card, netbanking, or pay at the café. Each shows only its own fields, and only its own fields are validated.

**Step 3 — confirmation.** An order number (`KH-` and six digits), the address and an estimated time, the itemised list, the total, and a line naming the method — followed by "in this demo, nothing was charged".

**What happens to what you type:** nothing. It lives in a `useState` object inside the modal. There is no `fetch`, no `XMLHttpRequest`, no form `action`, no storage of any kind. Close the modal and it is gone. The card step says in red not to enter a real card number, and that warning is the actual safety mechanism: the fields are not connected to anything.

**Why show payment fields at all, then?** Because the request was to see how a checkout works, and the interesting part of a checkout is the shape of the steps, not a payment integration. Showing the fields with a plain warning is honest; hiding them would hide the thing being demonstrated.

**The one outgoing action** is a button that puts the order text into WhatsApp. It builds the message with `encodeURIComponent`, so newlines and the ₹ sign survive, and opens `wa.me` — which still requires the person to press send in WhatsApp.

---

## 8. How the menu data is organised

```ts
export type Dish = {
  id: string;        // "filter-kaapi" — stable, used as the cart key
  name: string;
  price: number;     // rupees, whole numbers
  desc: string;
  veg: boolean;      // drives the green or red mark
  photo: string;     // the imported image URL
  tag?: string;      // "Bestseller" | "Must try"
  serves?: string;   // "180 ml"
};

export type Section = { id: string; title: string; note: string; items: Dish[] };
```

Photos are imported at the top of `menu.ts` (`import filterKaapi from "../assets/dishes/filter-kaapi.jpg"`), which is how Vite learns about them: it copies each one into `assets/` with a content hash and hands back the final URL. Referencing a path in a string would break the moment the file was renamed, and TypeScript would not warn about it.

**Prices are whole rupees.** Money in floating-point numbers is a trap: `0.1 + 0.2` is not `0.3`. Whole rupees plus `Math.round` on the tax keeps every number an integer.

`allDishes` flattens the sections for lookups, and `dishById` is used by the cart to turn stored ids back into dishes with names and prices.

---

## 9. How the search and the empty state work

The search box in the header and the one inside the menu are the same piece of state, so typing in either filters the same list.

```ts
const shown = sections
  .map((s) => ({ ...s, items: s.items.filter((d) => `${d.name} ${d.desc} ${d.tag ?? ""}`.toLowerCase().includes(q)) }))
  .filter((s) => s.items.length > 0);
```

Each dish is matched on its name, description and tag, case-insensitively. Sections with no matches are dropped, so you never see an empty heading.

**The empty state** is the part worth reading. When nothing matches, the page does not just go blank. It shows a card with a cup icon, the sentence *"Sorry, we don't have 'pizza' on the menu."* — with the search term echoed back so it is obvious what was searched — a short line about what the café does serve, four suggestion chips that run a new search when clicked, and a button that clears the search. A dead end that offers a way out is the difference between a search box and a puzzle.

There is also a clear (✕) button inside both search boxes, because a search you cannot empty is a trap of its own.

---

## 10. How the video works

Four clips, all from Pexels under their free licence, all committed to the repository — nothing is hot-linked, so the page makes no request to a video host and the clips cannot disappear from under it.

| File | Where it plays | Size |
| --- | --- | --- |
| `hero.mp4` | The top of the page, behind the name | 556 KB |
| `story.mp4` | The café section, large | 2.3 MB |
| `clip1.mp4` | The café section, beans going into the roaster | 516 KB |
| `clip2.mp4` | The café section, the sign after dark | 185 KB |

Each has a matching `-poster.jpg`. Three rules keep this from being a nuisance:

1. **Nothing plays with sound.** Every video is muted, so autoplay is allowed and nothing surprises the visitor.
2. **Reduced motion wins.** If the visitor's system asks for less motion, the poster frame is shown and no video is downloaded.
3. **Only the hero preloads.** The three in the café section use `preload="none"`, so they fetch when they are about to be seen rather than competing with the menu on first load.

A first version used a café interior clip for the hero. It had signage in another language in shot, which is exactly the kind of detail that makes a fictional café look borrowed. It was replaced with a close-up pour, which has no text in it at all.

---

## 11. How opening hours work in Indian time

`lib/hours.ts` returns one of three states: open now, closed until opening time, or closed until tomorrow. It computes the current minute of the day in `Asia/Kolkata`, compares it with the opening and closing hours from `shop.ts`, and formats a human label ("Opens at 8am", "Closes at 11pm").

It is called during render, so the page is correct when it loads. It does not tick: a tab left open overnight will keep saying what it said when it loaded. For a café site that is a fair trade — a timer would re-render the header every minute for a label that changes twice a day — but it is a limitation, and the honest fix would be a single interval that re-checks every few minutes.

---

## 12. Accessibility

- **Semantic elements** where they exist: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, `<article>`, `<figure>` with `<figcaption>`, `<time>`.
- **Every input has a label.** The checkout labels wrap their inputs, so the association works without ids.
- **Every icon-only button has an `aria-label`** — "Clear the search", "Close the cart", "Add one more Filter kaapi".
- **The cart sheet and the checkout are dialogs** (`role="dialog"`, `aria-modal="true"`), and the background does not scroll behind them.
- **`aria-pressed`/`aria-checked`** on the payment and delivery toggles, so a screen reader announces which one is chosen.
- **`aria-label` on star ratings** ("4 out of 5"), because five star glyphs read as nothing useful.
- **Reduced motion** is respected by every video.
- **Contrast:** body text is `#1e1c1a` on `#fdfaf4` (about 15:1). The amber buttons carry white text at about 4.6:1, which passes AA for large and UI text.
- **Focus** is left visible; nothing sets `outline: none` without a replacement.
- **The veg and non-veg marks** are coloured squares, so they are also labelled in a `title` and never carry meaning by colour alone — the word is in the description where it matters.

---

## 13. Weight and speed

| What | Size |
| --- | --- |
| JavaScript | 187 KB raw, **59 KB gzipped** |
| CSS | 25 KB raw, **5.5 KB gzipped** |
| Fonts | 3 × WOFF2, about 390 KB for the three weights |
| Dish photographs | 24 × JPEG, 956 KB total, lazy-loaded below the fold |
| Café photographs | 10 × JPEG, 1.9 MB total, lazy-loaded in the gallery |
| Video | 3.6 MB total, only the hero's 556 KB is fetched up front |

What the browser needs before it can draw the page is the JavaScript, the CSS and the hero poster: about 70 KB compressed. Everything else arrives as you scroll, because the images carry `loading="lazy"`.

The one thing I would improve with more time: the story video at 2.3 MB is the heaviest single file on the page, and a 720p encode at a higher CRF would halve it without a visible difference.

---

## 14. How it deploys

GitHub Pages serves the **root** of the `main` branch. It does not build anything. So the deploy is:

```bash
cd app
npm run build                      # type-check, then build into app/dist/

cd ..
rm -rf assets index.html           # clear the old build
mkdir -p assets
cp -r app/dist/assets/* assets/    # hashed JS, CSS, images, video
cp app/dist/index.html index.html  # the entry point

git add -A
git commit -m "…"
git push origin main               # Pages rebuilds in about a minute
```

Two things to know:

- **The deploy is the copy.** If you edit `app/src` and push without rebuilding and copying, the live site does not change. The source is not what is served.
- **Pages caches `index.html` briefly.** For a minute or two after a push you can see the old page pointing at the old hashed files. Reload with a hard refresh, or wait. The hashed filenames are what make this safe: the browser never mixes an old script with a new page.

---

## 15. How to turn this into a real café's site

1. **`src/data/shop.ts`** — name, cuisines, address, phone, rating, opening and closing hours, GST rate. The phone number drives every call and WhatsApp link.
2. **`src/data/menu.ts`** — replace the 24 dishes with the real menu. Each needs an id, name, price, description, veg flag and a photograph.
3. **`src/assets/dishes/`** — put the café's own dish photographs here, then update the imports at the top of `menu.ts`. Keep them around 640×480 and under 100 KB each.
4. **`src/assets/photos/`** and **`src/assets/video/`** — the room, the counter, the terrace, and a short clip or two. If the café has no video, delete the two video sections rather than filling them with stock footage: `HeroVideo` can use a still photograph.
5. **`src/data/reviews.ts`** — either real reviews with permission, or delete the section. Sample reviews on a real business are a lie.
6. **The footer** — remove the sample-site sentence, the "fictional café" note, and the placeholder social links.
7. **The checkout** — decide whether it is a demonstration or an order path. If it is an order path, it needs a real payment provider and a backend, and it stops being a static site.
8. **`vite.config.ts`** — change `base` if the site moves to its own domain (it becomes `/`).

---

## 16. What is fake and what is real

**Fake:** the café, the address, the phone number, the prices, the ratings, the reviews and the guests who wrote them, the photographs (stock), the video (stock), the payments, the order numbers, and the food being delivered by anyone.

**Real:** the code, the layout, the palette, the copy, the menu descriptions, the opening-hours logic, the cart arithmetic, the validation, the accessibility work, and the fact that every link on the page resolves to something.

Every one of the fake things is labelled as fake on the page: the footer says the café is a sample and the details are placeholders; the reviews section says the guests are invented; the checkout says on every step that nothing is charged; the hero credits the footage.

---

## 17. What I tested

- **A link audit against the live page:** every in-page anchor resolves to an element that exists (12 section ids), and every external link returns HTTP 200 — Google Maps, `wa.me`, Instagram, Facebook, X.
- **The full order path, by clicking it:** add three dishes, open the checkout, fill the address, continue, choose a payment method, place the order, land on a confirmation with an order number and a correct total (₹470 + ₹24 GST + ₹29 delivery = ₹523).
- **The search**, including a search for something the café does not serve, which is where the empty state was added.
- **Both screen sizes:** 1440px and 390px, checked as images rather than by reading the DOM, because a screenshot is the only thing that proves what a person will see.
- **Reloading** with items in the cart, to confirm `localStorage` restores them.

Bugs this caught, and what they were:

- The checkout validated the payment fields while you were still on the address step, so Continue refused to move.
- The first hero clip had foreign signage in shot.
- The café photograph was cropped on the ceiling until the image's `object-position` was moved down.
- Collection captions clipped on a phone until they were made block elements.

---

## 18. Frequently asked questions

**Is this a real café?**
No. Kafal House is invented. The address, phone number, prices and reviews are placeholders.

**Can I actually order food?**
No. The cart and the checkout are a demonstration of the flow. No order reaches anyone, and the WhatsApp button only opens a chat with the message pre-filled — to a placeholder number.

**Can I pay with a real card?**
Please don't. Nothing is connected to a payment system, the fields go nowhere, and the page tells you not to enter real details. That is the whole point of the warning on the card step.

**Does it store anything about me?**
One thing: the cart, in your own browser's `localStorage`, so it survives a reload. Nothing else, and it never leaves your device.

**Why does it look like a food-delivery app?**
Because that is the shape people already know how to use: search at the top, a list of things with a photo, a rating and a price, and a way to order in one tap. No other company's logo, wordmark or copy is used; the palette, type and content are this café's own.

**Where did the photographs and video come from?**
Photographs from Unsplash and video from Pexels, both under free licences that allow commercial use. They are stand-ins: a real café would replace them with its own.

**Why is there no backend?**
Because the point of the project is the front end. A backend would add hosting, a database, authentication and a payment provider, and none of that is being demonstrated here.

**Why does the site not remember my checkout form?**
Because it should not. The form is deliberately page-only, and closing the modal clears it.

**Why is the cart in `localStorage` and not a cookie?**
A cookie is sent to the server with every request, and there is no server here. `localStorage` is bigger, stays on the device, and is exactly right for a cart.

**How is the open/closed state calculated?**
From the visitor's clock, converted to Indian time, compared with the café's hours. It is worked out when the page loads and does not tick, so a tab left open all night can be out of date.

**What happens on a slow connection?**
The hero poster appears first, then the video if there is bandwidth. The menu photographs load as you scroll. Nothing waits on the video to render the page.

**Does the video play if I have reduced motion turned on?**
No. You get the poster frame instead. That is a deliberate accessibility choice.

**Why are prices whole numbers?**
Because floating-point arithmetic with money produces `₹493.99999`. Whole rupees and a rounded tax line keep every number an integer.

**Why does the build output live at the repository root?**
GitHub Pages serves the root of the branch and does not run a build. The source is in `app/` so it is not served as part of the site.

**Why do the file names have random strings in them?**
Those are content hashes. When a file changes its name changes, so browsers can cache aggressively and still get the new version. `index.html` is the only file that is not hashed.

**What is `.nojekyll` for?**
It tells GitHub Pages not to run the files through Jekyll, so what you built is what gets served.

**Can I reuse this?**
The code is here to read and learn from. The photographs and video are under their own free licences (Unsplash and Pexels) and their terms travel with them. The café, its name and its copy are invented for this project.

**Why is there a Tailwind dependency if the CSS is hand-written?**
It is left over from an earlier version. It is unused, and removing it is on the tidy-up list.

**Why does the page sometimes show the old version right after a deploy?**
Because GitHub Pages caches `index.html` for a minute or two. Hard-refresh, or wait.

**Why is the empty state such a big deal?**
Because a search box that shows nothing when it finds nothing looks broken. Saying "sorry, we don't have that", echoing back what was searched, and offering four things that do exist turns a dead end into a next step.

---

## 19. Glossary of every technical term used here

**Accessibility (a11y)** — making a site usable by people with screen readers, keyboards, low vision or motion sensitivity. `a11y` is shorthand: a, then 11 letters, then y.

**Asset** — any file the page needs that is not code: images, video, fonts.

**Autoplay** — a video starting by itself. Browsers only allow it when the video is muted.

**Base path** — the folder a site is served from. `/kafal-house-demo/` here. Wrong base path, blank page.

**Bundle** — the single file (or few files) a build tool produces from many source files.

**Cache** — a copy of a file kept by the browser or a CDN so it does not have to be downloaded again.

**CDN** — content delivery network: servers spread around the world that serve files from somewhere near you. GitHub Pages sits behind one.

**Clamp** — a CSS function that keeps a value between a minimum and a maximum: `clamp(40px, 6.4vw, 76px)`.

**Controlled input** — a form field whose value is held in JavaScript (React state) rather than by the DOM. Required for reliable validation.

**CRF (Constant Rate Factor)** — the quality setting for video encoding. Lower means better quality and a bigger file.

**CSS custom property** — a named value you define once and reuse: `--pine: #1f4b3f`. Also called a CSS variable.

**Deep link** — a URL that opens another app at the right place, such as `tel:` for a phone call or `wa.me` for a WhatsApp chat.

**Deploy** — putting the built files where the public can load them.

**Deploy key** — an SSH key that grants write access to one repository, used by a build machine.

**Dev server** — a local web server for development, with live reloading.

**DOM** — the document object model: the tree of elements a browser builds from HTML. React updates it for you.

**ES modules** — the standard way JavaScript files import and export from each other.

**ES2019** — a version of the JavaScript language. Setting a build target compiles newer syntax down to it so older browsers can run the code.

**ffmpeg** — the command-line tool used here to compress video and pull poster frames.

**Flexbox** — a CSS layout mode for arranging things in a row or column.

**Font-display: swap** — show text immediately in a fallback font, then swap to the real font when it loads.

**Gzip / Brotli** — compression applied to files as they are sent. 187 KB of JavaScript becomes 59 KB.

**Grid** — a CSS layout mode for two-dimensional layouts: rows and columns at once.

**Hash (in a filename)** — a fingerprint of a file's contents, used for cache-busting: `index-DTlkyAxB.js`.

**H.264** — the video codec every browser can play, usually inside an `.mp4` file.

**Hook** — a React function that adds behaviour to a component: `useState`, `useEffect`, `useMemo`.

**Hot module replacement (HMR)** — updating a running page when a file changes, without a full reload.

**Hydration** — attaching JavaScript behaviour to server-rendered HTML. Not used here; this is a client-rendered app.

**JSX / TSX** — HTML-looking syntax inside JavaScript (or TypeScript) that compiles to function calls.

**Key** — the `key` prop on a list item that lets React track which row is which.

**Lazy loading** — loading an image only when it is about to be seen (`loading="lazy"`).

**localStorage** — a small key-value store in the browser that survives a reload and never leaves the device.

**Lockfile** — `package-lock.json`, which pins the exact version of every installed package.

**Minification** — removing whitespace and shortening names to make files smaller.

**Node.js** — a runtime that runs JavaScript outside a browser. Used here for the build tools.

**npm** — the package manager that comes with Node.

**`object-fit: cover`** — make an image fill its box and crop the overflow, rather than stretching.

**`object-position`** — which part of a cropped image stays visible.

**Poster frame** — the still image a video shows before it plays.

**`prefers-reduced-motion`** — a system setting a person can turn on to ask for less animation.

**Production build** — the optimised version of the site that gets deployed, as opposed to the development version.

**Prop** — an input passed into a React component.

**Regular expression (regex)** — a pattern for matching text.

**Responsive design** — a layout that adapts to the screen.

**Rollup** — the bundler Vite uses for production builds.

**Semantic HTML** — using elements for what they mean (`<nav>`, `<article>`) rather than what they look like.

**SPA (single-page application)** — a site where one HTML page is loaded and JavaScript swaps the content. This is one.

**State** — data a component owns and can change, which causes a re-render when it does.

**Sticky positioning** — an element that scrolls normally until it reaches a point, then stays there.

**Tree-shaking** — dropping code from the bundle that nothing imports.

**TypeScript** — JavaScript with types, checked before the code runs.

**UI / UX** — user interface (what is on screen) and user experience (how it feels to use).

**Viewport** — the visible area of the page; the viewport meta tag tells phones how to size it.

**Vite** — the build tool and dev server used here.

**WOFF2** — the compressed web font format used for Inter.

**Z-index** — the stacking order of overlapping elements.

---

## 20. Skills this project uses

Front end: React 18 (components, hooks, controlled inputs, derived state), TypeScript (types, unions, generics-free but strict), modern JavaScript (ES2019+, modules, async), HTML5 semantics, hand-written CSS (custom properties, Grid, Flexbox, media queries, `clamp()`, sticky positioning).

Tooling: Node.js, npm, Vite (dev server, production build, asset pipeline, base path), `tsc`, Git and GitHub, GitHub Pages and `.nojekyll`.

Media: ffmpeg encoding for web video (H.264, CRF, `+faststart`, poster extraction), image cropping and compression, self-hosted WOFF2 fonts.

Product and design: information architecture for a restaurant page, an ordering flow, form design and validation, empty states, mobile layout, a coherent palette, accessible colour and motion decisions.

Honesty and documentation: labelling a demo as a demo, crediting sources, and writing the thing down.

---

## 21. Credits and licences

- **Photographs:** [Unsplash](https://unsplash.com), free to use under the Unsplash licence.
- **Video:** [Pexels](https://pexels.com), free to use under the Pexels licence.
- **Font:** Inter, by Rasmus Andersson, under the SIL Open Font Licence.
- **Code:** written for this project.

Kafal House itself — the name, the menu, the story and the reviews — is invented. Any resemblance to a real café on Rajpur Road is a coincidence.
