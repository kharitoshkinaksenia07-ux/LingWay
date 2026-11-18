export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`brand-lockup ${className}`}
      role="img"
      aria-label="LingWay — английский для путешествий"
    >
      <svg viewBox="0 0 64 64" className="brand-mark" aria-hidden="true" focusable="false">
        <rect width="64" height="64" rx="16" fill="var(--action)" />
        <path
          d="M20 16v26h22"
          fill="none"
          stroke="var(--core-gray-00)"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="46" cy="22" r="5" fill="var(--core-gray-00)" />
      </svg>
      <span className="brand-word text-ink">
        Ling<span className="brand-way">Way</span>
      </span>
    </span>
  );
}
