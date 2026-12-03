export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 64" className={className} aria-hidden="true">
      <path
        d="M24 3C24 3 6 28 6 40a18 18 0 0 0 36 0C42 28 24 3 24 3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M16 34h16M20 34v14M28 34v14M18 48h12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}
