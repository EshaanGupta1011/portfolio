import { Link, More, Photo, Points, Section, useTitle } from "../components/ui";
import listen from "../assets/img/listen.webp";
import amoli from "../assets/img/amoli.webp";
import darpan from "../assets/img/darpan.webp";

const tools = [
  ["Deep learning", "PyTorch, CNNs, Vision Transformers, GANs, LSTMs, knowledge distillation, domain adaptation"],
  ["Language models", "Training from scratch, mixture of experts, llama.cpp, GGUF, Ollama, Vertex AI"],
  ["Vision and 3D", "Segmentation, detection, pose estimation, calibration, OpenCV, Open3D"],
  ["Training and inference", "Multi-GPU training, mixed precision, ONNX, quantisation, NVIDIA Jetson"],
  ["Software", "Python, JavaScript, React, FastAPI, Node.js, PostgreSQL, MongoDB"],
  ["Tools", "Claude Code, Docker, Git, GitHub Actions, Google Cloud, Linux"],
];

const About = () => {
  useTitle("About");
  return (
    <>
      <section className="about-head dark warm">
        <div className="wrap">
          <div>
            <h1>Curious first. Engineer second.</h1>
            <p className="lead">
              I’m Eshaan Gupta, an AI and machine learning engineer. I like understanding how things work,
              and the surest way I know is to build them.
            </p>
          </div>
          <Photo src={listen} alt="Eshaan listening to a talk at ICMLSC 2026" ratio="4 / 3" pos="40% 30%" eager />
        </div>
      </section>

      <section className="sec">
        <div className="wrap journey">
          <h2>How I got here</h2>
          <ol>
            {[
            ["It started with maths", "I scored 100 in Mathematics in both my Class 10 and Class 12 board exams, and won my school’s award for topping the subject."],
            ["Then, leading", "As General Secretary of my school’s tech club, The Matrix Clan, I hosted its biggest technology competition."],
            ["Then, the web", "I learned full-stack development, then design, because I wanted what I built to be a pleasure to use."],
            ["Then, AI", "I chose a degree in artificial intelligence and machine learning. An internship at a power plant gave me my first large dataset."],
            ["Then, research", "I designed a neural network, wrote it up as first author, and flew to Japan to present it."],
            ["Now, all of it", "At Terafac I train models, make them small enough for real hardware, and build the software around them."],
            ].map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <Section title="How I work" tone="fog">
        <Points
          items={[
            ["Build it to understand it", "I wanted to understand language models, so I trained one, from raw data to instruction tuning."],
            ["Test before trusting", "Small runs before big ones, honest baselines, and test data the model has never seen."],
            ["Say what didn’t work", "My GPU turned out slower than my processor. My preprocessing didn’t raise accuracy. Both are on this site."],
            ["Work with AI, carefully", "I use Claude Code to plan, write, test and review software. I set the direction and check the result."],
          ]}
        />
      </Section>

      <Section title="What I work with">
        <dl className="tools">{tools.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </Section>

      <Section title="Away from the screen" tone="fog">
        <div className="pair">
          <Link to="/experience/amoli">
            <Photo src={amoli} alt="Eshaan leading a classroom session" pos="50% 42%" />
            <h3>In the classroom</h3>
            <p>I volunteer with Amoli Trust, teaching children about personal safety and speaking up.</p>
          </Link>
          <Link to="/experience/darpan">
            <Photo src={darpan} alt="Four of Eshaan’s photographs" />
            <h3>Behind the camera</h3>
            <p>My father gave me a DSLR. I’ve been waiting for good light ever since.</p>
          </Link>
        </div>
        <div className="after"><More to="/contact">Say hello</More></div>
      </Section>
    </>
  );
};

export default About;
