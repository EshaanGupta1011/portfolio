// The animated drawing at the top of each page. All decorative, so hidden from screen readers.

// Experience: the hum of the power grid.
const hum = (a, b, mid) => {
  let d = "";
  for (let x = 0; x <= 2880; x += 12) {
    const t = (x / 1440) * Math.PI * 2;
    d += `${d ? "L" : "M"}${x} ${(mid - a * Math.sin(t * 3) - b * Math.sin(t * 7 + 1)).toFixed(1)}`;
  }
  return d;
};
export const Hum = () => (
  <div className="hum" data-scene aria-hidden="true">
    {[[34, 12, 100, "far"], [44, 18, 110, "near"]].map(([a, b, mid, name]) => (
      <svg key={name} className={name} viewBox="0 0 2880 200" preserveAspectRatio="none">
        <path d={hum(a, b, mid)} fill="none" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
    ))}
  </div>
);

// Projects: a network whose outputs are the kinds of work. Choosing a filter sends every signal there.
const XS = [16, 124, 232, 340];
const node = (layer, i, n) => [XS[layer], 190 + (i - (n - 1) / 2) * (layer === 3 ? 70 : 58)];
const SIZES = [4, 6, 6];
export const Network = ({ kinds, active }) => {
  const sizes = [...SIZES, kinds.length];
  const at = (l, i) => node(l, i, sizes[l]).join(" ");
  let wires = "";
  for (let l = 0; l < 3; l++)
    for (let i = 0; i < sizes[l]; i++) for (let j = 0; j < sizes[l + 1]; j++) wires += `M${at(l, i)}L${at(l + 1, j)}`;

  return (
    <svg className="network" viewBox="0 0 560 380" data-scene aria-hidden="true">
      <path d={wires} stroke="#ffffff" strokeOpacity="0.13" strokeWidth="1.2" />
      {Array.from({ length: 10 }, (_, k) => {
        const out = active < 0 ? k % kinds.length : active;
        const d = `M${at(0, k % 4)}L${at(1, (k * 5 + 1) % 6)}L${at(2, (k * 7 + 2) % 6)}L${at(3, out)}`;
        return <path key={k} d={d} pathLength="1" className="pulse" data-kind={kinds[out]} style={{ "--t": `${-k * 0.47}s` }} />;
      })}
      {SIZES.flatMap((n, l) => Array.from({ length: n }, (_, i) => {
        const [x, y] = node(l, i, n);
        return <circle key={`${l}-${i}`} cx={x} cy={y} r="7" fill={l ? "var(--node)" : "#ffffff"} />;
      }))}
      {kinds.map((k, i) => {
        const [x, y] = node(3, i, kinds.length);
        return (
          <g key={k} data-kind={k} className={active < 0 || active === i ? "out" : "out dim"}>
            <circle cx={x} cy={y} r="12" />
            <text x={x + 26} y={y + 7} fontSize="20" fontWeight="600">{k}</text>
          </g>
        );
      })}
    </svg>
  );
};

// Writing: a pen stroke under the title.
export const PenStroke = () => (
  <svg className="pen" viewBox="0 0 420 40" fill="none" aria-hidden="true">
    <path pathLength="1" d="M6 26C58 6 82 8 74 22C66 36 112 30 150 16C176 7 190 12 180 23C172 33 214 30 262 18C312 6 366 10 414 20" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Contact: two minds, trading ideas.
const ARCS = ["M96 90C170 10 310 10 384 90", "M384 90C310 170 170 170 96 90", "M96 90H384"];
export const TwoMinds = () => (
  <svg className="minds" viewBox="0 0 480 180" data-scene aria-hidden="true">
    {ARCS.map((d, i) => (
      <g key={d} fill="none">
        <path d={d} stroke="#ffffff" strokeOpacity="0.2" strokeWidth="2" />
        <path d={d} pathLength="1" className="pulse" style={{ "--t": `${-i * 1.1}s`, stroke: i === 1 ? "var(--accent)" : "var(--blue)" }} />
      </g>
    ))}
    {[[96, "var(--blue)"], [384, "var(--accent)"]].map(([x, c]) => (
      <g key={x} fill={c}>
        <circle cx={x} cy="90" r="34" className="ripple" />
        <circle cx={x} cy="90" r="34" />
      </g>
    ))}
  </svg>
);
