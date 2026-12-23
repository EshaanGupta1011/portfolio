const base = "https://medium.com/@eshaan.gupta.33/";

const writing = [
  {
    slug: "reasoning",
    title: "Rethinking Reasoning: A Critical Look at Large Reasoning Models",
    date: "June 15, 2025",
    idea: "Do reasoning models really think? I read Apple’s “The Illusion of Thinking” and came away convinced that they mostly don’t.",
    points: [
      ["Easy problems", "Plain language models often win. Reasoning models find the answer early, then keep second-guessing it."],
      ["Medium problems", "Step-by-step reasoning pays off, and these models pull ahead."],
      ["Hard problems", "Both collapse. Reasoning models even try less, with budget to spare."],
    ],
    take: "Rewriting a known solution in a new form isn’t reasoning. It’s reusing a pattern. Solving something truly new takes invention, and we should start testing for that.",
    url: `${base}rethinking-reasoning-a-critical-look-at-large-reasoning-models-755a284c7808`,
  },
  {
    slug: "grocers",
    title: "Empowering Local Grocers in the Instant-Delivery Era",
    date: "June 3, 2025",
    idea: "Instant delivery is squeezing out the neighbourhood shop. What if the shop became the warehouse?",
    points: [
      ["The story", "A shopkeeper serving about 250 families lost customers to delivery apps. He hired one delivery person, and they came back."],
      ["The idea", "Delivery platforms partner with local shops instead of building dark stores. Shops pay a small fee and keep the sale."],
      ["The catch", "When three shops stand side by side, who gets the order? I work through the options, and none is perfect."],
    ],
    take: "Technology doesn’t have to replace local business. With a fair way to share orders, it could be what keeps it alive.",
    url: `${base}empowering-local-grocers-in-the-instant-delivery-era-8866173c9580`,
  },
  {
    slug: "ai-race",
    title: "The AI Race: A Reflection of the Nuclear Arms Race?",
    date: "February 4, 2025",
    idea: "One country leads, another catches up, and the world holds its breath. We’ve seen this before.",
    points: [
      ["Then", "The Trinity test in 1945 gave one nation the lead. Four years later it was gone, and treaties followed."],
      ["Now", "DeepSeek R1 arrived in January 2025, open and cheap, and ended the idea that one company would own AI."],
      ["Next", "If the race keeps speeding up without rules, we may need an AI version of the Non-Proliferation Treaty."],
    ],
    take: "Nuclear science gave us weapons and clean energy. AI will be the same. What matters is who decides how it’s used, and when.",
    url: `${base}the-ai-race-a-reflection-of-the-nuclear-arms-race-8dfa3d9a2d84`,
  },
];

export default writing;
