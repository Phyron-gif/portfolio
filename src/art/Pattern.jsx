/* Stitch Connect: sewing pattern pieces drawn with the curve handles of a design tool. */
export default function Pattern() {
  const box = (x, y) => <rect key={`${x}-${y}`} className="node" x={x - 6} y={y - 6} width="12" height="12" />;
  return (
    <svg className="art-pattern" viewBox="0 0 680 540" aria-hidden="true">
      <path className="piece" d="M150 66 232 40C240 92 296 110 344 92L352 500H92C100 420 120 350 106 262 156 236 176 150 150 66Z" />
      <path className="stitch" pathLength="600" d="M168 78 220 62C240 112 290 128 326 114L333 482H112C120 414 138 350 126 272 172 244 190 160 168 78Z" />
      <path className="piece light" d="M424 236C452 200 470 118 520 112 570 118 588 200 616 236L590 500H450Z" />
      <path className="stitch dark" d="M444 240C470 206 484 136 520 130 556 136 570 206 596 240L573 482H467Z" />
      <path className="handle" d="M232 40 240 92M344 92 296 110M106 262 156 236M150 66 176 150M424 236 452 200M520 112 470 118M520 112 570 118M616 236 588 200" />
      {[[232, 40], [344, 92], [106, 262], [150, 66], [424, 236], [520, 112], [616, 236]].map(([x, y]) => box(x, y))}
      {[[240, 92], [296, 110], [156, 236], [176, 150], [452, 200], [470, 118], [570, 118], [588, 200]].map(([x, y]) => <circle key={`${x}-${y}`} className="grip" cx={x} cy={y} r="5" />)}
      <path className="grain" d="M222 220V400M214 232l8-14 8 14M214 388l8 14 8-14M520 270V420M512 282l8-14 8 14M512 408l8 14 8-14" />
    </svg>
  );
}
