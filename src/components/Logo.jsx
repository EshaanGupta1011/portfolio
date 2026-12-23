// E and G as one mark: a mirrored E whose three arms flow into the G.
const ARMS = [
  "M7.5 3H47.7A31.5 31.5 0 0 0 34.15 14H7.5A5.5 5.5 0 0 1 7.5 3Z",
  "M7.5 26.5H28.98A31.5 31.5 0 0 0 28.98 37.5H7.5A5.5 5.5 0 0 1 7.5 26.5Z",
  "M7.5 50H34.15A31.5 31.5 0 0 0 47.7 61H7.5A5.5 5.5 0 0 1 7.5 50Z",
];

const Logo = () => (
  <svg className="logo" viewBox="0 0 92 64" aria-hidden="true">
    {ARMS.map((d, i) => <path key={d} className="logo-arm" style={{ "--n": i }} d={d} fill="var(--accent)" />)}
    <path className="logo-ring" pathLength="1" d="M78 16.9A23.5 23.5 0 1 0 83.5 32H61" fill="none" stroke="currentColor" strokeWidth="11" />
  </svg>
);

export default Logo;
