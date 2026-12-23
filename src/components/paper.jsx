import { useState } from "react";

// Diagrams for the DR VisionNet page, drawn for this site from the numbers in the paper.
const VESSELS = [
  "M136 100C122 70 104 52 74 44", "M136 100C116 84 88 82 58 90", "M136 100C122 130 104 148 74 156",
  "M136 100C116 114 90 120 60 116", "M112 66C104 58 96 40 98 28", "M112 134C104 142 98 158 100 172",
  "M140 96C148 74 156 62 164 56", "M140 104C148 126 156 138 164 144",
];
// Lesions appear in this order as the disease progresses.
const SPOTS = [[84, 104, 2], [96, 72, 2], [70, 128, 2.2], [104, 124, 2.6], [58, 78, 2.8], [88, 144, 3], [118, 52, 3], [48, 104, 3.4], [76, 60, 3.6], [112, 150, 4], [62, 140, 4], [92, 92, 4.4]];
const EXUDATES = [[78, 92, 3], [70, 98, 2.4], [90, 118, 3.4], [82, 124, 2.6], [100, 108, 3], [66, 110, 3]];
const LEVELS = [[0, 0, 0], [3, 0, 0], [7, 3, 0], [12, 6, 0], [12, 6, 1]];

export const Retina = ({ level = 0, dull, scan, label }) => {
  const [spots, exudates, growth] = LEVELS[level];
  const id = `eye-${level}-${dull ? "raw" : "clean"}`;
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={label}>
      <defs>
        <radialGradient id={id} cx="0.42" cy="0.5" r="0.62">
          <stop offset="0" stopColor={dull ? "#8f5230" : "#e08a4a"} />
          <stop offset="1" stopColor={dull ? "#5f3320" : "#a8431f"} />
        </radialGradient>
        {scan && (
          <>
            <linearGradient id={`${id}-beam`} x2="0" y2="1"><stop offset="0" stopColor="#9cd0ff" stopOpacity="0" /><stop offset="0.94" stopColor="#9cd0ff" stopOpacity="0.55" /><stop offset="1" stopColor="#ffffff" /></linearGradient>
            <clipPath id={`${id}-disc`}><circle cx="100" cy="100" r="92" /></clipPath>
          </>
        )}
      </defs>
      <circle cx="100" cy="100" r="92" fill={`url(#${id})`} />
      <g fill="none" stroke={dull ? "#6d3a24" : "#7c1f14"} strokeWidth={dull ? 2.4 : 3} strokeLinecap="round">
        {VESSELS.map((d) => <path key={d} d={d} />)}
      </g>
      <circle cx="138" cy="100" r="15" fill={dull ? "#b07a50" : "#ffd896"} />
      {SPOTS.slice(0, spots).map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={dull ? "#5e2f1e" : "#5c0f0b"} />)}
      {EXUDATES.slice(0, exudates).map(([x, y, r]) => <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={dull ? "#a06a42" : "#ffe9a8"} />)}
      {growth > 0 && (
        <path d="M138 86C132 74 142 70 136 60M144 88C154 80 148 72 158 68M142 114C152 120 146 130 158 132M134 114C126 124 136 130 128 140" fill="none" stroke="#5c0f0b" strokeWidth="2.6" strokeLinecap="round" />
      )}
      {scan && (
        <g clipPath={`url(#${id}-disc)`}>
          <rect className="beam" y="-60" width="200" height="60" fill={`url(#${id}-beam)`} style={{ "--t": `${level * 0.35}s` }} />
        </g>
      )}
    </svg>
  );
};

// Drag across the retina to compare it before and after cleaning.
export const Compare = () => {
  const [x, setX] = useState(50);
  return (
    <div className="compare">
      <div className="compare-eye" style={{ "--x": `${x}%` }}>
        <Retina level={3} dull label="Drawing of a dim, unprocessed retina scan" />
        <div className="compare-after"><Retina level={3} label="Drawing of the same scan after cleaning" /></div>
        <span className="compare-line" aria-hidden="true" />
        <input type="range" min="0" max="100" value={x} onChange={(e) => setX(Number(e.target.value))} aria-label="Compare the scan before and after cleaning" />
      </div>
      <div className="compare-labels"><span>Before</span><span>Drag to compare</span><span>After</span></div>
    </div>
  );
};

const Box = ({ x, y = 110, w = 116, h = 92, fill = "var(--paper)", ink = "var(--ink)", title, sub }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="16" fill={fill} />
    <text x={x + w / 2} y={y + h / 2 - 4} textAnchor="middle" fontSize="18" fontWeight="600" fill={ink}>{title}</text>
    <text x={x + w / 2} y={y + h / 2 + 20} textAnchor="middle" fontSize="15" fill={ink} opacity="0.78">{sub}</text>
  </g>
);

export const Architecture = () => (
  <div className="panel dark"><div className="scroll" tabIndex="0" role="group" aria-label="Network diagram, scrolls sideways on small screens">
    <svg viewBox="0 0 1120 312" className="arch" data-scene role="img" aria-label="DR VisionNet: input, block one, two parallel branches that are added together, block two, block three, then a classifier with five outputs">
      <g fill="none" stroke="var(--node)" strokeWidth="3" strokeLinejoin="round">
        <path d="M126 156H150M266 156H296M296 156V74H320M296 156V238H320M460 74H490V134M460 238H490V178M512 156H550M666 156H700M816 156H850" />
      </g>
      {["M126 156H296V74H490V156H1002", "M126 156H296V238H490V156H1002"].map((d, i) => (
        <path key={d} d={d} pathLength="1" className="pulse" style={{ "--t": `${-i * 1.4}s`, stroke: i ? "var(--accent)" : "var(--blue)" }} />
      ))}
      <Box x={10} title="Scan" sub="224 × 224" fill="var(--body)" />
      <Box x={150} title="Block 1" sub="32 channels" />
      <Box x={320} y={30} w={140} h={88} title="Shortcut" sub="64 channels" />
      <Box x={320} y={194} w={140} h={88} title="Residual" sub="64 channels" />
      <circle cx="490" cy="156" r="22" fill="var(--blue)" />
      <path d="M490 147V165M481 156H499" stroke="var(--bg)" strokeWidth="3" strokeLinecap="round" />
      <Box x={550} title="Block 2" sub="128 channels" />
      <Box x={700} title="Block 3" sub="256 channels" />
      <Box x={850} w={124} title="Classifier" sub="256 to 128" />
      {["None", "Mild", "Moderate", "Severe", "Proliferative"].map((t, i) => (
        <g key={t}>
          <path d={`M974 156C990 156 988 ${52 + i * 52} 1002 ${52 + i * 52}`} fill="none" stroke="var(--node)" strokeWidth="2.5" />
          <circle cx="1008" cy={52 + i * 52} r="6" fill="var(--blue)" />
          <text x="1022" y={57 + i * 52} fontSize="15" fontWeight="500" fill="var(--ink)">{t}</text>
        </g>
      ))}
    </svg>
  </div></div>
);

export const SizeCompare = () => {
  const small = 260 * Math.sqrt(619365 / 14974987);
  return (
    <svg viewBox="0 0 520 300" className="size" role="img" aria-label="ResNet-50 trains 15 million parameters. DR VisionNet has 619 thousand, 24 times fewer">
      <rect x="0" y="20" width="260" height="260" rx="22" fill="var(--paper)" />
      <text x="24" y="60" fontSize="19" fontWeight="600" fill="var(--ink)">ResNet-50</text>
      <text x="24" y="86" fontSize="17" fill="var(--sub)">15 million</text>
      <rect x="300" y={280 - small} width={small} height={small} rx="9" fill="var(--blue)" />
      <text x="300" y="180" fontSize="19" fontWeight="600" fill="var(--ink)">DR VisionNet</text>
      <text x="300" y="206" fontSize="17" fill="var(--sub)">619 thousand</text>
    </svg>
  );
};
