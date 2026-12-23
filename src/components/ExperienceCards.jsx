import { useId, useRef, useState } from "react";
import { useViewTransitionState } from "react-router-dom";
import Art from "./art";
import { Link, More, Photo } from "./ui";

// Remembered while the site is open, so coming back from a story finds the cards as they were left.
const remembered = {};

// Which card is open: one at a time, or none. Lists that share this share the one open card.
export const useOpenCard = (page, first) => {
  const [open, setOpen] = useState(() => (page in remembered ? remembered[page] : first));
  const toggle = (slug) => {
    remembered[page] = open === slug ? null : slug;
    setOpen(remembered[page]);
  };
  return [open, toggle];
};

// When a card above closes, everything below it moves up. This keeps the clicked card where it was.
const holdStill = (el) => {
  const top = el.getBoundingClientRect().top;
  const end = performance.now() + 950;
  let stopped = false;
  const stop = () => { stopped = true; };
  window.addEventListener("wheel", stop, { once: true, passive: true });
  window.addEventListener("touchmove", stop, { once: true, passive: true });
  const step = () => {
    if (stopped || !el.isConnected) return;
    window.scrollBy(0, el.getBoundingClientRect().top - top);
    if (performance.now() < end) requestAnimationFrame(step);
    else { window.removeEventListener("wheel", stop); window.removeEventListener("touchmove", stop); }
  };
  requestAnimationFrame(step);
};

const Card = ({ item: e, level: Heading, open, onToggle }) => {
  const id = useId();
  const to = `/experience/${e.slug}`;
  const moving = useViewTransitionState(to);
  const head = useRef(null);
  const toggle = () => {
    holdStill(head.current);
    onToggle(e.slug);
  };

  return (
    <article className={open ? "xp dark" : "xp"}>
      <div className="xp-head" ref={head}>
        <div>
          {e.when && <p className="when">{e.when}</p>}
          <Heading className="xp-name">
            <button type="button" aria-expanded={open} aria-controls={id} onClick={toggle}>{e.name}</button>
          </Heading>
          <p className="xp-role">{e.role}</p>
        </div>
        <span className="xp-sign" aria-hidden="true" />
      </div>
      <div className="xp-more" id={id} inert={open ? undefined : ""}>
        <div className="xp-clip">
          <div className="xp-body">
            <div>
              <p className="xp-text">{e.brief || e.line || e.lead}</p>
              <More to={to}>Read the story</More>
            </div>
            <Link to={to} className="xp-art" tabIndex={-1} aria-hidden="true" data-scene={e.art ? "" : undefined}>
              {e.art ? (
                <div style={{ viewTransitionName: moving ? "art" : undefined }}><Art name={e.art} /></div>
              ) : (
                <Photo src={e.photo} alt="" ratio="16 / 10" pos={e.pos} />
              )}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

// Cards that open for a summary, then lead to the full story.
const ExperienceCards = ({ items, open, onToggle, level = "h3" }) => (
  <div className="xp-list">
    {items.map((e) => <Card key={e.slug} item={e} level={level} open={open === e.slug} onToggle={onToggle} />)}
  </div>
);

export default ExperienceCards;
