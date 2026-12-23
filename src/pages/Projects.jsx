import { useSearchParams } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import { Network } from "../components/scenes";
import { PageHead, useTitle } from "../components/ui";
import projects from "../content/projects";

const kinds = ["All", ...new Set(projects.map((p) => p.kind))];

const Projects = () => {
  useTitle("Projects");
  // Kept in the address, so going back from a project returns to the same list.
  const [params, setParams] = useSearchParams();
  const kind = kinds.includes(params.get("kind")) ? params.get("kind") : "All";
  const setKind = (k) => setParams(k === "All" ? {} : { kind: k }, { replace: true, preventScrollReset: true });
  const shown = projects.filter((p) => kind === "All" || p.kind === kind);

  return (
    <>
      <PageHead title="Projects" aside={<Network kinds={kinds.slice(1)} active={kinds.indexOf(kind) - 1} />}>
        Language models, vision, forecasting and full-stack products. Open any of them to see how it works.
      </PageHead>
      <section className="sec fog tight">
        <div className="wrap">
          <div className="filters" role="group" aria-label="Filter projects">
            {kinds.map((k) => (
              <button key={k} type="button" aria-pressed={k === kind} onClick={() => setKind(k)}>{k}</button>
            ))}
          </div>
          <div className="cards">
            {shown.map((p) => <ProjectCard key={p.slug} project={kind === "All" ? p : { ...p, tier: p.tier && "card" }} />)}
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
