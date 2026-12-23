import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import { PenStroke } from "../components/scenes";
import { A, Lit, More, PageHead, Points, useTitle } from "../components/ui";
import writing from "../content/writing";

const Writing = () => {
  useTitle("Writing");
  const { state } = useLocation();
  const goingBack = useNavigationType() === "POP";

  useEffect(() => {
    if (state?.post && !goingBack) document.getElementById(state.post)?.scrollIntoView();
  }, [state, goingBack]);

  return (
    <>
      <PageHead title="Writing" look="lilac" under={<PenStroke />}>
        When an idea won’t leave me alone, I write it down. Mostly about AI, and what it means for the rest of us.
      </PageHead>
      {writing.map((w, i) => (
        <section key={w.slug} id={w.slug} className={`sec ${["", "mint", "warm"][i % 3]}`}>
          <div className="wrap essay">
            <p className="when">{w.date}</p>
            <h2>{w.title}</h2>
            <p className="lead">{w.idea}</p>
            <Points items={w.points} />
            <Lit className="take">{w.take}</Lit>
            <A className="pill" to={w.url}>Read on Medium</A>
          </div>
        </section>
      ))}
      <section className="sec tight"><div className="wrap"><More to="https://medium.com/@eshaan.gupta.33">All posts on Medium</More></div></section>
    </>
  );
};

export default Writing;
