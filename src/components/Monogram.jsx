import mark from '../data/monogram.json';

/* Small solid mark for the navigation and footer. */
export function MonogramSmall() {
  return (
    <svg className="mono-small" viewBox={mark.viewBox} aria-hidden="true">
      <path className="mono-p" d={mark.p.outline} />
      <path className="mono-t" d={mark.t.outline} />
    </svg>
  );
}

/* The large mark. `view` is solid, points, code or curves. */
export function Monogram({ view }) {
  const letters = [['p', mark.p], ['t', mark.t]];
  return (
    <svg className="mono" data-view={view} viewBox={mark.viewBox} role="img" aria-label="TP monogram">
      <g className="mono-solid">
        {letters.map(([k, l]) => <path key={k} className={`mono-${k}`} d={l.outline} />)}
      </g>
      <g className="mono-points">
        {letters.map(([k, l]) => (
          <g key={k} className={`ink-${k}`}>
            <path className="links" d={l.links} />
            <path className="dots-s" d={l.dotsSmall} />
            <path className="dots-l" d={l.dotsLarge} />
          </g>
        ))}
      </g>
      <g className="mono-code">
        {letters.map(([k, l]) => <path key={k} className={`ink-${k}`} d={l.code} />)}
      </g>
      <g className="mono-curves">
        {letters.map(([k, l]) => (
          <g key={k} className={`ink-${k}`}>
            <path className="tint" d={l.outline} />
            <path className="handles" d={l.handles} />
            <path className="handle-points" d={l.handlePoints} />
            <path className="anchors" d={l.anchors} />
          </g>
        ))}
      </g>
    </svg>
  );
}
