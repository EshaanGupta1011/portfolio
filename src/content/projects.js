import gridReport from "../assets/pdf/14519051622_EshaanGupta_AIML_ST.pdf";
import faceReport from "../assets/pdf/FacialRecognitionReport.pdf";
import cloudReport from "../assets/pdf/CloudComputingProject.pdf";

const gh = (repo) => ["View on GitHub", `https://github.com/EshaanGupta1011/${repo}`];

// `tier`: "lead" is the wide card on the home page, "card" gets an illustration,
// everything else is listed under "More projects".
const projects = [
  {
    slug: "trinity",
    name: "Trinity",
    kind: "Language models",
    tier: "lead",
    art: "experts",
    line: "A language model I trained from scratch, on free GPUs, to learn how real LLMs are made.",
    headline: "I wanted to know how LLMs really work. So I trained one.",
    intro:
      "Trinity is a small language model built from the ground up: the data pipeline, the tokenizer, the transformer, the training loop and the evaluation. Everything runs on two free Kaggle T4 GPUs. Version 1 writes Python. Version 2, in training now, adds English.",
    facts: [
      ["190M", "parameters stored, with 124M used for each token"],
      ["2.5B", "tokens of openly licensed Python in version 1"],
      ["12.8%", "on HumanEval after instruction tuning"],
    ],
    flowTitle: "From raw code to a working model",
    flow: [
      ["Collect", "Python files from an openly licensed dataset"],
      ["Clean", "Hard filters, a quality score, then near-duplicate removal"],
      ["Tokenize", "A 32,768-word vocabulary, learned from the data"],
      ["Train", "2.5B tokens, paused and resumed across 12-hour sessions"],
      ["Tune", "About 50,000 request and answer pairs"],
      ["Test", "HumanEval, MBPP and fill-in-the-middle"],
    ],
    sections: [
      [
        "A mixture of experts",
        "Trinity is a Llama-style decoder, but each layer holds four small expert networks instead of one large one. A router picks the two best suited to each token. The model stores more knowledge than it pays for at run time.",
      ],
      [
        "Keeping the test honest",
        "A model that has seen the exam will pass it. Before training, I strip out any file that overlaps with the benchmark problems, and I split training and validation by repository so near-copies can’t leak across.",
      ],
      [
        "Small runs before big ones",
        "Every idea is tried on a 30M-parameter version first, including a version without experts, so the design has to earn its place before it gets a day of GPU time.",
      ],
      [
        "What comes next",
        "Version 2 trains on 6 billion tokens, 70% English and 30% Python, with eight experts and a chat stage. I expect fluent-looking English and simple code, with facts that are often wrong. That is what a model this size can do.",
      ],
    ],
    stack: ["Python", "PyTorch", "Mixture of experts", "RoPE", "SwiGLU", "Weights & Biases", "Kaggle"],
    links: [gh("TrinityLLM")],
  },
  {
    slug: "terafac-ai",
    name: "Terafac AI",
    kind: "Language models",
    tier: "card",
    art: "route",
    line: "One chat app that routes across Claude, Gemini and GLM. An engineering team uses it every day.",
    headline: "Three model families. One place to ask.",
    intro:
      "At Terafac I built an internal platform that gives the engineering team one chat app for several large language models. People pick the model that suits the job, and their history stays with them.",
    facts: [
      ["3", "model families: Claude, Gemini and GLM"],
      ["Daily", "use by an internal engineering team"],
      ["1", "login, with private chat history for each person"],
    ],
    flowTitle: "What happens to a message",
    flow: [
      ["Ask", "A message is typed in the React app"],
      ["Check", "The API confirms who is asking with a JWT"],
      ["Route", "FastAPI sends it to the chosen model on Vertex AI"],
      ["Answer", "The reply returns to the chat"],
      ["Remember", "The conversation is saved for next time"],
    ],
    sections: [
      [
        "Why build it",
        "No single model is best at everything. Routing through one platform means the team can switch models without switching tools, accounts or habits.",
      ],
      [
        "Built to be run by others",
        "The whole application is packaged with Docker, so it starts the same way on any machine. Authentication and per-user history were there from the start, because people were going to rely on it.",
      ],
    ],
    stack: ["FastAPI", "React", "Docker", "PostgreSQL", "Vertex AI", "JWT"],
    links: [],
    note: "This is an internal tool, so the code isn’t public.",
  },
  {
    slug: "on-device-llms",
    name: "On-device LLMs",
    kind: "Language models",
    tier: "card",
    art: "phone",
    line: "How well do small language models run on a phone, fully offline? I built the app and the test rig to find out.",
    headline: "What does it cost a phone to think?",
    intro:
      "Running a language model on a phone keeps your data private and works without a signal. It also drains the battery and heats the device. This research project measures that trade-off properly.",
    facts: [
      ["0.5B", "parameters in the model under test, Qwen2.5"],
      ["4-bit", "quantisation, so it fits in a phone’s memory"],
      ["0", "network calls. Everything runs offline"],
    ],
    flowTitle: "How a test runs",
    flow: [
      ["Shrink", "The model is quantised to 4 bits"],
      ["Load", "It runs on the phone, with no connection"],
      ["Push", "A script on the computer drives it with prompts"],
      ["Watch", "My telemetry app records the phone"],
      ["Compare", "Speed is weighed against heat and battery"],
    ],
    sections: [
      [
        "An app to watch the phone",
        "I wrote a native Android app that charts battery level, temperature, memory and processor use live while the model works. It keeps the peak temperature and the total battery drop for each session.",
      ],
      [
        "The numbers that matter",
        "Tokens per second is only half the story. I also measure time to the first word, energy per token, heat and memory, because those decide whether anyone would keep using it.",
      ],
    ],
    stack: ["Android", "Java", "Qwen2.5", "GGUF", "Ollama", "adb"],
    links: [["View the telemetry app", "https://github.com/EshaanGupta1011/health_monitoring_app"]],
  },
  {
    slug: "korero",
    name: "Korero",
    kind: "Computer vision",
    tier: "card",
    art: "hand",
    line: "Turns Indian Sign Language into text and speech in real time, using only a webcam.",
    headline: "A webcam that reads sign language.",
    intro:
      "Korero was built at SRM Hackhound. It watches a hand through an ordinary webcam and turns signs into letters as they are made, so someone who signs can be understood by someone who doesn’t.",
    facts: [
      ["24", "letters recognised, every one except J and Z"],
      ["1", "ordinary webcam. No gloves or sensors"],
      ["Live", "predictions, frame by frame"],
    ],
    flowTitle: "From hand to letter",
    flow: [
      ["See", "The webcam captures a frame"],
      ["Find", "A hand detector locates the hand"],
      ["Centre", "The crop is placed on a plain white square"],
      ["Read", "A neural network picks the letter"],
      ["Show", "The letter appears over the video"],
    ],
    sections: [
      [
        "The trick was the white square",
        "Hands come in every shape, and stretching them to fit a model distorts the sign. I scale each crop to 300 pixels and centre it on a white square, keeping its proportions. Tall signs and wide signs then look equally natural to the network.",
      ],
      [
        "We made our own data",
        "I wrote a small capture tool that uses the same cropping steps, so the training images look exactly like what the model sees when it’s live.",
      ],
    ],
    stack: ["Python", "OpenCV", "cvzone", "Keras"],
    links: [gh("Korero")],
  },
  {
    slug: "swastha-health",
    name: "Swastha Health",
    kind: "Full-stack",
    tier: "card",
    art: "report",
    line: "Upload a medical report. It pulls out the vital signs and tracks how they change.",
    headline: "Your medical reports, finally readable.",
    intro:
      "Lab reports pile up as PDFs, and comparing them is hard work. Swastha reads a report, pulls out the measurements and shows how each one is changing over time.",
    facts: [
      ["10+", "people have used it with their own reports"],
      ["PDF", "in, structured vital signs out"],
      ["2", "reports compared side by side, with an AI summary"],
    ],
    flowTitle: "How it works",
    flow: [
      ["Sign in", "Each account is private, with hashed passwords"],
      ["Upload", "Add a medical report"],
      ["Extract", "Key measurements are read automatically"],
      ["Store", "Results are saved by date"],
      ["Compare", "Trends and differences are drawn"],
    ],
    sections: [
      [
        "More than storage",
        "The dashboard includes a health score, a history of every vital sign, and a comparison view that explains what changed between two reports.",
      ],
      [
        "Taking it live",
        "The backend is a FastAPI service in a Docker container, hosted on Render, with MongoDB behind it. The Next.js front end is served by Netlify.",
      ],
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "MongoDB", "Docker", "Render", "Netlify"],
    links: [["Visit the site", "https://swasthahealth.netlify.app/"], gh("Swastha")],
  },
  {
    slug: "grid-frequency",
    name: "Grid frequency forecasting",
    kind: "Forecasting",
    tier: "card",
    art: "wave",
    line: "Predicts power-grid frequency from 2021 to 2024 data, built at Reliance.",
    headline: "Listening to the heartbeat of the power grid.",
    intro:
      "India’s grid runs at 50 Hz. When demand and supply drift apart, so does the frequency. During my internship at the Sasan power plant, I was given more than three years of readings and asked whether they could be predicted.",
    facts: [
      ["1,217", "days of grid data, from January 2021"],
      ["96", "readings a day, one every 15 minutes"],
      ["116,800", "rows, my first dataset at this scale"],
    ],
    flowTitle: "How I approached it",
    flow: [
      ["Explore", "Plot the raw signal. It looks like noise"],
      ["Smooth", "Average into 15, 30, 45 and 60 minute blocks"],
      ["Normalise", "Z-scores bring out the hidden pattern"],
      ["Model", "Regression, trees, ARIMA and SARIMA"],
      ["Forecast", "An LSTM network for the sequence itself"],
    ],
    sections: [
      [
        "The simple models failed, and that was useful",
        "Time of day alone explains very little of the signal: my tree-based models had an R² of about 0.07. That pushed me from treating it as a regression problem to treating it as a sequence.",
      ],
      [
        "A forecast isn’t a decision",
        "My supervisor explained that a plant can’t restart a turbine because a model says so. It could damage equipment worth crores. The forecast is a warning, not a control. It showed me what it takes to use machine learning in industry.",
      ],
    ],
    stack: ["Python", "pandas", "statsmodels", "scikit-learn", "LSTM"],
    links: [["Read the report", gridReport], gh("GridFrequencyPrediction")],
  },
  {
    slug: "ai-intelligence",
    name: "AI Intelligence",
    kind: "Language models",
    tier: "card",
    art: "feed",
    line: "A research assistant that reads AI news and papers for me, with the language model running on my own phone.",
    headline: "It reads the AI world, so I can learn from it.",
    intro:
      "AI moves faster than anyone can read. This app gathers lab announcements, papers, model releases and code from across the web, explains each one, then helps me remember it with quizzes and revision. The language model runs on the device. No cloud needed.",
    facts: [
      ["1.2 GB", "of memory for the 2B-parameter model"],
      ["46 of 46", "structured answers valid on the first try"],
      ["249", "automated tests across the app"],
    ],
    flowTitle: "From headline to memory",
    flow: [
      ["Gather", "Dozens of sources, checked on their own schedules"],
      ["Filter", "Duplicates are removed and topics tagged"],
      ["Explain", "A local model summarises what matters"],
      ["Verify", "Numbers that aren’t in the source are dropped"],
      ["Revise", "Flashcards return just before I’d forget"],
    ],
    sections: [
      [
        "The graphics card lost",
        "I benchmarked every way to place the model on my laptop. The processor alone managed about 9 tokens a second. The GPU managed 3.6. So the app ships without GPU support, and the download is 25 MB instead of 700.",
      ],
      [
        "Teaching a small model not to invent",
        "Small models love to fill gaps. The app checks every figure against the source article, limits how long each answer can be, and stops the model if it starts repeating itself. In a 30-article test I found no invented numbers or names.",
      ],
      [
        "The whole thing on a phone",
        "The Android version carries the backend, the interface and the model together. It picks the fastest build for the phone’s processor and chooses a smaller model if memory is tight.",
      ],
    ],
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "llama.cpp", "Qwen3.5", "Kotlin", "GitHub Actions"],
    links: [gh("LocalLLM")],
  },
  {
    slug: "diabetic-retinopathy",
    name: "Diabetic retinopathy classification",
    kind: "Computer vision",
    line: "Comparing seven deep learning models on retinal scans",
    headline: "The groundwork for my first paper.",
    intro:
      "Before DR VisionNet, there was this. I set out to grade diabetic eye disease from retinal scans across five levels of severity, and compared established networks with one of my own.",
    facts: [
      ["7", "networks compared, one of them custom"],
      ["5", "levels of severity, from none to proliferative"],
      ["97%", "best accuracy"],
    ],
    flowTitle: "The first pipeline",
    flow: [
      ["Blur", "Soften the noise"],
      ["Contrast", "CLAHE brings out faint vessels"],
      ["Brighten", "Gamma correction evens the light"],
      ["Outline", "Edges mark vessels and lesions"],
      ["Classify", "Five specialist networks vote"],
    ],
    sections: [
      [
        "Working within 4 GB",
        "I started on a single GPU with 4 GB of memory. Rather than one large model, I trained five small ones, each an expert in a single stage. The most confident one decides.",
      ],
      [
        "Then I compared the big names",
        "I tested InceptionV3, EfficientNetV2, three ResNets and ConvNeXt against a small custom network. Careful preprocessing and a small network turned out to be the interesting combination, and that became the paper.",
      ],
    ],
    stack: ["Python", "TensorFlow", "PyTorch", "OpenCV"],
    links: [gh("DiabetesDetectionUsingRetinalScans")],
    related: ["Read about the paper", "/research"],
  },
  {
    slug: "vigyaan",
    name: "Vigyaan",
    kind: "Full-stack",
    line: "Train ML models in the browser",
    headline: "Machine learning without the setup.",
    intro:
      "Vigyaan lets anyone explore a dataset and train a model from a web page. Upload a CSV or start with a built-in dataset, and the work happens on a server.",
    facts: [
      ["CSV", "upload, or start from a sample dataset"],
      ["5", "chart types, from scatter to correlation"],
      ["0", "lines of code needed"],
    ],
    flowTitle: "How it works",
    flow: [
      ["Upload", "Bring your own data"],
      ["Select", "Columns are detected for you"],
      ["Explore", "See spread, outliers and correlation"],
      ["Train", "Models run on an Oracle virtual machine"],
    ],
    sections: [
      [
        "Look before you train",
        "Most mistakes in machine learning start with the data. Vigyaan puts scatter plots, histograms, line plots, box plots and a correlation matrix first, so problems show up early.",
      ],
    ],
    stack: ["React", "Node.js", "Express", "Python", "Oracle Cloud"],
    links: [gh("Vigyaan"), ["First version", "https://github.com/EshaanGupta1011/ML_Platform_Frontend"]],
  },
  {
    slug: "delhi-power-demand",
    name: "Delhi power demand",
    kind: "Forecasting",
    line: "LSTM forecasting for SIH 2024",
    headline: "How much power will Delhi need tomorrow?",
    intro:
      "Built for Smart India Hackathon 2024, where we reached the top 30. The app forecasts Delhi’s electricity demand for a day, a week or a month, and draws it against what really happened.",
    facts: [
      ["15 min", "between readings"],
      ["2 hours", "of history behind each prediction"],
      ["3", "views: day, week and month"],
    ],
    flowTitle: "From load data to forecast",
    flow: [
      ["Collect", "Load data from the State Load Despatch Centre"],
      ["Scale", "Fitted only on the past, never the future"],
      ["Predict", "An LSTM reads the last eight readings"],
      ["Draw", "Predicted and actual, on one chart"],
    ],
    sections: [
      [
        "Two kinds of memory",
        "We tried LSTMs and Echo State Networks. Both carry information forward through time, which suits demand that depends on the hour, the day and the weather.",
      ],
      [
        "A complete product, in a hackathon",
        "The model was only a third of the work. We also built the API and the interface, so a judge could pick a date and see the answer.",
      ],
    ],
    stack: ["TensorFlow", "FastAPI", "React", "Chart.js", "pandas"],
    links: [gh("SIH")],
  },
  {
    slug: "facial-expressions",
    name: "Facial expression detection",
    kind: "Computer vision",
    line: "Comparing ML models",
    headline: "Five classifiers, one hard problem.",
    intro:
      "Can a computer tell happy from sad? I trained five very different models on 35,900 small greyscale faces showing seven expressions, then compared how each one coped.",
    facts: [
      ["35.9k", "images, 48 by 48 pixels"],
      ["7", "expressions, from angry to surprised"],
      ["71.9%", "best test accuracy, from the CNN"],
    ],
    bars: {
      title: "Accuracy on images they had never seen",
      rows: [
        ["Convolutional network", 71.9],
        ["Support vector classifier", 35.2],
        ["Decision tree", 32.8],
        ["K-nearest neighbours", 31.5],
        ["Naive Bayes", 22.6],
      ],
    },
    sections: [
      [
        "Memorising isn’t learning",
        "The decision tree scored 99.9% on the images it trained on and 32.8% on new ones. That gap is what overfitting looks like.",
      ],
      [
        "Uneven data",
        "There were about 7,000 happy faces and only a few hundred disgusted ones. It’s the same class imbalance I later tackled head on in my research.",
      ],
    ],
    stack: ["Python", "TensorFlow", "scikit-learn", "Seaborn"],
    links: [["Read the report", faceReport], gh("Facial-Recognition")],
  },
  {
    slug: "dinedash",
    name: "DineDash",
    kind: "Full-stack",
    line: "Food delivery on the MERN stack",
    headline: "Order, pay, track.",
    intro:
      "A complete food delivery app: a storefront for customers, an admin panel for the restaurant, and a backend that ties them together.",
    facts: [
      ["2", "apps: one for customers, one for the restaurant"],
      ["Stripe", "checkout, with payment checks"],
      ["Full", "path from menu to order status"],
    ],
    flowTitle: "The life of an order",
    flow: [
      ["Browse", "Pick from a live menu"],
      ["Cart", "Saved to your account"],
      ["Pay", "Through Stripe checkout"],
      ["Confirm", "Unpaid orders are removed"],
      ["Manage", "The restaurant updates its status"],
    ],
    sections: [
      [
        "Getting payment right",
        "Payments leave no room for loose ends. An order is saved before payment, confirmed after it, and cleaned up if the payment fails.",
      ],
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "Stripe"],
    links: [["Visit the site", "https://dinedash101.netlify.app/"], gh("DineDash")],
  },
  {
    slug: "apache-hosting",
    name: "Cloud hosting on Apache",
    kind: "Infrastructure",
    line: "Load balancing and sentiment analysis",
    headline: "Running the servers ourselves.",
    intro:
      "A six-person team project to host websites on our own Apache servers, on Linux virtual machines, instead of paying someone else to do it.",
    facts: [
      ["6", "people on the team"],
      ["Round robin", "load balancing across servers"],
      ["Live", "sentiment analysis app hosted on it"],
    ],
    flowTitle: "Where a request goes",
    flow: [
      ["Visit", "Someone opens the site"],
      ["Balance", "The load balancer takes the next server in turn"],
      ["Serve", "Apache answers from a Linux machine"],
      ["Analyse", "FastAPI scores the text"],
    ],
    sections: [
      [
        "Something real to host",
        "To test it properly, we built a sentiment analyser. It skips tweets that aren’t in English, scores the rest, and keeps a running average of the mood.",
      ],
    ],
    stack: ["Apache", "Ubuntu", "FastAPI", "NLTK", "React"],
    links: [["Read the report", cloudReport], gh("CDEF-")],
  },
  {
    slug: "quamin-website",
    name: "Quamin website",
    kind: "Full-stack",
    line: "Company site and admin panel",
    headline: "A company site its owners can run.",
    intro:
      "As lead web development intern at Quamin, I built the company’s website and an admin panel that controls all of it, so the team never needs a developer to change a page.",
    sections: [
      ["Beyond the code", "I also designed the company’s logo, and worked on AgriCare, a dashboard for farmers with a chatbot and market prices."],
    ],
    stack: ["MongoDB", "Express", "React", "Node.js"],
    links: [["Visit the site", "https://quamin.in/"]],
    related: ["My time at Quamin", "/experience/quamin"],
  },
  {
    slug: "dant-villa-website",
    name: "Dant Villa website",
    kind: "Full-stack",
    line: "Dental clinic site in React",
    headline: "My first client.",
    intro:
      "A website for a dental clinic, and my first internship. Patients can explore treatments, meet the doctors, and reach the clinic by email, WhatsApp or phone.",
    sections: [
      ["Where it started", "This internship gave me my first hands-on experience of web development, and taught me to design around the person using the site."],
    ],
    stack: ["React", "CSS"],
    links: [["Visit the site", "https://www.dantvilla.com/"]],
    related: ["My time at Dant Villa", "/experience/dantvilla"],
  },
];

export default projects;
