# Kafal House — one-page site for a local business

A single-file, mobile-first website for a cafe, gym, coaching centre or salon. It is the demo build: **Kafal House is a made-up cafe**, and the phone number, address, menu and prices in it are placeholders.

Live: https://gunjannnn30.github.io/kafal-house-demo/

## What is in it

- Sticky header with a call to action that works on a phone
- Hero with the one line that matters, plus opening hours and price for two
- Full menu in three columns with prices and short notes
- "Why people come back" section for the three things a shop actually wants to say
- Opening hours table, address, phone, and a Maps link
- Reservation form that opens WhatsApp with the message already written, so no backend is needed
- Sticky Call / WhatsApp bar on mobile
- Footer note marked **Sample site** — delete that block before sending it to a real client

## Customising it for a client

Everything lives in `index.html`; there is no build step and no dependencies except Google Fonts.

1. **Name and logo** — search for `Kafal House` and the `<svg class="brand-mark">` block.
2. **Phone number** — replace every `919000000000` (there are five, all inside `tel:` or `wa.me` links) and the `PHONE` variable at the bottom of the file.
3. **Menu** — each row is a `.item` div: `.name`, `.price`, optional `.note`.
4. **Hours** — the `.hours` table; the last row is highlighted with `.today`.
5. **Address** — the `#visit` block, and the Maps link's `query=` parameter.
6. **Colours** — the `:root` variables at the top: `--forest`, `--clay`, `--cream`.
7. **Photos** — the hero is an inline SVG illustration, so it works offline and looks intentional with no photos. To use real photos, replace the `.art-card` SVG with an `<img>` at 4:5 or 1:1 and keep the `.art-card` rounding.
8. **Sample note** — delete the `<p class="sample-note">` in the footer once the site is real.

## Deploying

GitHub Pages: push, then Settings → Pages → Deploy from branch → `main` / root. Any static host works the same way (Netlify drop, Cloudflare Pages, or the client's own hosting).

## Notes

- No JavaScript frameworks, no tracking, no cookies. One small script builds the WhatsApp message.
- The form does not store anything: it hands the message to WhatsApp, which is how most small businesses in India actually take bookings.
- Tested at 1440px, 1024px and 390px widths.
