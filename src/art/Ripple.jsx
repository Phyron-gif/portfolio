/* WaterVoice: a report dropped from a phone, spreading like rings in water. */
export default function Ripple() {
  return (
    <svg className="art-ripple" viewBox="0 0 600 300" aria-hidden="true">
      <g className="rings">{[52, 104, 160, 220, 284].map((r) => <ellipse key={r} cx="300" cy="196" rx={r} ry={r * 0.34} />)}</g>
      <rect className="phone" x="236" y="-40" width="128" height="196" rx="18" />
      <path className="drop" d="M300 60C318 88 328 102 328 118a28 28 0 0 1-56 0C272 102 282 88 300 60Z" />
    </svg>
  );
}
