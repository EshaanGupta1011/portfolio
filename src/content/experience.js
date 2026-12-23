import sasan from "../assets/img/sasan.webp";
import amoli from "../assets/img/amoli.webp";
import amoli2 from "../assets/img/amoli-2.webp";
import science from "../assets/img/science.webp";
import acm from "../assets/img/acm.webp";
import darpan from "../assets/img/darpan.webp";

// `group`: "work" is listed under Experience, "life" under Beyond the code.
const experience = [
  {
    slug: "terafac",
    group: "work",
    name: "Terafac Technologies",
    role: "Machine Learning and Computer Vision Engineer",
    when: "Feb 2026 to present",
    place: "Chandigarh",
    art: "model",
    brief: "I take models from training to the factory floor, and built the LLM platform our engineers use every day.",
    lead: "A model only matters once it leaves the lab. I work on all of it: the data, the training, the hardware it runs on and the tools around it.",
    points: [
      ["An LLM platform", "One app across Claude, Gemini and GLM, built with FastAPI, React and Docker. The engineering team uses it daily."],
      ["Big model, small box", "Distilled a 1B-parameter model into a 300M one that fits an NVIDIA Jetson and keeps the detail that matters."],
      ["Twice as fast", "Lead engineer on the pipeline that guides a robotic inspection cell. Cycle time went from 6 minutes to 3."],
      ["Training at scale", "Multi-GPU training on two A100s with PyTorch, then ONNX export and quantisation for deployment."],
      ["Synthetic data", "Built a GAN that makes generated images useful for training, and fixed the shortcut that gave them away."],
      ["No retraining needed", "Built a model that recognises industrial parts it has never seen, within 8 GB of GPU memory."],
    ],
    related: ["See Terafac AI", "/projects/terafac-ai"],
  },
  {
    slug: "reliance",
    group: "work",
    name: "Reliance Power",
    role: "Machine Learning Intern",
    when: "Jul to Aug 2024",
    place: "Sasan",
    art: "grid",
    photo: sasan,
    alt: "Four photos from Sasan: a mining dumper, the plant, Eshaan with a mentor, and Eshaan in safety gear",
    ratio: "1 / 1",
    lead: "A month at one of India’s largest coal power plants, forecasting the frequency of the grid it feeds.",
    text: [
      "Sasan runs six units of 660 MW each. I worked under Mr. Nishant Kumar Gupta in Learning and Development, who handed me more than three years of grid data and an open question: can this be predicted?",
      "I also went down to the coal mine and into the control room. I got to see the whole chain, from coal to current.",
    ],
    related: ["See the project", "/projects/grid-frequency"],
  },
  {
    slug: "quamin",
    group: "work",
    name: "Quamin Tech Solutions",
    role: "Full-Stack Developer",
    when: "Jul 2024 to Mar 2025",
    place: "Remote, part-time",
    art: "farm",
    lead: "I led web development for a company building technology for farms and healthcare.",
    text: [
      "I built the company website and the admin panel behind it, then worked on AgriCare, a dashboard for farmers with a chatbot and market price analysis.",
      "The work ran from interface to database. I even designed the logo.",
    ],
    related: ["See the website project", "/projects/quamin-website"],
  },
  {
    slug: "dantvilla",
    group: "work",
    name: "Dant Villa Dental Clinic",
    role: "Web Developer Intern",
    when: "My first internship",
    art: "clinic",
    lead: "Where it all began: my first internship, and my first real client.",
    text: [
      "I built the clinic’s website in React, with pages for its treatments and doctors, and simple ways to get in touch.",
      "It gave me hands-on experience, and taught me how much design matters to the people using a site.",
    ],
    related: ["See the website project", "/projects/dant-villa-website"],
  },
  {
    slug: "amoli",
    group: "life",
    name: "Amoli Trust",
    role: "Session Volunteer",
    photo: amoli,
    photo2: amoli2,
    alt: "Eshaan leading a classroom session in front of a blackboard",
    ratio: "4 / 3",
    pos: "50% 42%",
    line: "I run classroom sessions that teach children about personal safety and speaking up.",
    lead: "“When you are aware, you dare.”",
    text: [
      "Amoli Trust is a non-profit that teaches young children how to recognise and prevent sexual abuse. It’s a hard subject, and an important one.",
      "We follow a carefully written, interactive script that keeps children engaged. The goal is simple: that every child knows they can speak to a parent or a trusted adult.",
    ],
  },
  {
    slug: "sciclub",
    group: "life",
    name: "The Science Club",
    role: "Vice Chairperson",
    photo: science,
    alt: "Six members of the Science Club in front of a fountain",
    ratio: "4 / 3",
    pos: "50% 60%",
    line: "As Vice Chairperson, I took students inside the National Physical Laboratory and the IMD.",
    lead: "Science is better when you can walk around inside it.",
    text: [
      "I helped run the science club at my university and organised trips to places students rarely get to see.",
      "At the National Physical Laboratory we met the people doing the research. At the India Meteorological Department we learned how a forecast is made, and what it means when a storm is coming.",
    ],
  },
  {
    slug: "darpan",
    group: "life",
    name: "Darpan",
    role: "Core Team Photographer",
    photo: darpan,
    alt: "Four photographs by Eshaan: a railway platform, a photographer at work, a temple at night and Humayun’s Tomb",
    ratio: "4 / 3",
    line: "Photography, ever since my father gave me a DSLR. I covered college events as core team.",
    lead: "It began with a camera from my father, and a moment of panic.",
    text: [
      "On day one I turned the aperture to its maximum and was sure I’d broken it. I hadn’t. The relief turned into a hobby, and the hobby into something I love.",
      "I’ve since won school photography competitions, judged a few, and covered events for Darpan, my university’s photography society. I don’t carry the camera everywhere. I wait for a moment worth keeping.",
    ],
  },
  {
    slug: "acm",
    group: "life",
    name: "ACM USAR",
    role: "Frontend Web Development Team",
    photo: acm,
    alt: "The ACM student chapter, seated together on outdoor steps",
    ratio: "4 / 3",
    pos: "50% 60%",
    line: "I helped design and build the website for our student chapter, as part of the front-end team.",
    lead: "Building with a team, for a community.",
    text: [
      "The Association for Computing Machinery brings people in computing together through events, workshops and research. I joined the front-end team of our student chapter to help design and build its website.",
      "The focus was a clear interface that works well on every screen.",
    ],
  },
];

export default experience;
