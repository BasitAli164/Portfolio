/**
 * Teaching & Mentoring Data
 * 
 * Fields marked [ADD IN ADMIN] MUST be confirmed before publishing.
 * 
 * IMPORTANT: dates, audience, and outcomes must be accurate.
 */

export const TEACHING_EXPERIENCES = [
  {
    id: "genai-training-uobs",
    number: "01",
    title: "Generative AI Training",
    subtitle: "University of Baltistan, Skardu",
    role: "Online Instructor / Trainer",
    audience: "CS students",
    date: "August 18-September 18, 2026",
    duration: "1 Month",
    location: "Skardu, Pakistan",
    status: "Completed",
    statusColor: "emerald-accent",
    description:
      "Delivered online, hands-on training on Generative AI fundamentals, practical AI tools, and real-world application development. Recorded and published training sessions on YouTube as a learning playlist, allowing students to revisit the lessons and learn at their own pace.",
    topics: [
      "Python for AI",
      "Large Language Models (LLMs)",
      "Prompt Engineering",
      "AI APIs (OpenAI, Hugging Face)",
      "AI Application Development",
      "Retrieval-Augmented Generation (RAG)",
      "Hands-on Projects",
    ],
    outcomes: [
      "Delivered structured online training sessions on Generative AI and its practical applications.",
      "Published recorded training sessions on YouTube for continued learning and revision.",
      "Provided hands-on exposure to AI tools, APIs, and building AI-powered applications.",
    ],
    youtube: "https://www.youtube.com/@Basit-e9h",
    verified: false,
    accent: "primary",
  },
  {
    id: "computing-society",
    number: "02",
    title: "Peer Learning & Study Support",
    subtitle: "Department of Computer Science UOBS",
    role: "Peer Mentor",
    audience: "Junior CS students",
    date: "March 2025",
    // duration: " Year",
    location: "Skardu, Pakistan",
    status: "Completed",
    statusColor: "emerald-accent",
    description:
      "Informal mentoring of junior students in core Computer Science topics, programming fundamentals, and project work.",
    topics: [
      "Programming Fundamentals",
      "Data Structures",
      "Project Guidance",
      "Career Advice",
      "Artificial Intelligence",
      "Generative AI"
    ],
    outcomes: [],
    verified: false,
    accent: "emerald-accent",
  },
];

export const TEACHING_TOPICS = [
  { icon: "python", label: "Python for AI", accent: "primary" },
  { icon: "brain", label: "LLMs", accent: "emerald-accent" },
  { icon: "sparkles", label: "Prompt Engineering", accent: "primary" },
  { icon: "api", label: "AI APIs", accent: "emerald-accent" },
  { icon: "rocket", label: "AI App Dev", accent: "primary" },
  { icon: "database", label: "RAG", accent: "emerald-accent" },
];

export const TEACHING_PHILOSOPHY = {
  quote:
    "Teaching is the fastest way to learn. Every explanation I give forces me to sharpen my own understanding — that's the real reward.",
  attribution: "Personal philosophy on teaching",
};