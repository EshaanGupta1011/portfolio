import { Architecture, Compare, Retina, SizeCompare } from "../components/paper";
import { A, Bars, Facts, Lit, Photo, Points, Section, useTitle } from "../components/ui";
import present from "../assets/img/present.webp";
import listen from "../assets/img/listen.webp";
import talk from "../assets/img/talk.webp";
import mentor from "../assets/img/mentor.webp";
import osaka from "../assets/img/osaka-sm.webp";
import kyoto from "../assets/img/kyoto.webp";

const DOI = "https://doi.org/10.1007/978-981-92-1546-1_22";
const stages = ["None", "Mild", "Moderate", "Severe", "Proliferative"];
const scores = [["None", 0.979, 0.91, 0.943], ["Mild", 0.954, 0.976, 0.965], ["Moderate", 0.93, 0.97, 0.95], ["Severe", 0.993, 0.997, 0.995], ["Proliferative", 1, 1, 1]];

const Research = () => {
  useTitle("Research");
  return (
    <>
      <header className="paper-head dark">
        <div className="wrap">
          <h1>DR VisionNet</h1>
          <p className="lead">
            A small neural network that looks at a photograph of the retina and grades how far diabetic eye disease has
            progressed.
          </p>
          <p className="authors">
            Eshaan Gupta, Vigyat Goel and Manisha Parlewar. ICMLSC 2026, Osaka. Published in Springer CCIS, volume 2948.
          </p>
          <div className="pills"><A className="pill" to={DOI}>Read the paper</A></div>
          <div className="stages" data-scene>
            {stages.map((s, i) => (
              <figure key={s}><Retina level={i} scan label={`Drawing of a retina: ${s}`} /><figcaption>{s}</figcaption></figure>
            ))}
          </div>
          <p className="caption">The five grades of diabetic retinopathy, illustrated. Dark spots are bleeding, pale spots are leaked fat, and the last stage grows fragile new vessels.</p>
        </div>
      </header>

      <Section title="Why it matters">
        <Lit className="statement small" soft="But grading a scan takes a highly skilled specialist, and there are far more patients than specialists.">
          Diabetes damages the small vessels at the back of the eye. Caught early, sight can be protected.
        </Lit>
        <Facts
          items={[
            ["589M", "adults were living with diabetes in 2025"],
            ["853M", "are expected to be by 2050"],
            ["103M", "people had diabetic retinopathy as of 2020"],
          ]}
        />
        <p className="caption">Figures as cited in the paper.</p>
      </Section>

      <Section title="First, help it see" tone="fog">
        <div className="split">
          <div>
            <p className="body">
              Retinal scans are often dim and uneven. Before the network sees one, I clean it in two steps.
            </p>
            <Points
              items={[
                ["Local contrast", "CLAHE lifts faint vessels and lesions. It’s applied to brightness only, so the colours a doctor relies on stay true."],
                ["Gamma correction", "A gentle adjustment evens out the light across the image."],
              ]}
            />
          </div>
          <Compare />
        </div>
      </Section>

      <Section title="Then, balance the data">
        <Lit className="statement small" soft="Healthy eyes far outnumber severe cases, so a network can look accurate by ignoring the rare ones. I grew every grade to exactly 3,000 images, applying two random changes from a set of eight: flips, rotation, blur, skew and more.">
          1,744 scans became 15,000.
        </Lit>
      </Section>

      <Section title="The network" tone="fog">
        <p className="body wide">
          Most published work adapts a huge network that was trained on everyday photos. I designed a small one for this
          single job. Two paths carry the image forward, one learning detail and one keeping the original signal, and
          they meet before the deeper layers.
        </p>
        <Architecture />
      </Section>

      <Section title="Small, and better for it">
        <div className="split">
          <div>
            <Lit className="statement small" soft="And 9.8 points more accurate on the same data.">24 times fewer trainable parameters than ResNet-50.</Lit>
          </div>
          <SizeCompare />
        </div>
        <h3 className="sub">Accuracy on Messidor-2</h3>
        <Bars rows={[["DR VisionNet", 97.07], ["ResNet-50, 35 times the parameters", 89.5], ["ResNet-50, 24 times the parameters", 87.27]]} />
        <h3 className="sub">Every grade, not just the average</h3>
        <div className="scroll">
          <table>
            <thead><tr><th scope="col">Grade</th><th scope="col">Precision</th><th scope="col">Recall</th><th scope="col">F1 score</th></tr></thead>
            <tbody>
              {scores.map(([g, ...v]) => (
                <tr key={g}><th scope="row">{g}</th>{v.map((n, i) => <td key={i}>{n.toFixed(3)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="What surprised me" tone="fog">
        <Points
          items={[
            ["Cleaning didn’t raise the score", "Accuracy was almost identical with raw images: 97.13% against 97.07%. What changed was the training. With clean images it settled smoothly. With raw ones it was still unstable after 60 epochs."],
            ["The optimiser mattered", "I compared AdamW, the usual choice, with a newer one called Lion. The network learned better with Lion."],
            ["It looks where a doctor looks", "Using integrated gradients, I mapped which pixels drove each decision. On cleaned images, the network focuses more clearly on lesions, exudates and nerves."],
          ]}
        />
      </Section>

      <Section title="Presenting in Osaka">
        <p className="body wide">I presented the paper in person, supported by an ICMR International Travel Grant.</p>
        <div className="gallery">
          {[[present, "Presenting DR VisionNet", "50% 30%"], [talk, "One-on-one with a keynote speaker", "50% 30%"], [listen, "Listening to a talk on quantum deep learning", "50% 30%"], [mentor, "With my mentor and guide", "50% 38%"], [osaka, "Osaka at dusk", "50% 50%"], [kyoto, "Kiyomizu-dera, Kyoto", "50% 70%"]].map(([src, text, pos]) => (
            <figure key={text}><Photo src={src} alt={text} ratio="3 / 2" pos={pos} /><figcaption>{text}</figcaption></figure>
          ))}
        </div>
        <div className="cite">
          <h3>Cite this paper</h3>
          <p>
            Gupta, E., Goel, V., Parlewar, M.: DR_VisionNet: A Vision Network for Classification of Diabetic Retinopathy.
            In: ICMLSC 2026, CCIS, vol. 2948, pp. 271–281. Springer. <A to={DOI}>doi.org/10.1007/978-981-92-1546-1_22</A>
          </p>
        </div>
      </Section>
    </>
  );
};

export default Research;
