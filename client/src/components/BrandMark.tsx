export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="1" width="38" height="38" rx="10" fill="#11161F" />
      <rect
        x="8"
        y="11"
        width="16"
        height="11"
        rx="2.2"
        fill="none"
        stroke="#F8FAFC"
        strokeWidth="1.8"
      />
      <rect x="16" y="18" width="16" height="11" rx="2.2" fill="#2563EB" />
    </svg>
  );
}
