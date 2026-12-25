/* A sketched map instead of an embedded Google frame: it loads instantly, needs
   no cookie consent, and still tells a visitor which way to walk. The real map
   is one tap away on the button underneath. */
export function MapSketch() {
  return (
    <svg viewBox="0 0 460 230" role="img" aria-label="Sketch map: the café is two minutes up Rajpur Road from the Clock Tower">
      <rect width="460" height="230" fill="#FFFDF7" />

      <g fill="#F4E8D6">
        <rect x="18" y="26" width="120" height="58" rx="4" />
        <rect x="160" y="20" width="96" height="46" rx="4" />
        <rect x="288" y="34" width="140" height="62" rx="4" />
        <rect x="30" y="150" width="104" height="58" rx="4" />
        <rect x="176" y="160" width="120" height="50" rx="4" />
        <rect x="322" y="140" width="110" height="72" rx="4" />
      </g>

      <path d="M0 118h460" stroke="#E7D7BE" strokeWidth="20" />
      <path d="M0 118h460" stroke="#FBF3E6" strokeWidth="2" strokeDasharray="10 12" />
      <path d="M150 0v230" stroke="#EADCC4" strokeWidth="11" />
      <path d="M310 0v230" stroke="#EADCC4" strokeWidth="9" />

      <text x="24" y="112" fill="#9A8B77" fontSize="8.5" letterSpacing="2" fontFamily="Inter, sans-serif" fontWeight="600">
        RAJPUR ROAD
      </text>

      <g>
        <rect x="138" y="96" width="26" height="26" rx="3" fill="#E3D2B8" stroke="#C9B79B" />
        <circle cx="151" cy="109" r="7" fill="none" stroke="#8A7963" strokeWidth="1.6" />
        <path d="M151 109v-4M151 109l3 2" stroke="#8A7963" strokeWidth="1.4" strokeLinecap="round" />
        <text x="128" y="140" fill="#7B6F63" fontSize="9" fontFamily="Inter, sans-serif">
          Clock Tower
        </text>
      </g>

      <path d="M164 109c26-2 46-8 62-16" stroke="#B85C2C" strokeWidth="2" strokeDasharray="5 5" fill="none" />
      <text x="168" y="86" fill="#B85C2C" fontSize="8.5" letterSpacing="1.2" fontFamily="Inter, sans-serif" fontWeight="600">
        2 MIN WALK
      </text>

      <g>
        <circle cx="234" cy="90" r="11" fill="#B85C2C" opacity="0.16" />
        <circle cx="234" cy="90" r="5.5" fill="#B85C2C" />
        <text x="248" y="88" fill="#191512" fontSize="10.5" fontFamily="Fraunces, serif">
          Kafal House
        </text>
        <text x="248" y="101" fill="#7B6F63" fontSize="8.5" fontFamily="Inter, sans-serif">
          12 Rajpur Road
        </text>
      </g>

      <g transform="translate(422 190)">
        <path d="M0 16V-2M-5 4 0-2 5 4" stroke="#9A8B77" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <text x="0" y="28" textAnchor="middle" fill="#9A8B77" fontSize="8" fontFamily="Inter, sans-serif">
          N
        </text>
      </g>
    </svg>
  );
}
