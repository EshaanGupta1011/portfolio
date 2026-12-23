import { Fragment, useEffect, useRef } from "react";
import { Link as RouterLink, NavLink as RouterNavLink } from "react-router-dom";
import { isStill } from "../motion";

// Page links that animate from one page to the next.
export const Link = (props) => <RouterLink viewTransition {...props} />;
export const NavLink = (props) => <RouterNavLink viewTransition {...props} />;

export const useTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | Eshaan Gupta` : "Eshaan Gupta | AI and Machine Learning Engineer";
  }, [title]);
};

// One link component for pages, files and other websites.
export const A = ({ to, children, ...rest }) =>
  to.startsWith("/") && !/\.\w+$/.test(to) ? (
    <Link to={to} {...rest}>{children}</Link>
  ) : (
    <a href={to} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>
  );

export const Chevron = () => (
  <svg className="chev" width="8" height="13" viewBox="0 0 8 13" fill="none" aria-hidden="true">
    <path d="M1.5 1.5l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const More = ({ to, children }) => <A to={to} className="more">{children} <Chevron /></A>;

export const Section = ({ title, tone, children, action }) => (
  <section className={`sec ${tone || ""}`}>
    <div className="wrap">
      {title && (
        <div className="sec-head">
          <h2>{title}</h2>
          {action}
        </div>
      )}
      {children}
    </div>
  </section>
);

// `look` picks the colours, `under` sits below the title, `aside` beside it, `scene` along the bottom edge.
export const PageHead = ({ look = "sky", title, under, aside, scene, children }) => (
  <div className={`page-head dark ${look}`}>
    <div className="wrap">
      <div>
        <h1>{title}</h1>
        {under}
        {children && <p className="lead">{children}</p>}
      </div>
      {aside}
    </div>
    {scene}
  </div>
);

// A sentence whose words light up as it is scrolled through. `soft` continues it in a quieter colour.
export const Lit = ({ className = "statement", children, soft }) => {
  const words = [...children.split(" ").map((w) => [w, "word"]), ...(soft ? soft.split(" ").map((w) => [w, "word soft"]) : [])];
  return (
    <p className={`${className} lit`}>
      {words.map(([w, c], i) => (
        <Fragment key={i}><span className={c} style={{ "--p": (i / words.length).toFixed(3) }}>{w}</span>{" "}</Fragment>
      ))}
    </p>
  );
};

// Counts up to a figure such as "97%" or "15,000" the first time it is seen. Anything else is shown as it is.
const Count = ({ value }) => {
  const ref = useRef(null);
  const [, before, digits, after] = /^(\D*)(\d[\d,]*(?:\.\d+)?)(\D*)$/.exec(value) || [];
  const counts = digits && !/^(19|20)\d\d$/.test(digits);

  useEffect(() => {
    const el = ref.current;
    if (!counts || !el || isStill()) return;
    const end = Number(digits.replace(/,/g, ""));
    const places = digits.split(".")[1]?.length || 0;
    let frame;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(Math.max((now - start) / 1300, 0), 1);
        const n = (end * (1 - (1 - t) ** 4)).toFixed(places);
        el.textContent = t === 1 ? value : before + (digits.includes(",") ? Number(n).toLocaleString("en-US") : n) + after;
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame); el.textContent = value; };
  }, [value, before, digits, after, counts]);

  if (!counts) return value;
  return <><span className="hidden-text">{value}</span><span ref={ref} aria-hidden="true">{value}</span></>;
};

export const Photo = ({ src, alt, ratio = "4 / 3", pos, eager, ...rest }) => (
  <img
    className="photo"
    src={src}
    alt={alt}
    loading={eager ? "eager" : "lazy"}
    decoding="async"
    style={{ aspectRatio: ratio, objectPosition: pos }}
    {...rest}
  />
);

export const Facts = ({ items }) => (
  <dl className="facts">
    {items.map(([n, t]) => (
      <div key={t}><dt><Count value={n} /></dt><dd>{t}</dd></div>
    ))}
  </dl>
);

export const Flow = ({ steps }) => (
  <ol className="flow">
    {steps.map(([t, d]) => (
      <li key={t}><h3>{t}</h3><p>{d}</p></li>
    ))}
  </ol>
);

export const Bars = ({ rows, max = 100, unit = "%" }) => (
  <div className="bars">
    {rows.map(([label, value], i) => (
      <div key={label} className={i ? "" : "top"}>
        <span className="bar-label">{label}</span>
        <span className="bar-track"><span style={{ width: `${(value / max) * 100}%` }} /></span>
        <span className="bar-value">{value}{unit}</span>
      </div>
    ))}
  </div>
);

export const Points = ({ items }) => (
  <div className="points">
    {items.map(([t, d]) => (
      <div key={t}><h3>{t}</h3><p>{d}</p></div>
    ))}
  </div>
);
