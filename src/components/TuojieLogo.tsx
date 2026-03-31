export default function TuojieLogo({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer circle */}
      <circle cx="50" cy="50" r="44" stroke="#1A5B9A" strokeWidth="5" fill="white" />
      {/* Bridge deck (curved road) */}
      <path
        d="M20 60 Q50 50 80 60"
        stroke="#1A5B9A"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Left tower */}
      <line x1="35" y1="35" x2="35" y2="65" stroke="#1A5B9A" strokeWidth="4" strokeLinecap="round" />
      {/* Right tower */}
      <line x1="65" y1="35" x2="65" y2="65" stroke="#1A5B9A" strokeWidth="4" strokeLinecap="round" />
      {/* Left cable */}
      <path
        d="M35 35 L50 28 L65 35"
        stroke="#1A5B9A"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Support lines from towers to deck */}
      <line x1="35" y1="45" x2="28" y2="58" stroke="#1A5B9A" strokeWidth="2" strokeLinecap="round" />
      <line x1="65" y1="45" x2="72" y2="58" stroke="#1A5B9A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
