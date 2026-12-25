/* A botanical plate for the story section: the kafal berry the house is named
   after, drawn to look like it came out of a field guide, with the altitude and
   the picking months printed underneath. */
export function BerryBranch() {
  return (
    <svg viewBox="0 0 460 440" role="img" aria-label="Botanical drawing of a kafal branch with leaves and berries">
      <rect width="460" height="440" fill="#FFFDF7" />
      <rect x="14" y="14" width="432" height="412" fill="none" stroke="#E2D3BC" />

      <text x="34" y="48" fill="#7B6F63" fontSize="9" letterSpacing="2.4" fontFamily="Inter, sans-serif" fontWeight="600">
        MYRICA ESCULENTA
      </text>
      <text x="34" y="66" fill="#B85C2C" fontSize="8.5" letterSpacing="2" fontFamily="Inter, sans-serif" fontWeight="600">
        KAFAL · BAYBERRY
      </text>

      <path d="M96 372C140 330 178 288 214 240c34-46 58-84 74-124" stroke="#4A5F45" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      <path d="M214 240c22 6 40 4 58-4" stroke="#4A5F45" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M258 196c-18-4-30-14-34-28" stroke="#4A5F45" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M158 306c-16 2-30-4-38-16" stroke="#4A5F45" strokeWidth="3" fill="none" strokeLinecap="round" />

      <g fill="#5C7A5A">
        <path d="M206 246c-30-6-48-26-48-48 26 2 44 18 48 48Z" />
        <path d="M232 214c22-24 50-28 68-20-10 24-36 34-68 20Z" />
        <path d="M262 176c-26-2-42-18-44-38 24 0 40 14 44 38Z" />
        <path d="M150 300c-26 4-46-6-56-24 24-6 46 4 56 24Z" />
      </g>
      <g fill="#4E6B50">
        <path d="M286 152c18-22 42-26 58-18-8 22-30 32-58 18Z" />
        <path d="M186 330c-22 8-42 2-52-12 20-8 40-2 52 12Z" />
      </g>
      <g stroke="#3B5440" strokeWidth="1.1" fill="none" opacity="0.6">
        <path d="M206 246c-14-10-26-24-30-36" />
        <path d="M232 214c14-8 30-14 44-16" />
        <path d="M286 152c14-6 28-10 40-12" />
        <path d="M150 300c-14-2-28-10-36-18" />
      </g>

      <g>
        <circle cx="272" cy="240" r="13" fill="#4A2438" />
        <circle cx="294" cy="252" r="11" fill="#552A3E" />
        <circle cx="268" cy="262" r="10" fill="#3F1F31" />
        <circle cx="266" cy="234" r="3.4" fill="#F3D9C6" opacity="0.55" />
        <circle cx="290" cy="248" r="2.8" fill="#F3D9C6" opacity="0.45" />
        <circle cx="224" cy="212" r="10" fill="#4A2438" />
        <circle cx="240" cy="222" r="8.5" fill="#552A3E" />
        <circle cx="221" cy="207" r="2.6" fill="#F3D9C6" opacity="0.5" />
        <circle cx="170" cy="300" r="9" fill="#3F1F31" />
        <circle cx="182" cy="290" r="7.5" fill="#4A2438" />
      </g>

      <g stroke="#C9B79B" strokeWidth="1">
        <path d="M34 396h56" />
        <path d="M34 391v10M90 391v10" />
      </g>
      <text x="98" y="400" fill="#7B6F63" fontSize="8" letterSpacing="1.4" fontFamily="Inter, sans-serif">
        5 CM
      </text>
      <text x="34" y="418" fill="#7B6F63" fontSize="8.5" letterSpacing="1.6" fontFamily="Inter, sans-serif">
        1,800 M · MAY–JUNE · MUSSOORIE RIDGE
      </text>
      <text x="426" y="418" textAnchor="end" fill="#B85C2C" fontSize="9" fontFamily="Fraunces, serif" fontStyle="italic">
        plate i
      </text>
    </svg>
  );
}
