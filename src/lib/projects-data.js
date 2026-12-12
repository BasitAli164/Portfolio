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
    id: "hackerrank-orchestrate",
    number: "05",
    title: "AI Support Triage Agent",
    subtitle: "HackerRank Orchestrate — 24-Hour AI Agent Hackathon",
    category: "Hackathon",
    categoryColor: "primary",
    featured: true,
    status: "Completed",
    year: "2026",
    isFYP: false,
    problem:
      "Support teams need to triage tickets quickly and safely. The challenge was to build an AI agent in 24 hours that classifies tickets, assesses urgency, decides whether to reply or escalate, and handles high-risk cases (fraud, identity theft, security vulnerabilities) without hallucinating.",
    contribution:
      "Built a RAG (Retrieval-Augmented Generation) support triage agent from scratch under 24-hour time pressure. Implemented FAISS vector store with all-MiniLM-L6-v2 sentence-transformers for semantic search across 7,122 documentation chunks from HackerRank, Claude, and Visa. Added a risk detection system to flag high-priority tickets and clear escalation logic for sensitive cases. Powered by Groq's Llama 3.3 70B for low-latency inference. Completed a 30-minute voice-based AI judge interview defending the RAG architecture, retrieval strategy, hallucination prevention, and speed/accuracy trade-offs. Ranked 1231st globally out of 12,885 participants from 48 countries. Received Certificate of Excellence.",
    description:
      "Solo 24-hour hackathon project for HackerRank Orchestrate (May 2026). Built an end-to-end AI support triage agent using RAG: semantic retrieval over 7,122 documentation chunks via FAISS and sentence-transformers, risk-aware escalation for fraud/security tickets, and structured CSV output submitted before deadline. Evaluated on code quality, output accuracy, AI chat transcript, and a live AI judge interview.",
    technologies: ["Python", "pandas", "sentence-transformers", "FAISS", "Groq API", "Llama 3.3 70B"],
    github: "YAHAN_GITHUB_REPO_LINK_DAALEIN",
    demo: "YAHAN_LIVE_DEMO_LINK_DAALEIN", // agar live demo nahi hai to yeh line hata dein
    certificate: "https://drive.google.com/file/d/1GmNVpCiP0FuRw_gTDo76G2w7jotY7fdr/view?usp=sharing",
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