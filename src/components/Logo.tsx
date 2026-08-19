export function Logo({ className = "h-7 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 90"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M53 10H10V80H53M10 45H42"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M65 10H110M87.5 10V80"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
