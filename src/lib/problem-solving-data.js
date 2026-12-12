/**
 * Problem Solving Data
 */

export const PROBLEM_STATS = [
  {
    label: "Problems Solved",
    value: "10+",
    verified: true,
    accent: "primary",
  },
  {
    label: "Competitions",
    value: "7+",
    verified: true,
    accent: "primary",
  },
  {
    label: "Contests Entered",
    value: "5+",
    verified: false,
    accent: "emerald-accent",
  },
];

export const PROBLEM_ACTIVITIES = [
  {
    id: "hackerrank",
    number: "01",
    platform: "HackerRank",
    type: "Challenge",
    title: "HackerRank Orchestrate",
    description:
      "Active participation in multiple HackerRank challenges 2026, competitions and solve or build project according to the given problem statement and submitted successfully then achieved certificate.",
    stats: [
      { label: "Event", value: "Orchestrate" },
      { label: "Type", value: "Global" },
      { label: "Status", value: "Participated" },
    ],
    certificate: "https://drive.google.com/file/d/1GmNVpCiP0FuRw_gTDo76G2w7jotY7fdr/view?usp=sharing", // 👈 Google Drive link
    verified: true,
    accent: "primary",
  },
  {
    id: "cs50-puzzle",
    number: "02",
    platform: "CS50 (Harvard)",
    type: "Puzzle Day",
    title: "CS50x Puzzle Day 2026",
    description:
      "Participated in CS50x Puzzle Day — a global event featuring logic puzzles and computational thinking challenges.",
    stats: [
      { label: "Event", value: "Puzzle 2026" },
      { label: "Type", value: "Global" },
      { label: "Status", value: "Participated" },
    ],
    certificate: "https://drive.google.com/file/d/1e8J4nbgbeeP3iT9EcwGqDKljMMSo6yJF/view?usp=sharing", // 👈 Google Drive link
    verified: true,
    accent: "emerald-accent",
  },
  {
    id: "MIT",
    number: "03",
    platform: "MIT University",
    type: "Contest Day",
    title: "M(IT)^2 - The MIT Informatics Tournament",
    description:
      "Participation in M(IT)^2 - The MIT Informatics Tournament coding challenges organized by Club of the Massachusetts Institute of Technology, a student-run organization composed of current MIT students. Successfully qualified Round 1 of the competition.",
    stats: [
      { label: "Events", value: "M(IT)^2" },
      { label: "Type", value: "Global" },
      { label: "Status", value: "Qualified R1" }, // 👈 certificate ki jagah status
    ],
    profileUrl: null,
    // certificate: nahi hai — MIT ka certificate nahi mila
    verified: true,
    accent: "primary",
  },
  {
    id: "CALICO",
    number: "04",
    platform: "UC Berkeley",
    type: "Contest",
    title: "CALICO Contest Spring/Fall 2026",
    description:
      "Participation in the California Informatics Competition (CALICO) coding contest Spring/Fall 2026 organized by students at the University of California, Berkeley.",
    stats: [
      { label: "Events", value: "CALICO" },
      { label: "Type", value: "Global" },
      { label: "Status", value: "Participated" },
    ],
    certificate: "https://drive.google.com/file/d/1SG2UuF-fFovhSpHTOQn8QSowViUk4x9H/view?usp=sharing", // 👈 Google Drive link
    profileUrl: null,
    verified: true,
    accent: "primary",
  },
  {
    id: "NASA",
    number: "05",
    platform: "NASA",
    type: "Challenge",
    title: "NASA Space Apps Challenge 2026",
    description:
      "Participation in NASA Space Apps Challenge 2026 with an international team, organized by National Aeronautics and Space Administration in November 14–15.",
    stats: [
      { label: "Events", value: "NASA" },
      { label: "Type", value: "Global" },
      { label: "Status", value: "Participated" },
    ],
    certificate: "https://drive.google.com/file/d/1jBaBEEk6ICpzfOVSsIhJ3H3qA-5bNSbV/view?usp=sharing", // 👈 Google Drive link
    profileUrl: null,
    verified: true,
    accent: "primary",
  },
  {
    id: "hec-genai-hackathon", // 👈 NAYA ENTRY
    number: "06",
    platform: "HEC / Pak Angels",
    type: "Hackathon",
    title: "HEC Generative AI Training & National Hackathon",
    description:
      "Completed the HEC Generative AI training program and participated in the national hackathon organized by Pak Angels, building an AI-powered application as part of the cohort. Received certificate for successful participation and project submission.",
    stats: [
      { label: "Event", value: "Gen AI Hackathon" },
      { label: "Type", value: "National" },
      { label: "Status", value: "Participated" },
    ],
    certificate: "https://drive.google.com/file/d/1WMnH-WD1lry486MWEL7YVduiqv2gMMbs/view?usp=sharing", // 👈 Google Drive link
    verified: true,
    accent: "emerald-accent",
  },
  
];

export const PROBLEM_LANGUAGES = [
  { name: "JavaScript", level: "Primary", accent: "primary" },
  { name: "Python", level: "Secondary", accent: "emerald-accent" },
  { name: "C++", level: "Familiar", accent: "emerald-accent" },
];