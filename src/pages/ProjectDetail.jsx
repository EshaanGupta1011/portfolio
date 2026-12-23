import { useParams } from "react-router-dom";
import Art from "../components/art";
import { A, Bars, Chevron, Facts, Flow, Link, More, Points, useTitle } from "../components/ui";
import projects from "../content/projects";
import NotFound from "./NotFound";

const ProjectDetail = () => {
  const { slug } = useParams();
  const index = projects.findIndex((x) => x.slug === slug);
  const p = projects[index];
  useTitle(p?.name);
  if (!p) return <NotFound />;
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="detail" data-kind={p.kind}>
      <header className={`detail-head dark ${p.art ? "with-art" : ""}`}>
        <div className="wrap">
          <div>
            <p className="kind">{p.name}</p>
            <h1>{p.headline}</h1>
            <p className="lead">{p.intro}</p>
            {p.links.length > 0 && (
              <div className="pills left">
                {p.links.map(([t, url], i) => <A key={url} to={url} className={i ? "pill line" : "pill"}>{t}</A>)}
              </div>
            )}
            {p.note && <p className="note">{p.note}</p>}
          </div>
          {p.art && <div className="stage" data-scene><Art name={p.art} /></div>}
        </div>
      </header>
      <div className="wrap detail-body">
        {p.facts && <Facts items={p.facts} />}
        {p.flow && (<><h2>{p.flowTitle}</h2><Flow steps={p.flow} /></>)}
        {p.bars && (<><h2>{p.bars.title}</h2><Bars rows={p.bars.rows} /></>)}
        <div className="gap"><Points items={p.sections} /></div>
        <div className="stack"><h2>Built with</h2><ul>{p.stack.map((s) => <li key={s}>{s}</li>)}</ul></div>
        {p.related && <More to={p.related[1]}>{p.related[0]}</More>}
      </div>
      <Link className="next dark" to={`/projects/${next.slug}`}>
        <span className="wrap"><small>Next project</small><strong>{next.name} <Chevron /></strong></span>
      </Link>
    </article>
  );
};

export default ProjectDetail;
