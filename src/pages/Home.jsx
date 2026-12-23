import ContactForm from "../components/ContactForm";
import ExperienceCards, { useOpenCard } from "../components/ExperienceCards";
import ProjectCard from "../components/ProjectCard";
import { TwoMinds } from "../components/scenes";
import { A, Facts, Link, Lit, More, Photo, Section, useTitle } from "../components/ui";
import experience from "../content/experience";
import projects from "../content/projects";
import writing from "../content/writing";
import resume from "../assets/pdf/EshaanResume.pdf";
import hero1600 from "../assets/img/hero-1600.webp";
import hero2200 from "../assets/img/hero-2200.webp";
import hero3072 from "../assets/img/hero-3072.webp";
import heroTall900 from "../assets/img/hero-tall-900.webp";
import heroTall1400 from "../assets/img/hero-tall-1400.webp";
import osaka from "../assets/img/osaka.webp";
import osakaLg from "../assets/img/osaka-2560.webp";
import osakaSm from "../assets/img/osaka-sm.webp";
import present from "../assets/img/present.webp";
import talk from "../assets/img/talk.webp";
import kyoto from "../assets/img/kyoto.webp";
import uni from "../assets/img/uni.webp";
import school from "../assets/img/school.webp";

const skills = [
  ["Language models", "Trained one from scratch, run them offline on a phone, and route between the big ones.", "PyTorch, llama.cpp, Vertex AI, Qwen"],
  ["Computer vision", "Medical imaging, segmentation and robot perception.", "PyTorch, Vision Transformers, OpenCV"],
  ["Forecasting", "Power-grid frequency and city electricity demand.", "LSTMs, time series analysis"],
  ["Generative AI", "Synthetic training data that holds up against the real thing.", "GANs, domain adaptation"],
  ["Training and deployment", "Multi-GPU training, then smaller, faster models for edge devices.", "DDP, distillation, ONNX, NVIDIA Jetson"],
  ["Full-stack products", "The API, the interface and the infrastructure around the model.", "React, FastAPI, Docker, PostgreSQL, GCP"],
  ["Building with AI agents", "I use Claude Code to plan, write, test and review software, and check what it produces.", "Claude Code, agentic workflows"],
];

// The headline runs through these once, then settles on the last.
const promises = ["grades eye disease.", "runs on a phone.", "reads sign language.", "forecasts the grid.", "works in the real world."];

const Home = () => {
  useTitle();
  const jobs = experience.filter((e) => e.group === "work");
  const [open, toggle] = useOpenCard("home", jobs[0].slug);
  const life = experience.filter((e) => e.group === "life");

  return (
    <>
      <section className="hero dark">
        <div className="wrap">
          <h1>
            I build AI that{" "}
            <span className="promises">
              {promises.map((p, i) => (
                <span key={p} style={{ "--n": i }} aria-hidden={i < promises.length - 1 || undefined}>{p}</span>
              ))}
            </span>
          </h1>
          <p className="lead">
            I’m Eshaan, an AI and machine learning engineer. Language models, vision, forecasting, and the software
            that puts them in people’s hands.
          </p>
          <div className="pills">
            <Link className="pill" to="/projects">See my work</Link>
            <A className="pill line" to={resume}>Résumé</A>
          </div>
        </div>
        <div className="hero-frame">
          <picture>
            <source media="(max-width: 860px)" srcSet={`${heroTall900} 900w, ${heroTall1400} 1400w`} sizes="100vw" />
            <img
              className="hero-photo"
              src={hero1600}
              srcSet={`${hero1600} 1600w, ${hero2200} 2200w, ${hero3072} 3072w`}
              sizes="100vw"
              alt="Eshaan Gupta in a garden at golden hour"
              fetchpriority="high"
            />
          </picture>
        </div>
      </section>

      <Section>
        <Lit soft="I train the models, shrink them to fit the hardware, and build the apps around them.">
          From first experiment to finished product.
        </Lit>
        <Facts
          items={[
            ["97%", "Accuracy grading diabetic eye disease, with a network I designed and published."],
            ["190M", "Parameters in a language model I trained from scratch, on free GPUs."],
            ["1B to 300M", "Parameters in a model I distilled to run on a small edge computer."],
          ]}
        />
        <div className="after"><More to="/about">More about me</More></div>
      </Section>

      <Section title="What I do" tone="fog">
        <div className="skills">
          {skills.map(([t, d, k]) => (
            <div key={t}><h3>{t}</h3><p>{d}</p><p>{k}</p></div>
          ))}
        </div>
      </Section>

      <Section title="Experience" action={<More to="/experience">All experience</More>}>
        <ExperienceCards items={jobs} open={open} onToggle={toggle} />
      </Section>

      <section className="osaka dark">
        <div className="osaka-top" data-scene>
          <img
            src={osaka}
            srcSet={`${osakaSm} 900w, ${osaka} 1800w, ${osakaLg} 2560w`}
            sizes="max(100vw, 174vh)"
            alt="Osaka skyline at dusk"
            loading="lazy"
            decoding="async"
          />
          <div className="wrap">
            <p className="kicker">Research</p>
            <h2>DR VisionNet</h2>
            <p>
              A small neural network that grades diabetic eye disease with 97% accuracy. First author, published by
              Springer and presented in Osaka.
            </p>
            <div className="pills">
              <Link className="pill" to="/research">See how it works</Link>
              <A className="pill glass" to="https://doi.org/10.1007/978-981-92-1546-1_22">Read the paper</A>
            </div>
          </div>
        </div>
        <div className="wrap trio">
          {[[present, "Presenting DR VisionNet", "50% 30%"], [talk, "With a keynote speaker", "50% 30%"], [kyoto, "Kiyomizu-dera, Kyoto", "50% 70%"]].map(([src, text, pos]) => (
            <figure key={text}><Photo src={src} alt={text} ratio="3 / 2" pos={pos} /><figcaption>{text}</figcaption></figure>
          ))}
        </div>
      </section>

      <Section title="Projects" tone="fog" action={<More to="/projects">All projects</More>}>
        <div className="cards">
          {projects.filter((p) => p.tier).map((p) => <ProjectCard key={p.slug} project={p} />)}
        </div>
        <h3 className="sub">More projects</h3>
        <div className="list">
          {projects.filter((p) => !p.tier).map((p) => (
            <Link key={p.slug} to={`/projects/${p.slug}`}><strong>{p.name}</strong><span>{p.line}</span></Link>
          ))}
        </div>
      </Section>

      <Section title="Education">
        <div className="pair">
          <article>
            <Photo src={uni} alt="Eshaan outside the university building" pos="50% 62%" />
            <h3>Guru Gobind Singh Indraprastha University</h3>
            <p>B.Tech in Artificial Intelligence and Machine Learning, 2022 to 2026. CGPA 8.9 out of 10.</p>
          </article>
          <article>
            <Photo src={school} alt="Eshaan outside Mount St. Mary’s School" pos="50% 66%" />
            <h3>Mount St. Mary’s School</h3>
            <p>93% in Class 12, with a perfect 100 in Mathematics in both board exams.</p>
          </article>
        </div>
        <div className="awards">
          {[["ICMR Travel Grant", "Funded to present in Osaka"], ["3rd place", "SRM Hackathon"], ["Top 9", "Great Bengaluru Hackathon"], ["Top 30", "Smart India Hackathon, 2023 and 2024"]].map(([a, b]) => (
            <div key={a}><strong>{a}</strong><span>{b}</span></div>
          ))}
        </div>
      </Section>

      <Section title="Beyond the code" tone="fog">
        <div className="tiles">
          {life.map((l) => (
            <Link key={l.slug} to={`/experience/${l.slug}`}>
              <Photo src={l.photo} alt={l.alt} pos={l.pos} />
              <h3>{l.name}</h3>
              <p>{l.line}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Writing" action={<More to="/writing">What I write about</More>}>
        <div className="posts">
          {writing.map((w) => (
            <Link key={w.slug} to="/writing" state={{ post: w.slug }}><strong>{w.title}</strong><span>{w.date}</span></Link>
          ))}
        </div>
      </Section>

      <section className="sec contact dark">
        <div className="wrap">
          <div>
            <h2>Let’s talk.</h2>
            <p className="lead">Great ideas are shared when two minds communicate.</p>
            <TwoMinds />
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
};

export default Home;
