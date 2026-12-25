/* The hero picture, drawn rather than photographed: a table by the window,
   the first ridge of the Doon valley behind it, and a sprig of kafal. Every
   shape is a path in this file, so the whole illustration is about 6 kB, stays
   sharp on any screen, and needs no image request at all. */
export function HeroScene() {
  return (
    <svg viewBox="0 0 500 540" role="img" aria-label="A cup of coffee on a table in front of a window, with the Himalayan foothills behind it">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F9E8CE" />
          <stop offset="0.55" stopColor="#F2D6B2" />
          <stop offset="1" stopColor="#E7C49C" />
        </linearGradient>
        <linearGradient id="cup" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFDF8" />
          <stop offset="1" stopColor="#E8D8BF" />
        </linearGradient>
        <linearGradient id="table" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F8EBD6" />
          <stop offset="1" stopColor="#EFDCC0" />
        </linearGradient>
        <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#EBA877" stopOpacity="0.55" />
          <stop offset="1" stopColor="#EBA877" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vignette" cx="0.5" cy="0.42" r="0.75">
          <stop offset="0.55" stopColor="#191512" stopOpacity="0" />
          <stop offset="1" stopColor="#191512" stopOpacity="0.14" />
        </radialGradient>
      </defs>

      {/* the view */}
      <rect width="500" height="540" fill="url(#sky)" />
      <circle cx="366" cy="150" r="96" fill="url(#glow)" />
      <circle cx="366" cy="150" r="42" fill="#E9A97B" opacity="0.5" />

      <path d="M0 272 L62 216 L112 248 L176 190 L238 242 L300 198 L362 246 L420 208 L500 252 L500 372 L0 372 Z" fill="#B4C3AD" />
      <path d="M0 320 L58 278 L126 318 L196 264 L266 318 L336 272 L404 320 L466 284 L500 308 L500 404 L0 404 Z" fill="#7C9C87" />
      <path d="M0 368 L84 328 L162 368 L242 322 L322 368 L402 334 L500 374 L500 442 L0 442 Z" fill="#40654F" />
      <path d="M0 414 Q250 382 500 416 L500 462 L0 462 Z" fill="#24443A" />

      {/* window frame */}
      <g fill="#FAF3E7">
        <rect x="0" y="0" width="500" height="24" />
        <rect x="0" y="516" width="500" height="24" />
        <rect x="0" y="0" width="24" height="540" />
        <rect x="476" y="0" width="24" height="540" />
        <rect x="238" y="24" width="14" height="492" />
        <rect x="24" y="286" width="476" height="14" />
      </g>
      <g stroke="rgba(25,21,18,0.10)" strokeWidth="1" fill="none">
        <rect x="24" y="24" width="452" height="492" />
        <path d="M238 24v492M24 286h452" />
      </g>

      {/* table */}
      <rect x="0" y="452" width="500" height="88" fill="url(#table)" />
      <path d="M0 452h500" stroke="#E0CBAB" strokeWidth="2" />

      {/* a small card, leaning on the frame */}
      <g transform="rotate(-5 74 418)">
        <rect x="36" y="386" width="76" height="64" rx="2" fill="#FFFDF7" stroke="#E4D5BE" />
        <path d="M48 402h44M48 414h52M48 426h34M48 438h46" stroke="#CFBEA3" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* saucer and cup */}
      <ellipse cx="222" cy="500" rx="92" ry="16" fill="#E4D2B6" />
      <ellipse cx="222" cy="496" rx="92" ry="15" fill="#F3E4CB" />
      <path d="M170 430h104l-9 46a28 28 0 0 1-27 24h-32a28 28 0 0 1-27-24Z" fill="url(#cup)" />
      <path d="M274 440h8a22 22 0 0 1 0 44h-12" fill="none" stroke="#F1E2CA" strokeWidth="13" strokeLinecap="round" />
      <ellipse cx="222" cy="431" rx="52" ry="11" fill="#43291A" />
      <ellipse cx="222" cy="429" rx="45" ry="8.5" fill="#6A4530" />
      <ellipse cx="206" cy="427" rx="13" ry="3.4" fill="#8A6044" opacity="0.6" />

      {/* steam */}
      <g stroke="#FFFDF8" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.5">
        <path d="M204 410c-8-16 8-24 1-42" />
        <path d="M226 404c-8-18 8-26 1-46" />
        <path d="M248 410c-8-16 8-24 1-42" />
      </g>

      {/* kafal sprig */}
      <g>
        <path d="M322 474c26-10 52-22 74-42" stroke="#4A5F45" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M356 458c14-16 32-20 44-18-6 16-22 24-44 18Z" fill="#5C7A5A" />
        <path d="M372 442c-2-18 8-30 18-34 6 16 0 30-18 34Z" fill="#4E6B50" />
        <path d="M340 470c-14-6-20-18-18-30 14 2 22 12 18 30Z" fill="#5C7A5A" />
        <circle cx="404" cy="424" r="9" fill="#4A2438" />
        <circle cx="420" cy="440" r="8" fill="#552A3E" />
        <circle cx="398" cy="446" r="7" fill="#3F1F31" />
        <circle cx="412" cy="412" r="6.5" fill="#4A2438" />
        <circle cx="402" cy="421" r="2.4" fill="#F3D9C6" opacity="0.5" />
      </g>

      <rect width="500" height="540" fill="url(#vignette)" />
    </svg>
  );
}
