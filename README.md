# Kafal House — a one-page site for a local business

[![HTML](https://img.shields.io/badge/HTML-single%20file-e34f26.svg?style=flat&logo=html5&logoColor=white)](index.html)
[![CSS](https://img.shields.io/badge/CSS-hand--written-264de4.svg?style=flat&logo=css3&logoColor=white)](index.html)
[![JavaScript](https://img.shields.io/badge/JavaScript-one%20small%20script-f7df1e.svg?style=flat&logo=javascript&logoColor=black)](index.html)
[![No build step](https://img.shields.io/badge/build%20step-none-brightgreen.svg)](#why-it-is-one-file)
[![No backend](https://img.shields.io/badge/backend-none-brightgreen.svg)](#why-the-booking-goes-through-whatsapp)
[![Dependencies](https://img.shields.io/badge/dependencies-Google%20Fonts%20only-blue.svg)](#what-leaves-the-page)

> A complete website for a small local business — menu, hours, address, phone and a booking form — in **one HTML file**, with no framework, no build step, no backend, no database and no tracking. The booking form does not submit anywhere: it composes a WhatsApp message and hands it to the phone.

**Live:** https://gunjannnn30.github.io/kafal-house-demo/

**Kafal House is a made-up café.** The phone number, address, menu, prices and people in it are placeholders. The layout, copy and code are real and are meant to be reused for an actual shop.

---

## Why I built this

Most small businesses in India that want a website are quoted either a WordPress site with a plugin stack to maintain, or a ₹15,000 template job that breaks the first time the menu changes. Meanwhile the things a café, salon, gym or coaching centre actually needs are small and fixed:

1. Are you open right now, and until when?
2. What do you sell, and what does it cost?
3. Where are you, and how do I call you?
4. Can I book a table without phoning during service?

None of those need a database. All of them need to look right on a phone, because that is where the customer is standing when they search.

So this project has two purposes, and both are visible in the code:

- **It is a working demonstration.** It shows that I can design and ship a real business page — typography, layout, responsive behaviour, accessibility, copy — not only a project card on a portfolio.
- **It is a reusable template.** Everything a client would change is in a small, named set of places: a colour block at the top, a phone constant at the bottom, and ordinary repeated markup for menu rows and hours. The README section [Customising it for a client](#customising-it-for-a-client) is the handover document.

The design brief I set myself was: **it should look deliberate with no photographs.** Stock café photos are the reason most small-business sites look identical, and a real client will not have good ones on day one. The hero is therefore a drawn SVG, not an image.

---

## What is in it

| Section | What it does |
| :--- | :--- |
| Sticky header | Brand, three anchor links, and a "Book on WhatsApp" button that stays reachable while scrolling. On narrow phones the button label shortens to "Book". |
| Hero | One headline, one paragraph, two actions, and a facts row: open today, price for two, table count. |
| Menu | Three columns (coffee, kitchen, bakes) with prices, short notes, a "House" tag, and a footer line for taxes and extras. |
| Why people come back | Three numbered cards, each one a claim the business can defend. |
| Visit | Hours table with the current day highlighted, address, phone, email, and an "Open in Maps" button. |
| Reservations | Name, people, date, time and a note, which become a pre-written WhatsApp message. |
| Footer | Address, phone, quick links, and a clearly marked **Sample site** note. |
| Mobile action bar | Fixed Call / WhatsApp buttons at the bottom of the screen, only on small widths. |

---

## Small terms used in this repo

| Term | What it means here |
| :--- | :--- |
| **Single-file site** | The whole page — markup, styles and the one script — lives in `index.html`. There is no CSS file to link and no bundle to build. |
| **No build step** | Nothing has to be compiled, minified or transpiled. You edit the file, save it, and the page changes. |
| **Static site** | The server sends the same HTML to everyone. No server-side code runs per visitor. |
| **Design tokens** (CSS custom properties) | The `:root` block holds the palette and measurements as variables (`--forest`, `--clay`, `--cream`, `--max`), so a restyle is one block, not a find-and-replace. |
| **`clamp()`** | A CSS function that keeps a value between a minimum and a maximum, e.g. `clamp(38px, 5.4vw, 62px)`. The headline grows with the screen but never gets smaller than 38px or larger than 62px. |
| **Sticky header** | `position: sticky; top: 0` keeps the header on screen while the page scrolls under it. |
| **`backdrop-filter: blur()`** | Blurs whatever is behind the header, which is why the text underneath does not fight with the nav labels. |
| **Grid** | `display: grid` with column counts: `1.05fr .95fr` for the hero, `repeat(3, 1fr)` for the menu, `1fr` on mobile. |
| **Breakpoint** | A `@media` width where the layout changes: `900px` (nav links hide, grids collapse, mobile bar appears) and `560px` (single-column menu, larger touch targets). |
| **`env(safe-area-inset-bottom)`** | Padding that respects the home-bar area on modern iPhones so the fixed bottom bar is not half under the gesture zone. |
| **`tabular-nums`** | A font feature that gives every digit the same width, so prices line up in a column. |
| **`scroll-margin-top`** | Space above a section when it is jumped to by an anchor, so the sticky header does not cover its heading. |
| **Deep link** | A URL that opens another app with content already filled in. Here: `https://wa.me/<number>?text=<encoded message>`. |
| **`encodeURIComponent()`** | Converts the composed message (spaces, newlines, `&`) into a safe URL parameter. Without it, a note containing `&` would break the link. |
| **`.nojekyll`** | An empty file that tells GitHub Pages to serve files as they are instead of running them through Jekyll. |
| **`aria-label` / `aria-hidden`** | Accessibility attributes: the first names a control that has no visible text, the second hides decoration from screen readers. |
| **`role="img"`** | Marks an inline SVG illustration as an image so a screen reader reads its description instead of nothing. |
| **Sample note** | The footer paragraph that says the business is fictional. It is meant to be deleted before the site goes to a real client. |

---

## How the page is put together

```text
index.html
├── <head>
│   ├── meta charset, viewport, title, description
│   ├── Google Fonts (Fraunces for headings, Inter for text) + preconnect
│   └── <style>  ~190 lines of hand-written CSS
│       ├── :root tokens (palette, radius, max width)
│       ├── base type and link rules
│       ├── header / nav
│       ├── hero + inline SVG art card
│       ├── menu, cards, visit, booking, footer
│       ├── mobile action bar
│       └── two media queries (900px, 560px)
├── <body>
│   ├── <header>  brand mark (inline SVG) + anchors + WhatsApp CTA
│   ├── <main>
│   │   ├── .hero        headline, actions, facts, SVG illustration
│   │   ├── #menu        three .menu-col columns of .item rows
│   │   ├── #why         three .card blocks
│   │   ├── #visit       hours table, address, phone, maps link
│   │   └── #book        reservation form
│   ├── <footer>         address, links, sample note
│   ├── .mobile-bar      Call / WhatsApp, fixed to the bottom
│   └── <script>         composes the WhatsApp message on submit
```

The document order is the reading order: a visitor who cannot see the layout still gets the offer, then the menu, then the reasons, then how to find the place, then how to book.

---

## The code, section by section

### 1. Design tokens

```css
:root{
  --cream:#FBF6EF;  --paper:#FFFDF9;  --ink:#1E1A17;
  --ink-soft:#4A423B; --muted:#7C7066;
  --forest:#26433A;  --forest-deep:#1B3129;  --clay:#C4622D;
  --line:#E4D9CA;    --radius:14px;   --max:1120px;
}
```

Two colour families do all the work: a warm paper range for backgrounds and text, and a forest/clay pair for actions and accents. `--clay` is used only for things that ask for attention (the kicker labels, the italic word in the headline, the "House" tag), which is why the page does not look striped. Restyling for a client is a five-line change here.

### 2. Type scale

```css
body{font-size:17px;line-height:1.65}
h1,h2,h3{font-family:"Fraunces",Georgia,serif;font-weight:600;line-height:1.08}
.hero h1{font-size:clamp(38px,5.4vw,62px)}
.section-head h2{font-size:clamp(28px,3.6vw,40px)}
```

Body text is 17px rather than the usual 16px because most visitors read this on a phone at arm's length. Headings are a serif (Fraunces) and everything else is a sans (Inter): the contrast carries the "small, careful business" tone without needing photos.

### 3. Header that stays useful

```css
header{position:sticky;top:0;z-index:40;background:rgba(251,246,239,.86);
       backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
```

The background is the page colour at 86% opacity with a blur, so content scrolling under the header stays visible but does not compete with the nav. The call to action sits in the header, not only in the hero, because on a phone the visitor may scroll the hero past before deciding.

### 4. The hero illustration

The art card is an inline SVG with `viewBox="0 0 560 520"`: a gradient sky, a sun disc, three layered mountain paths at decreasing opacity, a cup with a handle, and three steam strokes.

```html
<svg viewBox="0 0 560 520" role="img"
     aria-label="Illustration of a coffee cup in front of layered Himalayan foothills at sunrise">
```

Why draw it instead of shipping a photo:

- **No licence, no attribution, no download.** It is part of the HTML.
- **Sharp at every size.** Vector art does not go soft on a 3x phone screen.
- **It matches the brand.** The mountains use the same greens as `--forest`, and the sun uses a tint of `--clay`.
- **It loads with the page.** No image request, no layout shift, no missing-image state if the network is slow.

### 5. Menu rows as a grid

```html
<div class="item"><span class="name">Kafal iced latte<span class="tag">House</span></span><span class="price">₹220</span><span class="note">Cold espresso, milk, and a spoon of kafal jam from Tehri.</span></div>
```

```css
.item{display:grid;grid-template-columns:1fr auto;gap:0 10px;padding:13px 0;border-bottom:1px dashed #E9DFD1}
.item .price{font-variant-numeric:tabular-nums;font-weight:600;color:var(--forest)}
.item .note{grid-column:1/-1;font-size:13.5px;color:var(--muted);margin-top:3px}
```

Two columns: name takes the free space, price takes what it needs. The note spans both (`1/-1`) and sits under the row. That is the whole menu system — a new dish is one line of markup, and a dish without a note simply omits the `.note` span. Prices are right-aligned by the grid and use tabular numerals so the column reads as a column.

### 6. The visit block on a dark ground

The `#visit` section flips the palette: forest background, cream text, and a lighter clay for labels. That flip does two jobs: it separates "browsing" from "acting", and it gives the address and hours the visual weight of the most practical information on the page. The hours table highlights one row with `.today`, which is a static class here — on a live site you would set it with a line of JavaScript or by hand each morning, which is honest for a page that is edited twice a year.

### 7. The booking form

```js
var PHONE = "919000000000";
document.getElementById("booking").addEventListener("submit", function (e) {
  e.preventDefault();
  var f = e.target;
  var text =
    "Hi Kafal House, I would like to book a table.\n" +
    "Name: " + f.name.value +
    "\nPeople: " + f.people.value +
    "\nDate: " + f.date.value +
    "\nTime: " + f.time.value +
    (f.note.value ? "\nNote: " + f.note.value : "");
  window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text), "_blank", "noopener");
});
```

Four things matter in those twelve lines:

- `e.preventDefault()` stops the browser's default submit, so the page never reloads and nothing is posted anywhere.
- The message is assembled with real newlines (`\n`), which WhatsApp renders as separate lines. The note line is included only when the visitor wrote one.
- `encodeURIComponent` makes the whole message one safe query parameter. `rel="noopener"`/the third argument stops the opened tab from reaching back into this page.
- There is no `fetch`, no endpoint, no storage. The site cannot lose a booking because the site never held one — the booking lives in the visitor's own WhatsApp thread.

`required` on name, date and time means the browser blocks an empty submit before the script runs. `type="date"` and `type="time"` give the phone's native pickers, which is a large usability win on mobile for free.

### 8. The mobile action bar

```css
.mobile-bar{display:none;position:fixed;left:0;right:0;bottom:0;z-index:50;
  padding:10px 14px calc(10px + env(safe-area-inset-bottom));gap:10px}
@media (max-width:900px){
  .mobile-bar{display:flex}
  footer{padding-bottom:96px}      /* keeps the footer clear of the fixed bar */
}
```

Two buttons, always within thumb reach: Call on the left (secondary style), WhatsApp on the right (primary). The extra `footer` padding is the detail that is easy to miss: without it the fixed bar covers the last line of the footer.

### 9. Responsive behaviour

| Width | What changes |
| :--- | :--- |
| Above 900px | Two-column hero and visit grids, three-column menu, nav links visible, no bottom bar. |
| 900px and below | All grids become one column, the hero illustration moves above the text (`order:-1`), nav links hide (the header CTA carries the action), the bottom bar appears. |
| 560px and below | Single-column menu, smaller section padding, the "Open now" badge moves to the top-right of the art card, the header button label becomes "Book". |

Tested at 1440px, 1024px and 390px.

---

## Skills this repo demonstrates

**Languages**
- HTML5 with semantic landmarks, one `<h1>`, labelled form controls and `aria-*` only where it earns its place
- CSS3 by hand: custom properties as design tokens, grid and flex layout, `clamp()` type scaling, sticky headers, `backdrop-filter`, `env(safe-area-inset-bottom)`, `tabular-nums`, two breakpoints
- Vanilla JavaScript: one submit handler that composes a WhatsApp deep link
- Inline SVG: the brand mark and the hero illustration, drawn rather than photographed

**Frameworks and libraries**
- None. No framework, no build step, no package manager, no CSS framework
- Google Fonts (Fraunces, Inter) with declared local fallbacks so the layout holds without them

**APIs and services**
- WhatsApp click-to-chat (`wa.me`) with a pre-composed, URL-encoded message
- `tel:` and `mailto:` links for calling and emailing
- Google Maps search deep link for directions
- GitHub Pages for hosting, with `.nojekyll` so files are served unchanged

**Concepts a reader can take away**
- Mobile-first responsive design: a two-column desktop layout that collapses cleanly at 900px and 560px
- Taking bookings with no backend: a form that hands a message to a channel the business already runs on
- Accessibility in practice: contrast ratios above 4.5:1, 44px touch targets, visible focus, described illustrations, DOM order that matches visual order
- A reusable client template: design tokens, one phone constant, repeated row markup, and a handover checklist
- Deciding not to add a toolchain, and being able to say why

## Design decisions and trade-offs

**One file instead of components.** A React or Astro build would be tidier to maintain and would compile to roughly the same HTML. It would also add a toolchain the client's nephew cannot fix. One file can be emailed, opened, edited in Notepad and dropped on any host. For a five-section page this is the correct trade.

**WhatsApp instead of a form backend.** A real form needs somewhere to post: a server, a database, an email service, spam protection and a privacy policy. In an Indian small-business context, bookings already happen on WhatsApp, and the owner reads it on the phone they are already holding. Sending the message to that same thread is not a shortcut; it is the channel the business already runs on.

**A drawn hero instead of stock photography.** Explained above: no licensing, no download, no dependence on a photo the client does not have yet.

**No carousel, no scroll animation, no popup.** Every one of those adds a way for the page to look broken on a cheap Android phone. The page uses `transition` on buttons and `scroll-behavior: smooth` on anchors and stops there.

**Google Fonts, and nothing else.** The only request to a third party is the font stylesheet. If it is blocked, `Georgia` and the system sans take over and the layout still holds, because both fallbacks are declared in the same `font-family` list.

---

## What leaves the page

| Request | When | Why |
| :--- | :--- | :--- |
| `fonts.googleapis.com` / `fonts.gstatic.com` | On load | Fraunces and Inter, with `preconnect` so the two hops start early. |
| `wa.me` / `api.whatsapp.com` | On click only | Opened by the visitor's own action, in a new tab. |
| `google.com/maps` | On click only | The Maps search link for the address. |

No analytics, no pixels, no cookies, no localStorage, no service worker. The page cannot follow a visitor to another site because it never identifies one.

---

## Accessibility

- **Landmarks and headings:** one `<h1>`, an `<h2>` per section, `<header>`, `<main>`, `<section>`, `<footer>`.
- **Labels:** every input has a `<label for>` that matches its `id`. Placeholders are examples, never the only label.
- **Names for icon-only controls:** the brand link has `aria-label="Kafal House home"`; decorative SVGs have `aria-hidden="true"`.
- **Illustration description:** the hero SVG carries `role="img"` and a sentence-long `aria-label`.
- **Focus:** inputs get a visible 2px outline on focus, and the global `:focus-visible` rules keep keyboard focus visible on buttons and links.
- **Targets:** buttons are at least 44px tall at every breakpoint, which is the size a thumb needs.
- **Motion:** there is no parallax or autoplay. `scroll-behavior: smooth` is the only motion, and it is a scroll cue rather than content.
- **Contrast:** body text is `#1E1A17` on `#FBF6EF` (about 14:1), the clay labels are `#C4622D` on cream (about 4.6:1, above the 4.5:1 minimum for normal text), and the dark section uses `#F4EEE4` on `#26433A` (about 9:1).
- **Reading order:** the DOM order matches the visual order at every breakpoint, so keyboard tab order never jumps around.

---

## Customising it for a client

Everything is in `index.html`. No build step, no dependencies except Google Fonts.

1. **Name and logo** — search for `Kafal House` and the `<svg class="brand-mark">` block. The mark is a circle with a leaf path; keep the `viewBox` if you draw a new one.
2. **Phone number** — replace every `919000000000`: eight occurrences in total, three inside `tel:` links, four inside `wa.me` links, and the `PHONE` constant at the bottom of the file. Use the country code with no `+` and no spaces for `wa.me`.
3. **Menu** — each row is one `.item` div with `.name`, `.price` and an optional `.note`. Add or delete rows; the grid handles the rest.
4. **Hours** — the `.hours` table. Move the `.today` class to whichever row should be highlighted.
5. **Address and map** — the `#visit` block, plus the `query=` parameter on the Maps link.
6. **Colours** — the `:root` variables. Changing `--forest` and `--clay` restyles the whole page.
7. **Photos** — replace the `.art-card` SVG with an `<img>` at 4:5 or 1:1 and keep the `.art-card` rounding. If you keep the SVG, nothing else is needed.
8. **Copy** — the hero `h1`, the `.lede` paragraph and the three `.card` blocks are the only paragraphs that need a real voice; the rest is labels.
9. **Sample note** — delete the `<p class="sample-note">` in the footer once the business is real. Do not ship a client site with it still in.
10. **Page title and description** — the `<title>` and `<meta name="description">` at the top, which are what a search result shows.

---

## Deploying

**GitHub Pages** (how this copy is hosted): push, then Settings → Pages → Deploy from branch → `main` / root. The `.nojekyll` file is already present so GitHub serves the files unchanged.

**Any static host:** Netlify drop, Cloudflare Pages, Vercel, or the client's existing hosting. There is nothing to configure — upload `index.html`.

**A custom domain:** add a `CNAME` file containing the domain, point a `CNAME` DNS record at `<user>.github.io`, and enable "Enforce HTTPS" once the certificate is issued.

---

## Frequently asked questions

### Is Kafal House a real café?

No. It is a made-up café in Dehradun. The phone number (`+91 90000 00000`), the address, the email, the menu and the prices are all placeholders, and the footer says so in a marked "Sample site" block. The engineering is real; the business is not.

### Why is the whole site in one file?

Because the site is five sections and one script. A build toolchain would add a `package.json`, a lockfile, a compiler and a deployment step, and would buy nothing for a page this size. One file can be edited by anyone with a text editor, which matters when the person maintaining it after handover is the shop owner or a freelancer who charges by the hour.

### Why does the booking form open WhatsApp instead of sending an email?

Because it needs no server, no database, no spam filter and no privacy policy, and because WhatsApp is where a small Indian business already takes bookings. The visitor gets a copy of what they sent in their own chat history, and the owner replies in a thread they already check. The trade-off is that the site cannot show a confirmed booking or take a deposit; if a client needs that, the form becomes a real backend and the page stops being a static demo.

### Does the form store anything?

No. There is no `fetch`, no `XMLHttpRequest`, no cookie, no `localStorage` write. The values are read from the inputs, put into a string, and opened as a WhatsApp link. Close the tab and the data is gone.

### What happens if the visitor has no WhatsApp?

The link still opens; the browser offers the web version or the store page. The phone number is also a `tel:` link in the header, the visit section and the footer, so a call is always one tap away.

### Why is the phone number repeated eight times?

Because every one of those is a different tap target — header CTA, hero CTA, the visit section's phone line, the footer, and the mobile bar. Each has to be a real `tel:` or `wa.me` link; sharing one variable would need JavaScript to rewrite the DOM, which would then break the page for anyone with scripts off. The README lists the places so a client handover is a find-and-replace, not a hunt.

### Why an SVG hero instead of a photo?

No licence, no attribution, no download, no layout shift, and it stays sharp on a high-density phone screen. It also removes the dependency on a good photograph existing on day one, which is where most small-business sites stall.

### Can I use it for a salon, gym or coaching centre?

Yes — that is what it is for. The structure is generic: offer, menu or price list, three reasons, hours and address, booking. Change the copy, the section names and the palette. The "menu" grid is a price list; the `#book` form works for any appointment.

### How do I change the prices?

Each price is the text inside `.price` on its row. Nothing computes totals, so there is no second place to update. The taxes line is the `.menu-foot` paragraph under the grid.

### Does it work offline?

The HTML, CSS and the illustration do. The fonts fall back to Georgia and the system sans if Google Fonts cannot be reached, and the layout holds because both fallbacks are declared. Only the WhatsApp and Maps links need a connection, and those are the actions anyway.

### Why Google Fonts and not self-hosted fonts?

Self-hosting would remove the only third-party request and is the better privacy choice, but it means adding font files to the repo and writing `@font-face` rules for each weight. For a demo, one `<link>` with `preconnect` is the honest trade. A client build with a privacy requirement should self-host two weights and drop the rest.

### How big is the page?

One HTML file, about 23 KB, with no images and no JavaScript libraries. The first paint needs the document plus two font requests.

### Can it take online payments?

Not as written. A deposit would need a payment provider (Razorpay, Stripe), a server to verify the payment, and a way to reconcile it against the booking — that is a different project. The current design deliberately keeps money out of the page.

### How do I add a gallery?

Add a `<section>` after the menu with a CSS grid of `<img>` elements, each with a real `alt` text and `loading="lazy"`, and add a nav link. Keep the images at one aspect ratio so the grid stays even, and compress them before committing — this repo has no image pipeline.

### How do I add analytics?

Add the snippet before `</body>` and update the privacy note in the footer. Nothing in the page blocks it, but a client site should say what it collects. I left it out of the demo on purpose: a portfolio piece should not phone home.

### Why is there a `.nojekyll` file in a project with no underscore folders?

GitHub Pages runs Jekyll by default, which ignores files and folders starting with `_` and can rewrite some paths. An empty `.nojekyll` turns that off, so what is in the repo is exactly what is served. It costs one empty file and removes a class of "why is my file missing" bugs.

### Why does the hours table highlight "today" by hand?

Because the page has no build step and no server, so the highlight is a class in the markup. It is a deliberate simplification: a shop changes its hours twice a year, and a one-line edit is cheaper than shipping a date script that can be wrong about holidays. A version that sets it in JavaScript from the visitor's clock is a five-line change if a client asks.

### What would you change for a real client?

Three things, in order: self-host the two font weights, add a real `og:image` so a shared link has a picture, and set up a proper booking path (a form endpoint or a provider like Calendly) if the client wants confirmed slots. The layout and the copy structure would not change.

---

## Notes

- No JavaScript frameworks, no tracking, no cookies. One small script builds the WhatsApp message.
- The form does not store anything: it hands the message to WhatsApp, which is how most small businesses in India actually take bookings.
- Tested at 1440px, 1024px and 390px widths.
- The footer's **Sample site** note must be removed before this is used for a real business.

## Licence

The code is free to reuse and adapt for a client site. The name, copy and the fictional business belong to this demo — replace them.
