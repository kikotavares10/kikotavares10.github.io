/* =========================================================
   PROJECT DATA
   ---------------------------------------------------------
   This is the only file you need to touch to add a project.
   Copy a block, change the fields, save. Order = display order.

   kind:  "work" | "research" | "university"  (drives the badge colour + filters)
   link:  full URL, or null if there's nothing public to link to
   ========================================================= */

const PROJECTS = [
  /* ---------------- research ---------------- */
  {
    title: "VitiVLM",
    kind: "research",
    year: "2026",
    blurb:
      "Master's thesis with Fraunhofer Portugal AICOS: applying vision-language models to grapevine variety and disease identification from field images — bringing VLMs out of the benchmark and into the vineyard.",
    tags: ["Vision-Language Models", "PyTorch", "Computer Vision", "Agritech"],
    link: null,
    linkLabel: "thesis in progress"
  },

  /* ---------------- professional ---------------- */
  {
    title: "Multi-agent mail reader",
    kind: "work",
    year: "2025",
    blurb:
      "A multi-agent GenAI system that reads scanned physical mail and resolves it to a postal address for routing — layout detection, OCR, entity extraction and vector matching chained into a single pipeline, on real correspondence rather than clean samples.",
    tags: ["LangChain", "YOLOv8", "OCR", "NER", "FAISS"],
    link: null,
    linkLabel: "client project · Glintt Global"
  },
  {
    title: "Address search & decision engine",
    kind: "work",
    year: "2025 — 2026",
    blurb:
      "For a national postal operator's automated sorting platform, I owned the last step of the pipeline: turning noisy OCR output from scanned envelopes into a postal-code decision — resolving imperfect address text against official records, and getting the decision right more often without quietly discarding the hard cases.",
    tags: ["OpenSearch", "Apache Kafka", "Kubernetes", "Query Design", "Evaluation"],
    metric: "+11 pts routing accuracy over baseline · 30k+ letter labelled eval set",
    link: null,
    linkLabel: "client project · Glintt Global"
  },
  {
    title: "Procurement opportunity radar",
    kind: "work",
    year: "2025",
    blurb:
      "An n8n automation pipeline where LLM agents monitor government public-procurement publications, extract and analyse relevant opportunities, and surface them to stakeholders through a Streamlit dashboard.",
    tags: ["n8n", "LLM Agents", "Streamlit", "Automation"],
    link: null,
    linkLabel: "internal tool · Glintt Global"
  },

  /* ---------------- university ---------------- */
  {
    title: "8-Ball Pool Vision",
    kind: "university",
    year: "2026",
    blurb:
      "One pool-table photo in, a rectified top-view out. Three parallel attacks on the same problem: a classical HSV + Hough + homography pipeline, CNN regression for ball counting, and YOLO detection. GradCAM revealed ResNet-50 fixating on the table centre — architectures with wider receptive fields fixed it.",
    tags: ["OpenCV", "ConvNeXt", "YOLO11", "GradCAM", "PyTorch"],
    metric: "mAP@50 0.978 · counting MAE 0.50",
    link: "https://github.com/kikotavares10/8-ball_pool_vision",
    linkLabel: "view on github"
  },
  {
    title: "Deepfake detection & face generation",
    kind: "university",
    year: "2026",
    blurb:
      "Both sides of the same coin: a binary detector trained on ~30k real and ~90k generated faces, plus VAE and DCGAN architectures generating them. 15 progressive classifier iterations and 8 GAN experiments, documented end to end.",
    tags: ["PyTorch", "EfficientNet", "VAE", "DCGAN"],
    metric: "96.6% accuracy · AUC 0.993",
    link: "https://github.com/kikotavares10/Deep-and-Reinforcement-Learning-Project",
    linkLabel: "view on github"
  },
  {
    title: "FactNews — sentence-level factuality",
    kind: "university",
    year: "2026",
    blurb:
      "Classifying Brazilian Portuguese news sentences as factual, quoted or biased. Started with TF-IDF and handcrafted linguistic features, then fine-tuned BERTimbau — with LoRA, zero/few-shot prompting and attention visualisation as comparisons.",
    tags: ["BERTimbau", "spaCy", "LoRA", "LIME", "Word2Vec"],
    metric: "F1 0.900 on factuality (+8.2 over classical)",
    link: "https://github.com/kikotavares10/FactNews-Sentence-Level-Factuality-Prediction",
    linkLabel: "view on github"
  },
  {
    title: "Influence spread forecasting",
    kind: "university",
    year: "2026",
    blurb:
      "Do social-network signals actually help predict what gets popular? Built friendship, co-reviewer and temporal co-reviewer graphs over 144k Yelp users and ablated them against history-only baselines. Friendship edges added real signal; co-reviewer edges turned out redundant.",
    tags: ["NetworkX", "XGBoost", "SHAP", "Louvain", "Time Series"],
    metric: "test AUC 0.870 · 348k reviews, 1.3M edges",
    link: "https://github.com/kikotavares10/Influence-Spread-Forecasting",
    linkLabel: "view on github"
  },
  {
    title: "When Silence Speaks",
    kind: "university",
    year: "2026",
    blurb:
      "How you fill in missing clinical data quietly decides who the model treats fairly. Crossed three missingness mechanisms (MCAR/MAR/MNAR) with four imputation methods across two diabetes datasets, measuring accuracy against demographic parity and equalized odds.",
    tags: ["Fairlearn", "MICE", "MissForest", "Random Forest"],
    metric: "higher accuracy ≠ better fairness",
    link: "https://github.com/kikotavares10/When-Silence-Speaks-How-Missing-Clinical-Data-Shapes-Fairness-in-Diabetes-Care",
    linkLabel: "view on github"
  },
  {
    title: "Industrial failure diagnosis",
    kind: "university",
    year: "2025",
    blurb:
      "Predictive maintenance for CNC milling machines that can explain itself: a Bayesian network (MLE + EM) infers spindle-overheat root causes, a knowledge-graph ontology maps them to maintenance actions, and a Streamlit app takes sensor input from sliders or CSV.",
    tags: ["pgmpy", "Bayesian Networks", "rdflib", "SPARQL", "Streamlit"],
    link: "https://github.com/kikotavares10/Intelligent-System-for-Industrial-Equipment-Failure-Diagnosis",
    linkLabel: "view on github"
  },
  {
    title: "Pedestrian-aware traffic lights",
    kind: "university",
    year: "2025",
    blurb:
      "RL agents controlling traffic signals in SUMO, with reward functions that weigh pedestrian waiting time against vehicle waiting time instead of optimising cars alone. Compared PPO, DQN and A2C across unsignalized, fixed-time and RL scenarios — including rain.",
    tags: ["SUMO", "TraCI", "Stable-Baselines3", "PPO", "DQN", "A2C"],
    link: "https://github.com/kikotavares10/Pedestrian-Aware-Traffic-Light-Control",
    linkLabel: "view on github"
  },
  {
    title: "Flight delays, explained",
    kind: "university",
    year: "2025",
    blurb:
      "~6M flight, weather and geolocation records for Atlanta and Denver, used to compare a glass-box decision tree against a random forest opened up with SHAP, LIME, surrogate models and permutation importance — explainability applied before, during and after modelling.",
    tags: ["SHAP", "LIME", "Random Forest", "Explainable AI"],
    link: "https://github.com/kikotavares10/Flight-Delay-Using-Explainable-AI",
    linkLabel: "view on github"
  },
  {
    title: "ICU length-of-stay at scale",
    kind: "university",
    year: "2025",
    blurb:
      "Predicting ICU length of stay from MIMIC-III using only demographics and early-admission signals — built as a distributed pipeline: BigQuery extraction, BigFrames transformation, and model training spread across PySpark and Dask.",
    tags: ["BigQuery", "BigFrames", "PySpark", "Dask", "MIMIC-III"],
    link: "https://github.com/kikotavares10/Big-Data-Driven-Prediction-of-ICU-Length-of-Stay",
    linkLabel: "view on github"
  },
  {
    title: "Robot routing on uneven terrain",
    kind: "university",
    year: "2025",
    blurb:
      "Greedy search, A* and PPO put head to head for navigating a Moose robot across rough simulated terrain in Webots — comparing how each strategy trades adaptability against efficiency and success rate.",
    tags: ["Webots", "PPO", "Stable-Baselines3", "A*", "NetworkX"],
    link: "https://github.com/kikotavares10/Efficient-Mobile-Robot-Routing-on-Uneven-Terrain",
    linkLabel: "view on github"
  },
  {
    title: "Portfolio forecasting & optimization",
    kind: "university",
    year: "2025",
    blurb:
      "S&P500 prices forecast with Random Forest, SVM, LSTM and MLP, then fed into Monte Carlo simulation and genetic algorithms to pick a portfolio — validated on unseen January 2024 data rather than a random split.",
    tags: ["LSTM", "Random Forest", "SVM", "Genetic Algorithms", "Monte Carlo"],
    link: "https://github.com/kikotavares10/Stock-Portfolio-Forecasting-and-Optimization",
    linkLabel: "view on github"
  },
  {
    title: "Disaster response agents",
    kind: "university",
    year: "2024",
    blurb:
      "A multi-agent system simulating disaster relief: agents negotiate and coordinate to rescue civilians, move resources and keep shelters supplied under pressure.",
    tags: ["Multi-Agent Systems", "Python", "Simulation"],
    link: "https://github.com/kikotavares10/Multi-Agent-Disaster-Response-and-Relief-Coordination-System",
    linkLabel: "view on github"
  },
  {
    title: "BipedalWalker",
    kind: "university",
    year: "2024",
    blurb:
      "Teaching a two-legged agent to walk in Gymnasium's BipedalWalker-v3 — comparing PPO and SAC on a continuous-control problem that punishes greedy policies.",
    tags: ["Gymnasium", "PPO", "SAC", "Reinforcement Learning"],
    link: "https://github.com/kikotavares10/BipedalWalker",
    linkLabel: "view on github"
  },
  {
    title: "Urban sound classification",
    kind: "university",
    year: "2024",
    blurb:
      "Classifying city noise from the UrbanSound8K dataset — feature extraction from raw audio signals, then an MLP and a 2D CNN compared on the same representations.",
    tags: ["CNN", "MLP", "Audio Features", "UrbanSound8K"],
    link: "https://github.com/kikotavares10/Urban-Sounds-Classification",
    linkLabel: "view on github"
  }
];
