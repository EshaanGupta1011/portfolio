import ExperienceCards, { useOpenCard } from "../components/ExperienceCards";
import { Hum } from "../components/scenes";
import { PageHead, Section, useTitle } from "../components/ui";
import experience from "../content/experience";

const work = experience.filter((e) => e.group === "work");
const life = experience.filter((e) => e.group === "life");

const Experience = () => {
  useTitle("Experience");
  const [open, toggle] = useOpenCard("experience", work[0].slug);
  return (
    <>
      <PageHead title="Experience" scene={<Hum />}>
        Factories, power plants, startups and a dental clinic. Each one taught me something different.
      </PageHead>
      <section className="sec tight">
        <div className="wrap">
          <ExperienceCards items={work} open={open} onToggle={toggle} level="h2" />
        </div>
      </section>
      <Section title="Beyond the code" tone="fog">
        <ExperienceCards items={life} open={open} onToggle={toggle} />
      </Section>
    </>
  );
};

export default Experience;
