export function Mandala({ className = "" }: { className?: string }) {
  const rays = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden
      className={`pointer-events-none select-none text-gold ${className}`}
    >
      <circle cx="200" cy="200" r="186" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" />
      <circle cx="200" cy="200" r="168" stroke="currentColor" strokeWidth="1" />
      <circle cx="200" cy="200" r="126" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 5" />
      <circle cx="200" cy="200" r="82" stroke="currentColor" strokeWidth="1" />
      <circle cx="200" cy="200" r="38" stroke="currentColor" strokeWidth="0.9" />
      {rays.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 200 200)`}>
          <path d="M200 18 L208 44 L200 66 L192 44 Z" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="200" cy="14" r="2.2" fill="currentColor" />
        </g>
      ))}
      {petals.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 200 200)`}>
          <path
            d="M200 74 C216 96 216 122 200 144 C184 122 184 96 200 74 Z"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <path
            d="M200 148 C209 162 209 178 200 190 C191 178 191 162 200 148 Z"
            stroke="currentColor"
            strokeWidth="0.8"
          />
        </g>
      ))}
    </svg>
  );
}