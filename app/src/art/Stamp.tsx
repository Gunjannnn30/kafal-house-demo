/* A rotating rubber-stamp badge. The words run around a circle via textPath,
   which is the cheapest way to get a real circular stamp without an image. */
export function Stamp() {
  return (
    <svg className="stamp" viewBox="0 0 120 120" role="img" aria-label="Roasted here, Tuesdays">
      <defs>
        <path id="stamp-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="var(--paper-2)" stroke="var(--line-2)" />
      <circle cx="60" cy="60" r="30" fill="none" stroke="var(--line)" />
      <text
        fill="var(--forest)"
        fontSize="8.4"
        fontWeight="600"
        letterSpacing="2.6"
        fontFamily="Inter, sans-serif"
      >
        <textPath href="#stamp-circle" startOffset="2%">
          ROASTED HERE · TUESDAYS · SMALL BATCH ·
        </textPath>
      </text>
      <path d="M50 66c2.6-6.2 6.9-9.3 13.1-9.3-1.6 6.2-6 9.3-13.1 9.3Z" fill="var(--clay)" />
    </svg>
  );
}
