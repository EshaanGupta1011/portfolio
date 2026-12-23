import { useViewTransitionState } from "react-router-dom";
import Art from "./art";
import { Chevron, Link } from "./ui";

const ProjectCard = ({ project: p }) => {
  const to = `/projects/${p.slug}`;
  // While its page opens or closes, the drawing travels between the card and the page.
  const moving = useViewTransitionState(to);
  const lead = p.tier === "lead";

  return (
    <Link to={to} className={lead ? "card lead-card" : "card"} data-kind={p.kind}>
      {p.art && (
        <div className="card-art dark" data-scene>
          <div style={{ viewTransitionName: moving ? "art" : undefined }}><Art name={p.art} /></div>
        </div>
      )}
      <div className="card-text">
        <h3>{p.name}</h3>
        <p>{p.line}</p>
        <span className="more">Learn more <Chevron /></span>
      </div>
    </Link>
  );
};

export default ProjectCard;
