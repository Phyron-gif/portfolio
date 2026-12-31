import { about, interests } from '../data/site.js';

const swatches = {
  points: <><path className="s-link" d="M10 46 30 18 54 40 82 12 104 38 126 20M30 18 50 62 54 40 78 58 104 38" /><path className="s-dot" d="M10 46h0M30 18h0M54 40h0M82 12h0M104 38h0M126 20h0M50 62h0M78 58h0" /></>,
  code: <path className="s-code" d="M6 14h34M52 14h60M22 30h54M88 30h20M22 46h24M58 46h62M6 62h48" />,
  curves: <><path className="s-link" d="M10 58 42 8M126 14 92 66" /><path className="s-curve" d="M10 58C42 8 92 66 126 14" /><path className="s-dot" d="M42 8h0M92 66h0" /><path className="s-box" d="M6 54h8v8H6ZM122 10h8v8h-8Z" /></>,
};

export default function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about-top">
          <h2 id="about-title">{about.title}</h2>
          <div className="about-copy">
            {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
        <dl className="facts">
          {about.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <ul className="interests">
          {interests.map((i) => (
            <li key={i.id}>
              <svg viewBox="0 0 136 74" aria-hidden="true">{swatches[i.id]}</svg>
              <h3>{i.title}</h3>
              <p>{i.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
