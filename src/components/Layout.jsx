import { useEffect, useState } from "react";
import { Outlet, ScrollRestoration, useLocation, useNavigate } from "react-router-dom";
import { isStill, setStill } from "../motion";
import Logo from "./Logo";
import { Link, NavLink } from "./ui";
import resume from "../assets/pdf/EshaanResume.pdf";

const pages = [
  ["Experience", "/experience"],
  ["Projects", "/projects"],
  ["Research", "/research"],
  ["Writing", "/writing"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

// Returns to the previous page and scroll position. Someone who arrived on a direct link goes up a level instead.
const Back = ({ pathname }) => {
  const navigate = useNavigate();
  const parent = pathname.slice(0, pathname.lastIndexOf("/")) || "/";
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate(parent, { viewTransition: true }));

  return (
    <button type="button" className="back" onClick={goBack}>
      <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
        <path d="M7.5 1.5L2 7l5.5 5.5M2.5 7H16.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Back
    </button>
  );
};

const Layout = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [still, setStillState] = useState(isStill);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const close = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  const toggleMotion = () => {
    setStill(!still);
    setStillState(!still);
  };

  return (
    <>
      <ScrollRestoration getKey={(l) => (l.key === "default" ? l.pathname : l.key)} />
      <header className={open ? "bar dark open" : "bar dark"}>
        <nav className="wrap" aria-label="Main">
          <div className="bar-start">
            {pathname !== "/" && <Back pathname={pathname} />}
            <Link to="/" className="brand"><Logo />Eshaan Gupta</Link>
          </div>
          <button
            type="button"
            className="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="links"
            onClick={() => setOpen(!open)}
          >
            <span /><span />
          </button>
          <div className="links" id="links">
            {pages.map(([label, to]) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>
            ))}
            <a className="resume" href={resume} target="_blank" rel="noopener noreferrer">Résumé</a>
          </div>
        </nav>
      </header>
      <main key={pathname}><Outlet /></main>
      <footer className="foot dark">
        <div className="wrap">
          <span>Eshaan Gupta, {new Date().getFullYear()}</span>
          <span className="foot-links">
            <a href="https://www.linkedin.com/in/eshaan-gupta-0a97a6247/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/EshaanGupta1011" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://medium.com/@eshaan.gupta.33" target="_blank" rel="noopener noreferrer">Medium</a>
            <a href={resume} target="_blank" rel="noopener noreferrer">Résumé</a>
            <button type="button" onClick={toggleMotion}>{still ? "Play motion" : "Pause motion"}</button>
          </span>
        </div>
      </footer>
    </>
  );
};

export default Layout;
