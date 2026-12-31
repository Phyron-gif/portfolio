import loop from '../data/loop.json';

/* ReLoop: one continuous strip that passes over and under itself. */
const strip = [['casing', 74], ['band', 60], ['groove', 30], ['band-2', 24], ['groove', 4]];

export default function Loop() {
  return (
    <svg className="art-loop" viewBox="10 -56 580 580" aria-hidden="true">
      {[loop.full, ...loop.over].map((d, i) =>
        strip.map(([c, w], n) => (i === 0 && n === 0 ? null : <path key={`${i}${n}`} className={c} d={d} strokeWidth={w} />)))}
      <path className="flow" d={loop.full} />
    </svg>
  );
}
