/* The house mark: a coffee cherry in a circle, drawn rather than imported so
   it stays sharp at every size and can take the ink colour from CSS. */
export function Mark({ size = 34, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      role="img"
      aria-label="Kafal House mark"
    >
      <circle cx="20" cy="20" r="20" fill="var(--forest)" />
      <path d="M10 27.2c3.9-9.2 10.2-13.8 19.4-13.8-2.4 9.2-8.9 13.8-19.4 13.8Z" fill="#FBF5EC" />
      <path
        d="M12.6 25.4c3.6-4.6 8-7.7 13.2-9.4"
        stroke="var(--forest)"
        strokeWidth="1.3"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="26.5" cy="13.2" r="2.1" fill="var(--clay)" />
    </svg>
  );
}
