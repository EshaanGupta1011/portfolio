// Illustrations for project and experience cards. Plain SVG, so they cost almost nothing to load.
// The class names switch on movement (styles/motion.css). Without it, each drawing is complete as it stands.
const INK = "var(--ink)"; // lines, dots and labels
const BODY = "var(--body)"; // solid objects
const PAPER = "var(--paper)"; // screens, pages and boxes
const DARK = "var(--bg)";
const BLUE = "var(--tone)";
const MIST = "rgb(239 249 240 / 0.34)";

const Net = ({ xs, counts, gap, cy, r, dots, line, width }) => {
  const cols = xs.map((x, i) =>
    Array.from({ length: counts[i] }, (_, k) => [x, cy + (k - (counts[i] - 1) / 2) * gap])
  );
  const d = cols
    .slice(0, -1)
    .flatMap((col, i) => col.flatMap((a) => cols[i + 1].map((b) => `M${a.join(" ")}L${b.join(" ")}`)))
    .join("");
  return (
    <>
      <path d={d} stroke={line} strokeWidth={width} fill="none" />
      {cols.flatMap((col, i) => col.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={dots[i]} />))}
    </>
  );
};

const Model = () => (
  <svg viewBox="0 0 660 480" role="img" aria-label="A large neural network distilled into a small one that runs on a chip">
    <Net xs={[50, 140, 230, 320]} counts={[6, 8, 8, 6]} gap={48} cy={240} r={11} dots={[INK, "var(--node)", "var(--node)", BLUE]} line="var(--paper)" width={1.4} />
    {["M50 120L140 168L230 72L320 216", "M50 216L140 312L230 264L320 120", "M50 360L140 216L230 360L320 312", "M50 264L140 408L230 168L320 360"].map((d, i) => (
      <path key={d} d={d} pathLength="1" className="pulse" style={{ "--t": `${-i * 0.8}s` }} />
    ))}
    <path className="nudge" d="M362 240H408M396 228L409 240L396 252" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {[-48, -16, 16, 48].map((o) => (
      <path key={o} d={`M${532 + o} 142V338M434 ${240 + o}H630`} stroke="var(--node)" strokeWidth="7" strokeLinecap="round" />
    ))}
    <rect x="452" y="160" width="160" height="160" rx="26" fill={BODY} />
    <g className="twinkle"><Net xs={[490, 532, 574]} counts={[2, 3, 2]} gap={36} cy={240} r={9} dots={["#ffffff", "var(--node)", BLUE]} line="var(--tone)" width={1.6} /></g>
  </svg>
);

const EXPERTS = [68, 154, 240, 326];
const PAIRS = [[0, 2], [1, 3]];
const wire = (y) => `M130 197H238C300 197 290 ${y} 344 ${y}H474C528 ${y} 518 197 574 197`;

const Experts = () => (
  <svg viewBox="0 0 660 394" role="img" aria-label="A router sends one word to two of four experts, then combines their answers">
    {EXPERTS.map((y, i) => (
      <g key={y}>
        <path d={wire(y)} fill="none" stroke="var(--wire)" strokeWidth="3" />
        <rect x="344" y={y - 31} width="130" height="62" rx="16" fill={PAPER} />
        <text x="409" y={y + 7} textAnchor="middle" fontSize="19" fontWeight="600" fill={INK}>Expert {i + 1}</text>
      </g>
    ))}
    {PAIRS.map((pair, p) => (
      <g key={p} className="turn" style={{ "--n": p, "--of": 2 }} opacity={p ? 0 : 1}>
        {pair.map((i) => (
          <g key={i}>
            <path d={wire(EXPERTS[i])} fill="none" stroke={BLUE} strokeWidth="5" />
            <path d={wire(EXPERTS[i])} pathLength="1" className="pulse" style={{ "--t": `${i * 0.15}s` }} />
            <rect x="344" y={EXPERTS[i] - 31} width="130" height="62" rx="16" fill={BLUE} />
            <text x="409" y={EXPERTS[i] + 7} textAnchor="middle" fontSize="19" fontWeight="600" fill="var(--bg)">Expert {i + 1}</text>
          </g>
        ))}
      </g>
    ))}
    <rect x="28" y="170" width="106" height="54" rx="27" fill={PAPER} />
    <text x="81" y="204" textAnchor="middle" fontSize="20" fontWeight="600" fill={INK}>token</text>
    <circle cx="214" cy="197" r="28" fill="var(--accent)" />
    <path d="M203 197H225M217 188L226 197L217 206" stroke="var(--bg)" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="598" cy="197" r="28" fill="var(--accent)" />
    <path d="M598 186V208M587 197H609" stroke="var(--bg)" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

const MODELS = [["Claude", 76], ["Gemini", 160], ["GLM", 244]];
const routeTo = (y) => (y === 160 ? "M210 160H366" : `M210 160H262C318 160 306 ${y} 366 ${y}`);

const Route = () => (
  <svg viewBox="0 0 560 320" role="img" aria-label="One chat message routed to Claude, Gemini or GLM">
    {MODELS.map(([t, y]) => (
      <g key={t}>
        <path d={routeTo(y)} fill="none" stroke="var(--wire)" strokeWidth="4" />
        <rect x="366" y={y - 28} width="132" height="56" rx="28" fill={PAPER} />
        <text x="432" y={y + 7} textAnchor="middle" fontSize="20" fontWeight="600" fill={INK}>{t}</text>
      </g>
    ))}
    {MODELS.map(([t, y], i) => (
      <g key={t} className="turn" style={{ "--n": i, "--of": 3 }} opacity={i ? 0 : 1}>
        <path d={routeTo(y)} fill="none" stroke={BLUE} strokeWidth="5" />
        <path d={routeTo(y)} pathLength="1" className="pulse" />
        <rect x="366" y={y - 28} width="132" height="56" rx="28" fill={BLUE} />
        <text x="432" y={y + 7} textAnchor="middle" fontSize="20" fontWeight="600" fill={DARK}>{t}</text>
      </g>
    ))}
    <path d="M86 112H186A24 24 0 0 1 210 136V184A24 24 0 0 1 186 208H112L84 232V208A24 24 0 0 1 62 184V136A24 24 0 0 1 86 112Z" fill={BODY} />
    <rect x="88" y="140" width="92" height="10" rx="5" fill="#ffffff" />
    <rect x="88" y="164" width="62" height="10" rx="5" fill={MIST} />
    <circle cx="262" cy="160" r="12" fill={BLUE} />
  </svg>
);

const Phone = () => (
  <svg viewBox="0 0 560 320" role="img" aria-label="A phone writing text on its own">
    <rect x="178" y="34" width="204" height="330" rx="34" fill={BODY} />
    <rect x="187" y="43" width="186" height="330" rx="26" fill={DARK} />
    <rect x="252" y="54" width="56" height="15" rx="7.5" fill={BODY} />
    <rect x="262" y="94" width="94" height="36" rx="18" fill={BLUE} />
    {[[154, 138], [177, 150], [200, 118], [223, 144], [246, 64]].map(([y, w], i) => (
      <rect key={y} className="type" style={{ "--n": i }} x="204" y={y} width={w} height="11" rx="5.5" fill={MIST} />
    ))}
    <rect className="caret" x="275" y="242" width="4" height="19" rx="2" fill={BLUE} />
  </svg>
);

const JOINTS = [[0, 0], [-42, -30], [-78, -66], [-104, -102], [-124, -134], [-35, -130], [-46, -186], [-51, -221], [-55, -251], [0, -140], [0, -201], [0, -240], [0, -275], [32, -131], [41, -187], [45, -223], [48, -252], [62, -112], [79, -152], [89, -179], [97, -204]];
// Each finger sways from its own knuckle: the joints it is made of, and the one it turns on.
const FINGERS = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20]];
const PALM = [[0, 1], [0, 5], [5, 9], [9, 13], [13, 17], [0, 17]];

const Bone = ({ a, b }) => (
  <line x1={JOINTS[a][0]} y1={JOINTS[a][1]} x2={JOINTS[b][0]} y2={JOINTS[b][1]} stroke="var(--body)" strokeWidth="13" strokeLinecap="round" />
);
const Joint = ({ i, tip }) => <circle cx={JOINTS[i][0]} cy={JOINTS[i][1]} r={tip ? 9 : 6} fill={tip ? BLUE : INK} />;

const Hand = () => (
  <svg viewBox="0 0 560 320" role="img" aria-label="Hand landmarks being read as a sign">
    <g transform="translate(286 304)">
      {PALM.map(([a, b]) => <Bone key={`${a}-${b}`} a={a} b={b} />)}
      {FINGERS.map((f, n) => (
        <g key={n} className="finger" style={{ "--n": n, transformOrigin: `${JOINTS[f[0]][0]}px ${JOINTS[f[0]][1]}px` }}>
          {f.slice(1).map((b, i) => <Bone key={b} a={f[i]} b={b} />)}
          {f.map((i, k) => <Joint key={i} i={i} tip={k === 3} />)}
        </g>
      ))}
      <Joint i={0} />
    </g>
  </svg>
);

const Report = () => (
  <svg viewBox="0 0 560 320" role="img" aria-label="A medical report turned into a trend line">
    <g transform="rotate(-5 200 190)">
      <rect x="112" y="62" width="180" height="240" rx="14" fill={PAPER} />
      <rect x="134" y="88" width="78" height="12" rx="6" fill={INK} />
      {[[120, 136], [142, 112], [164, 130], [186, 92], [208, 124]].map(([y, w]) => (
        <rect key={y} x="134" y={y} width={w} height="9" rx="4.5" fill={MIST} />
      ))}
    </g>
    <rect x="248" y="122" width="214" height="146" rx="20" fill={BODY} />
    <path className="draw" pathLength="1" d="M272 226L306 206L340 214L376 178L410 186L438 156" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    <circle className="land" cx="438" cy="156" r="8" fill="#ffffff" />
  </svg>
);

const signal = (x) => 160 - 38 * Math.sin(x / 33) - 24 * Math.sin(x / 13 + 1) - 10 * Math.sin(x / 6);
const trace = (from, to) => {
  let d = "";
  for (let x = from; x <= to; x += 4) d += `${d ? "L" : "M"}${x} ${signal(x).toFixed(1)}`;
  return d;
};

const Wave = () => (
  <svg viewBox="0 0 560 320" role="img" aria-label="A frequency signal continuing into a forecast">
    <rect x="376" width="184" height="320" fill="var(--paper)" />
    <clipPath id="forecast"><rect className="sweep" x="376" width="184" height="320" /></clipPath>
    <line x1="0" y1="160" x2="560" y2="160" stroke="var(--wire)" strokeWidth="1.5" />
    <path d={trace(0, 376)} fill="none" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    <path clipPath="url(#forecast)" d={trace(376, 560)} fill="none" stroke={BLUE} strokeWidth="5" strokeDasharray="1 10" strokeLinecap="round" />
    <circle className="ripple" cx="376" cy={signal(376)} r="9" fill={BLUE} />
    <circle cx="376" cy={signal(376)} r="9" fill={BLUE} />
  </svg>
);

const Feed = () => (
  <svg viewBox="0 0 560 320" role="img" aria-label="Many articles condensed into one short summary">
    {[[52, -7], [84, 3], [116, -2]].map(([y, a], i) => (
      <g key={y} transform={`rotate(${a} 160 ${y + 60})`}>
        <rect x="68" y={y} width="180" height="116" rx="14" fill={i === 2 ? BODY : PAPER} />
        {i === 2 && (
          <>
            <rect x="88" y={y + 22} width="92" height="11" rx="5.5" fill={INK} />
            {[[46, 138], [64, 120], [82, 132]].map(([o, w]) => <rect key={o} x="88" y={y + o} width={w} height="8" rx="4" fill={MIST} />)}
          </>
        )}
      </g>
    ))}
    <path className="nudge" d="M272 172H314M303 161L315 172L303 183" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="342" y="78" width="156" height="188" rx="22" fill={BLUE} />
    <rect x="364" y="104" width="66" height="12" rx="6" fill={DARK} />
    {[[136, 112], [156, 98], [176, 108]].map(([y, w], i) => <rect key={y} className="type" style={{ "--n": i }} x="364" y={y} width={w} height="9" rx="4.5" fill={DARK} opacity="0.45" />)}
    <path className="draw" pathLength="1" d="M364 228L374 238L392 218" stroke={DARK} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Electricity running down the line from one pylon to the next.
const PYLON = "M0 0L-34 190M0 0L34 190M-52 34H52M-42 66H42M-12 66L22 124M12 66L-22 124M-22 124L32 180M22 124L-32 180M-52 34L0 6L52 34";
const LINES = ["M-20 118Q74 176 168 94", "M168 94Q290 190 412 94", "M412 94Q506 176 600 118"];
const Grid = () => (
  <svg viewBox="0 0 560 320" role="img" aria-label="Power lines carrying electricity between two pylons">
    <path d="M40 272H520" stroke="var(--wire)" strokeWidth="4" strokeLinecap="round" />
    {[0, 32].map((dy) => LINES.map((d, i) => (
      <g key={`${dy}-${i}`} transform={`translate(0 ${dy})`} fill="none">
        <path d={d} stroke="var(--wire)" strokeWidth="3" />
        <path d={d} pathLength="1" className="pulse current" style={{ "--t": `${i * 0.8 + (dy ? 1.1 : 0)}s` }} />
      </g>
    )))}
    {[168, 412].map((x) => (
      <path key={x} d={PYLON} transform={`translate(${x} 62) scale(1 1.1)`} fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    ))}
  </svg>
);

const Window = ({ children }) => (
  <>
    <rect x="80" y="40" width="400" height="248" rx="22" fill={PAPER} />
    {[108, 128, 148].map((x) => <circle key={x} cx={x} cy="66" r="5.5" fill={MIST} />)}
    {children}
  </>
);

const Farm = () => (
  <svg viewBox="0 0 560 320" role="img" aria-label="A farm dashboard: a growing plant beside market prices">
    <Window>
      <rect x="104" y="92" width="150" height="172" rx="14" fill={BODY} />
      <path d="M126 232H232" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <g className="sprout" fill="none">
        <path d="M179 230V140" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <path d="M179 200C150 200 140 184 138 168C160 168 176 178 179 200ZM179 174C208 174 218 158 220 142C198 142 182 152 179 174ZM179 146C164 134 164 120 179 108C194 120 194 134 179 146Z" fill={BLUE} />
      </g>
      {[[278, 62], [322, 96], [366, 78], [410, 128]].map(([x, h], i) => (
        <rect key={x} className="rise-bar" style={{ "--n": i }} x={x} y={264 - h} width="30" height={h} rx="8" fill={i === 3 ? "var(--accent)" : BLUE} />
      ))}
      <rect x="278" y="98" width="92" height="11" rx="5.5" fill={INK} />
    </Window>
  </svg>
);

const Clinic = () => (
  <svg viewBox="0 0 560 320" role="img" aria-label="A dental clinic website with a button to book a visit">
    <Window>
      <path className="shine" d="M174 118C190 118 194 126 208 126C222 126 226 118 242 118C264 118 274 136 270 160C266 184 256 194 252 218C249 236 244 250 235 250C222 250 226 204 208 204C190 204 194 250 181 250C172 250 167 236 164 218C160 194 150 184 146 160C142 136 152 118 174 118Z" fill={INK} />
      <rect x="304" y="116" width="112" height="13" rx="6.5" fill={INK} />
      {[[146, 140], [166, 124]].map(([y, w], i) => <rect key={y} className="type" style={{ "--n": i }} x="304" y={y} width={w} height="10" rx="5" fill={MIST} />)}
      <rect x="304" y="204" width="122" height="42" rx="21" fill={BLUE} />
      <rect x="332" y="220" width="66" height="10" rx="5" fill={DARK} />
      <path className="tap" d="M404 232L404 264L412 257L418 270L425 267L419 254L430 254Z" fill={INK} stroke={PAPER} strokeWidth="3" strokeLinejoin="round" />
    </Window>
  </svg>
);

const ART = { grid: Grid, farm: Farm, clinic: Clinic,  model: Model, experts: Experts, route: Route, phone: Phone, hand: Hand, report: Report, wave: Wave, feed: Feed };

const Art = ({ name }) => {
  const Drawing = ART[name];
  return Drawing ? <Drawing /> : null;
};

export default Art;
