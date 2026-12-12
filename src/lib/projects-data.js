export const PROJECTS = [
  {
    id: "smindruk",
    number: "01",
    title: "Smindruk",
    subtitle: "AI-Based Dataset-Driven Digital Marketing Server",
    category: "Web App",
    categoryColor: "primary",
    featured: true,
    status: "Completed",
    year: "2025–2026",
    isFYP: true,
    problem:
      "Small businesses struggle to run data-driven marketing campaigns without expensive tools or analytics expertise.",
    contribution:
      "Building the full backend architecture — API design, database schema, and AI-Content Generation pipeline for post.",
    description:
      "Centralized social media management platform with content distribution, bluk post, and AI-assisted content generation.",
    technologies: ["Next.js", "Node.js", "MongoDB", "Grok APIs"],
    github: "https://github.com/FAMEHyder/SminDruk",
    demo: "https://smindruk.vercel.app/",
    // certificate: "", // agar hackathon nahi to comment/omit
    accent: "primary",
  },
  {
    id: "heatshield",
    number: "02",
    title: "HeatShield AI",
    subtitle: "Hyperlocal Temperature Risk API",
    category: "Hackathon",
    categoryColor: "emerald-accent",
    featured: true,
    status: "Completed",
    year: "2026",
    isFYP: false,
    problem:
      "Communities lack accessible, hyperlocal heat-risk forecasts to prepare for extreme temperatures.",
    contribution:
      "Worked on the AI agent that converts raw temperature data into actionable risk levels and 6–12 hour forecasts. Collaborated with international team at FortyGuard Hackathon 2026.",
    description:
      "AI-powered system that predicts local heat risks and generates actionable guidance for vulnerable populations.",
    technologies: ["Python", "FastAPI", "Streamlit", "AI Agents"],
    github: "https://github.com/BasitAli164/HeatShield-AI",
    demo: "https://heat-shield-ai-dusky.vercel.app",
    certificate: "https://drive.google.com/file/d/1KiL7NjYk7cOy8Elj67nqKIse3Szdy9Fu/view?usp=sharing", // 👈 apna link yahan
    accent: "emerald-accent",
  },
  {
    id: "signpulse",
    number: "03",
    title: "SignPlusAI",
    subtitle: "Sign Language Recognition System",
    category: "Hackathon",
    categoryColor: "primary",
    featured: true,
    status: "Completed",
    year: "2026",
    isFYP: false,
    problem:
      "Communication barriers between sign language users and non-signers in everyday contexts.",
    contribution:
      "Contributed to real-time inference interface. Collaborated with international team at AI Factory Hackathon.",
    description:
      "AI system that recognizes sign language gestures in real-time and translates them into text.",
    technologies: ["Python", "TensorFlow", "OpenCV", "Streamlit"],
    github: "https://github.com/BasitAli164/SignPlusAI",
    demo: "https://sign-plus-ai.vercel.app",
    certificate: "https://drive.google.com/file/d/1TOuzHUKwJnr3Ndl4eCMEJt5Pic2uWiEU/view?usp=sharing", // 👈 apna link yahan
    accent: "primary",
  },
  {
    id: "ai-career-audit",
    number: "04",
    title: "AI Career Audit",
    subtitle: "AI-Powered Resume & GitHub Analyzer",
    category: "Generative AI",
    categoryColor: "emerald-accent",
    featured: true,
    status: "Completed",
    year: "2026",
    isFYP: false,
    problem:
      "Students don't get honest feedback on their resumes and GitHub profiles before applying to jobs.",
    contribution:
      "Built full-stack Next.js app with Gemini API integration, PDF parsing, and GitHub profile analysis.",
    description:
      "AI-powered career audit that analyzes resumes and GitHub profiles like a FAANG recruiter — providing honest feedback, missing skills, suggested projects, and a 30-day roadmap.",
    technologies: ["Next.js", "Gemini API", "Octokit", "Tailwind CSS"],
    github: "https://github.com/BasitAli164/ai-career-audit",
    demo: "https://ai-career-audit-33qt-lac.vercel.app",
    accent: "emerald-accent",
  },
  {
    id: "bart-summarizer",
    number: "05",
    title: "BART Summarizer",
    subtitle: "Fine-tuned Text Summarization Model",
    category: "Generative AI",
    categoryColor: "primary",
    featured: false,
    status: "Live",
    year: "2026",
    isFYP: false,
    problem:
      "Summarizing long text automatically with transformer models.",
    contribution:
      "Fine-tuned a BART model for abstractive summarization and published it on Hugging Face.",
    description:
      "Fine-tuned BART model for abstractive text summarization. Available for use with the Transformers library.",
    technologies: ["Python", "Transformers", "Hugging Face"],
    // github: "https://github.com/BasitAli164", // 👈 code nahi, hata diya
    demo: "https://huggingface.co/BasitAliii/bart_finetuned_model",
    accent: "primary",
  },
  {
    id: "sentiment-analysis",
    number: "06",
    title: "Sentiment Analysis",
    subtitle: "Rule-Based NLP Classifier",
    category: "Generative AI",
    categoryColor: "emerald-accent",
    featured: false,
    status: "Live",
    year: "2026",
    isFYP: false,
    problem:
      "Understanding text sentiment without heavy ML infrastructure.",
    contribution:
      "Built and deployed a rule-based sentiment analysis tool as a Hugging Face Space.",
    description:
      "Deployed Hugging Face Space for sentiment analysis using rule-based NLP techniques. Publicly accessible for real-time text classification.",
    technologies: ["Python", "Hugging Face Spaces", "NLP"],
    // github: "https://github.com/BasitAli164", // 👈 hata diya
    demo: "https://huggingface.co/spaces/BasitAliii/Sentiment_Analysis_Rule_Base",
    accent: "emerald-accent",
  },
  {
    id: "uobs-hods-insight",
    number: "08",
    title: "UoBS HODs Insight",
    subtitle: "University Department Analytics Dashboard",
    category: "Generative AI",
    categoryColor: "primary",
    featured: false,
    status: "Live",
    year: "2025",
    isFYP: false,
    problem:
      "Centralized insights about University of Baltistan department heads.",
    contribution:
      "Built and deployed an insight dashboard as a Hugging Face Space.",
    description:
      "A data dashboard providing insights into University of Baltistan department heads and their academic profiles.",
    technologies: ["Python", "Streamlit", "Hugging Face Spaces"],
    // github: "https://github.com/BasitAli164", // 👈 hata diya
    demo: "https://huggingface.co/spaces/BasitAliii/Uobs_HODs_Insight",
    accent: "primary",
  },
  {
    id: "student-face-dataset",
    number: "09",
    title: "Student Face Dataset",
    subtitle: "Computer Vision Dataset",
    category: "Dataset",
    categoryColor: "emerald-accent",
    featured: false,
    status: "Live",
    year: "2026",
    isFYP: false,
    problem:
      "No public dataset of student faces for face recognition research in local context.",
    contribution:
      "Curated and published a dataset of 18 students with 10-20 images each, with metadata for face recognition tasks.",
    description:
      "A dataset of 18 students' images with metadata for face recognition and classification research. Published on Hugging Face.",
    technologies: ["Python", "Hugging Face Datasets", "Computer Vision"],
    // github: "https://github.com/BasitAli164", // 👈 hata diya (koi code nahi)
    demo: "https://huggingface.co/datasets/BasitAliii/student_face_dataset",
    accent: "emerald-accent",
  },
  {
    id: "sdlc-dataset",
    number: "10",
    title: "SDLC Scenario QA Dataset",
    subtitle: "Software Engineering Q&A Dataset",
    category: "Dataset",
    categoryColor: "primary",
    featured: false,
    status: "Live",
    year: "2026",
    isFYP: false,
    problem:
      "Lack of structured QA datasets for software development lifecycle education.",
    contribution:
      "Created a scenario-based question-answer dataset for SDLC concepts.",
    description:
      "A question-answer dataset covering Software Development Life Cycle scenarios. Published on Hugging Face.",
    technologies: ["Python", "Hugging Face Datasets", "NLP"],
    // github: "https://github.com/BasitAli164", // 👈 hata diya (koi code nahi)
    demo: "https://huggingface.co/datasets/BasitAliii/sdlc-scenario-based-qa-dataset",
    accent: "primary",
  },
  {
    id: "snooker-frontend",
    number: "11",
    title: "Snooker Web Game",
    subtitle: "Browser-Based Snooker Game",
    category: "Web App",
    categoryColor: "primary",
    featured: false,
    status: "Live",
    year: "2025",
    isFYP: false,
    problem:
      "Building an interactive physics-based game in the browser.",
    contribution:
      "Built a snooker game with physics simulation and interactive controls.",
    description:
      "A browser-based snooker game with realistic physics, built for learning game development and physics simulation.",
    technologies: ["JavaScript", "HTML5", "CSS3", "Physics Simulation"],
    github: "https://github.com/BasitAli164/snookerFrontendProject",
    demo: "https://snooker-frontend-project.vercel.app",
    accent: "primary",
  },
  {
    id: "tourism-dashboard",
    number: "12",
    title: "Tourism Dashboard",
    subtitle: "Tourism Analytics & Insights",
    category: "Web App",
    categoryColor: "emerald-accent",
    featured: false,
    status: "Live",
    year: "2025",
    isFYP: false,
    problem:
      "Visualizing tourism data for better insights and decision-making.",
    contribution:
      "Built a tourism analytics dashboard with interactive visualizations.",
    description:
      "An analytics dashboard for tourism data — showcasing visualizations, trends, and insights for the tourism sector.",
    technologies: ["JavaScript", "Data Visualization", "REST APIs"],
    github: "https://github.com/BasitAli164/tourism-dashboard",
    demo: "https://tourism-dashboard-vkvq.vercel.app",
    accent: "emerald-accent",
  },
    {
    id: "bug-finder-fixer",
    number: "05",
    title: "Bug Finder & Fixer",
    subtitle: "AI-Powered Code Analysis & Auto-Fix Platform",
    category: "Hackathon",
    categoryColor: "emerald-accent",
    featured: true,
    status: "Completed",
    year: "2025",
    isFYP: false,
    problem:
      "Developers spend 40–50% of their time debugging. Small issues like hardcoded passwords, unsafe eval, and SQL injection risks waste hours and are easy to miss. Beginners often copy-paste fixes from Stack Overflow without understanding them.",
    contribution:
      "Worked on documentation and presentation — prepared the project PPT, wrote the documentation, and coordinated with the team to present the final submission at IBM Bob Hackathon (organized by IBM and lablab.ai). Did not work on the code itself.",
    description:
      "AI-powered full-stack application that analyzes code in any programming language — detecting bugs, security issues, and bad practices, then generating improved code with one-click fixes and plain-language explanations. Built with FastAPI + React and powered by IBM watsonx Granite 20B Code model.",
    technologies: ["FastAPI", "React", "IBM watsonx", "Granite 20B Code", "Python", "Swagger UI"],
    github: "https://github.com/Swaggerlish/bugfinderfixer",        // 👈 apna link
    demo: "https://bugfinderfixer.vercel.app/",            // 👈 apna link
    certificate: "https://drive.google.com/file/d/1cPW8-_SgXFyQmEYmyfCweJZCpHcgh-BE/view?usp=sharing", // 👈 apna link
    accent: "emerald-accent",
  },
    {
    id: "ares-marswalk",
    number: "06",
    title: "ARES – MarsWalk Navigation System",
    subtitle: "NASA Space Apps Challenge 2026 — Interplanetary Survival Guide: Martian Map",
    category: "Hackathon",
    categoryColor: "primary",
    featured: true,
    status: "Completed",
    year: "2026",
    isFYP: false,
    problem:
      "Future Mars astronauts need a way to navigate unfamiliar terrain, plan safe routes, and identify scientifically valuable locations using fragmented NASA data. The challenge was to build a layered, integrated view of a Martian location or route that helps a human explorer plan and carry out a successful Marswalk.",
    contribution:
      "Worked as a Developer on the ARES team. Contributed to core application functionality, route planning logic (FAST & SAFE routes), terrain analysis features, and AI-powered mission-context integration for the assistant. Collaborated with an international team across Australia, Pakistan, and Indonesia to deliver the working platform within the 48-hour hackathon window.",
    description:
      "ARES is a Mars surface navigation and mission-planning platform built for the NASA Space Apps Challenge 2026. It features FAST & SAFE route planning, terrain analysis, EVA estimations, round-trip mission planning, and an AI-powered assistant. Built with NASA open data to help future explorers navigate the Martian surface safely and efficiently.",
    technologies: ["JavaScript", "Generative AI", "Web Development", "NASA Open Data"],
    github: "https://github.com/BasitAli164/ares-marswalk-navigation",
    demo: "https://ares-marswalk-navigation.vercel.app/", // aapki post mein lnkd.in/dqMnvF9V diya tha
    certificate: "https://drive.google.com/file/d/1jBaBEEk6ICpzfOVSsIhJ3H3qA-5bNSbV/view?usp=sharing",
    accent: "primary",
  },
    {
    id: "ai-text-summarizer",
    number: "13",
    title: "AI Text Summarizer",
    subtitle: "Streamlit + Groq API Text Summarization Web App",
    category: "Generative AI",
    categoryColor: "emerald-accent",
    featured: false,
    status: "Live",
    year: "2026",
    isFYP: false,
    problem:
      "Reading and condensing long documents (PDF, DOCX, TXT) is time-consuming. Manually extracting key points from large texts, especially those exceeding model context limits, leads to missed information and inconsistent summaries.",
    contribution:
      "Built this live application for junior Computer Science students at the Department of Computer Science, University of Baltistan, under the supervision of the Head of Department, while teaching Generative AI. Designed the chunk-based summarization pipeline, Groq API integration, multi-format document extraction (PDF/DOCX/TXT), and the Streamlit interface.",
    description:
      "An AI-powered text summarization web app built with Streamlit and Groq API. Users can paste text or upload PDF, DOCX, and TXT documents. Long texts are automatically split into ~12,000-character chunks, each summarized individually, then combined into one coherent final summary using the openai/gpt-oss-20b model. Supports progress tracking and downloading the summary as a TXT file.",
    technologies: ["Python", "Streamlit", "Groq API", "GPT-OSS-20B", "PyPDF2", "python-docx"],
    github: "https://github.com/BasitAli164/ai-summarizer", 
    demo: "https://ai-summarizer-uobs.streamlit.app/", 
    accent: "emerald-accent",
  },
    {
    id: "image-mathematical-lab",
    number: "14",
    title: "Image Mathematical Lab",
    subtitle: "Interactive Linear Algebra & Image Processing Educational Tool",
    category: "Generative AI",
    categoryColor: "primary",
    featured: false,
    status: "Live",
    year: "2026",
    isFYP: false,
    problem:
      "Mathematics students learn Linear Algebra and image processing concepts theoretically but lack an interactive, transparent tool to see how matrices, eigenvalues, SVD, convolution, and transformations actually operate on real images at the pixel level — without hidden AI black boxes.",
    contribution:
      "Built this live application for 6th semester Mathematics students at the Department of Computer Science, University of Baltistan, as their semester project. Designed and implemented the full mathematical workspace: matrix operations, enhancement, noise reduction, edge detection, PCA, SVD compression, feature extraction, and report generation — all using deterministic NumPy/SciPy/OpenCV algorithms. Integrated a Groq API (LLaMA-3) explainer to translate mathematical results into plain language without hallucinating data. Wrote 240+ automated pytest cases to verify mathematical correctness.",
    description:
      "An educational Streamlit web application that demonstrates Linear Algebra and mathematical image-processing algorithms on digital images. Features a three-level mathematical workspace (formula → step-by-step derivation → pixel-level inspection), nine modules covering matrix exploration, enhancement, noise reduction, edge detection, PCA, SVD compression, feature analysis, and reports (MSE, PSNR, SSIM). Every operation records the actual formula and derivation — no pre-trained AI models are used for image processing. An optional AI explainer (Groq LLaMA-3) provides 6-point plain-language explanations for each operation.",
    technologies: ["Python", "Streamlit", "NumPy", "SciPy", "OpenCV", "Groq API", "LLaMA-3"],
    github: "https://github.com/BasitAli164/Image-Mathematical-Lab",
    demo: "https://mathvisionlab.streamlit.app/",
    accent: "primary",
  },
];

export const PROJECT_CATEGORIES = [
  "All",
  "Hackathon",
  "Generative AI",
  "Web App",
  "Dataset",
];