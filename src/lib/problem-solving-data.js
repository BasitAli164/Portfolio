/**
 * Problem Solving Data
 * 
 * Fields marked [ADD IN ADMIN] or with verified: false 
 * MUST be confirmed before publishing.
 * 
 * IMPORTANT: only publish VERIFIED statistics.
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
      { label: "Type", value: "Golbal" },
      { label: "Status", value: "Participated" },
    ],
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
      "Participation in M(IT)^2 - The MIT Informatics Tournament coding challenges organized by Club of the Massachusetts Institute of Technology , a student-run organization composed of current MIT students.",
    stats: [
      { label: "Events", value: "M(IT)^2" },
      { label: "Type", value: "Global" },
      { label: "Status", value: "Participated" },
    ],
    profileUrl: null,
    verified: true,
    accent: "primary",
  },
  {
    id: "CALICO",
    number: "04",
    platform: "UC Barkely",
    type: "Contest ",
    title: "CALICO Contest Spring/Fall 2026",
    description:
      "Participation in the California Informatics Competition (CALICO) coding contest Spring/Fall 2026 organized by students at the University of California, Berkeley.",
    stats: [
      { label: "Events", value: "CALICO " },
      { label: "Type", value: "Global" },
      { label: "Status", value: "Participated" },
    ],
    profileUrl: null,
    verified: true,
    accent: "primary",
  },
 
  {
    id: "NASA",
    number: "05",
    platform: "NASA",
    type: "Challenge",
    title: "NASA App Challenge 2026",
    description:
      "Participation in NASA App Challenge 2026 with global team 2026 organized by National Aeronautics and Space Administration in November 14-15.",
    stats: [
      { label: "Events", value: "NASA " },
      { label: "Type", value: "Global" },
      { label: "Status", value: "Participated" },
    ],
    profileUrl: null,
    verified: true,
    accent: "primary",
  },
  {
    id: "hackathon",
    number: "06",
    platform: "LabLab.ai",
    type: "Hackathon",
    title: "Hackathons",
    description:
      "Participation in multiple national and international hackathon with national and international team in 2026 organized by HEC and Internation companies like fortyGuard,IBM,AI Factory ",
    stats: [
      { label: "Events", value: "Hackathon " },
      { label: "Type", value: "Global" },
      { label: "Status", value: "Participated" },
    ],
    profileUrl: null,
    verified: true,
    accent: "primary",
  },
];

export const PROBLEM_LANGUAGES = [
  { name: "JavaScript", level: "Primary", accent: "primary" },
  { name: "Python", level: "Secondary", accent: "emerald-accent" },
  { name: "C++", level: "Familiar", accent: "emerald-accent" },
 
];