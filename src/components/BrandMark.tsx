export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="64" height="64" rx="14" fill="#2B2824" />
      <path
        fill="#C4A574"
        d="M6 59V29.5A26 26 0 0 1 58 29.5V59H46V31A14 14 0 0 0 18 31V59Z"
      />
      <path fill="#F6F1E8" d="M21 59V32A11 11 0 0 1 43 32V59Z" />
      <rect x="26" y="36.5" width="12" height="4.5" rx="2.25" fill="#6F7F68" />
      <rect x="27.5" y="44" width="9" height="3.5" rx="1.75" fill="#9C7D4E" />
    </svg>
  );
}
