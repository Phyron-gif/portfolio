/* Cassava: a five-lobed leaf, each lobe with its own texture, one per category. */
const lobe = 'M0 0C-20-50-56-120-46-196-40-246-16-286 0-322 16-286 40-246 46-196 56-120 20-50 0 0Z';
const lobes = [[-104, 0.72, 'l-dots'], [-52, 0.92, 'l-solid'], [0, 1.06, 'l-lines'], [52, 0.92, 'l-mid'], [104, 0.72, 'l-open']];

export default function Leaf() {
  return (
    <svg className="art-leaf" viewBox="0 0 640 560" aria-hidden="true">
      <defs>
        <pattern id="leaf-dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="3.200" /></pattern>
        <pattern id="leaf-lines" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><path d="M0 4.500H9" /></pattern>
      </defs>
      <path className="stem" d="M320 372C322 430 306 490 268 552" />
      {lobes.map(([a, s, c]) => (
        <g key={a} transform={`translate(320 372) rotate(${a}) scale(${s})`}>
          <g className="lobe">
            <path className={c} d={lobe} />
            <path className={`vein ${c}-vein`} d="M0-6V-290M0-70-28-112M0-70 28-112M0-130-34-176M0-130 34-176M0-190-26-228M0-190 26-228" />
          </g>
        </g>
      ))}
    </svg>
  );
}
