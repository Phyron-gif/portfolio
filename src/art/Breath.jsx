/* BreatheSafe: breathing that grows short and quick, with a marker before it does. */
const wave = (gain) => {
  let d = '';
  let phase = 0;
  for (let x = 0; x <= 600; x += 5) {
    const k = 1 / (1 + Math.exp((x - 390) / 34));
    phase += 0.34 - 0.23 * k;
    d += `${x ? 'L' : 'M'}${x} ${(150 - Math.sin(phase) * (22 + 74 * k) * gain).toFixed(1)}`;
  }
  return d;
};
const waves = [1, 0.72, 0.44, 0.16].map(wave);

export default function Breath() {
  return (
    <svg className="art-breath" viewBox="0 0 600 300" aria-hidden="true">
      <g className="waves">{waves.map((d) => <path key={d} d={d} />)}</g>
      <path className="marker" d="M340 24V276" />
      <circle className="marker-dot" cx="340" cy="24" r="9" />
    </svg>
  );
}
