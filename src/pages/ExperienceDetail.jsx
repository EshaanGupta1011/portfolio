import { useParams } from "react-router-dom";
import Art from "../components/art";
import { Lit, More, Photo, Points, useTitle } from "../components/ui";
import experience from "../content/experience";
import NotFound from "./NotFound";

const ExperienceDetail = () => {
  const { slug } = useParams();
  const e = experience.find((x) => x.slug === slug);
  useTitle(e?.name);
  if (!e) return <NotFound />;

  return (
    <article className={`detail ${e.group === "life" ? "warm" : "sky"}`}>
      <header className={e.art ? "detail-head dark with-art" : "detail-head dark"}>
        <div className="wrap">
          <div>
            <h1>{e.name}</h1>
            <p className="lead">{[e.role, e.place, e.when].filter(Boolean).join(". ")}.</p>
          </div>
          {e.art && <div className="stage" data-scene><Art name={e.art} /></div>}
        </div>
      </header>
      <div className="wrap detail-body">
        {e.points ? (
          <><Lit className="statement small">{e.lead}</Lit><Points items={e.points} /></>
        ) : (
          <div className={e.photo ? "story" : "story solo"}>
            <div>
              <Lit className="statement small">{e.lead}</Lit>
              {e.text.map((t) => <p key={t} className="body">{t}</p>)}
            </div>
            {e.photo && (
              <div className="stacked">
                <Photo src={e.photo} alt={e.alt} ratio={e.ratio} pos={e.pos} eager />
                {e.photo2 && <Photo src={e.photo2} alt="Eshaan speaking to a class" ratio={e.ratio} pos="50% 25%" />}
              </div>
            )}
          </div>
        )}
        {e.related && <div className="after"><More to={e.related[1]}>{e.related[0]}</More></div>}
      </div>
    </article>
  );
};

export default ExperienceDetail;
