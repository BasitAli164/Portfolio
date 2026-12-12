/**
 * Achievements, Certifications & Leadership Data
 * 
 * Fields marked [ADD IN ADMIN] MUST be confirmed.
 * 
 * IMPORTANT: 
 * - Do NOT mark nomination as award
 * - Do NOT mark attendance as certification
 * - Distinguish achievement vs recognition vs participation
 */

export const ACHIEVEMENT_CATEGORIES = {
  academic: {
    label: "Academic",
    accent: "primary",
  },
  scholarship: {
    label: "Scholarships",
    accent: "emerald-accent",
  },
  certification: {
    label: "Certifications",
    accent: "primary",
  },
  recognition: {
    label: "Recognition",
    accent: "emerald-accent",
  },
  leadership: {
    label: "Leadership",
    accent: "primary",
  },
  community: {
    label: "Community",
    accent: "emerald-accent",
  },
};

export const ACHIEVEMENTS = [
  {
    id: "pef-scholarship",
    number: "01",
    category: "scholarship",
    title: "PEF Merit-Based Scholarship",
    issuer: "Professional Education Foundation",
    year: "2023 to 2027",
    type: "Scholarship",
    description:
      "Awarded a merit-based scholarship in recognition of academic performance.",
    evidence: null,
    verified: true,
    accent: "emerald-accent",
  },
  {
    id: "pm-laptop",
    number: "02",
    category: "recognition",
    title: "PM Youth Laptop Scheme 2025",
    issuer: "Government of Pakistan",
    year: "2025",
    type: "Recognition",
    description:
      "Selected for the Prime Minister's Youth Laptop Scheme in recognition of academic merit.",
    evidence: null,
    verified: true,
    accent: "primary",
  },
  {
    id: "nsct",
    number: "03",
    category: "certification",
    title: "National Skill Competency Test",
    issuer: "Higher Education Commission",
    year: "April 4, 2026",
    type: "Competency Test",
    description:
      "Participated in the national skill competency test organized by HEC. Result: 82.7 Percentile.",
    evidence: "Certificate",
    verified: true,
    accent: "primary",
  },
  {
    id: "aieys-summer",
    number: "04",
    category: "recognition",
    title: "AIEYS IDS Summer School 2026",
    issuer: "AIEYS",
    year: "2026",
    type: "Selection / Attendance",
    description:
      "Selected to attend the AIEYS IDS Summer School — a specialized program for AI-focused students.",
    evidence: null,
    verified: true,
    accent: "emerald-accent",
  },
];

export const LEADERSHIP = [
  {
    id: "basirat-vp",
    number: "01",
    role: "Vice President",
    organization: "Basirat Welfare Organization, Skardu",
    period: "2023-current",
    type: "Leadership",
    description:
      "Served as Vice President of Basirat Welfare Organization, contributing to community service initiatives and organizational leadership.",
    achievements: [],
    verified: true,
    accent: "emerald-accent",
  },
  {
    id: "uobs-computing",
    number: "02",
    role: "Dupty General Sectary",
    organization: "UOBS Computing Society",
    period: "2026 cabinate",
    type: "Leadership",
    description:
      "Active participation in the University of Baltistan Computing Society — supporting events, peer learning, and technical community initiatives.",
    achievements: [],
    verified: true,
    accent: "primary",
  },
  {
    id: "uobs-sport",
    number: "03",
    role: "Circket Player",
    organization: "Department of Computer Science",
    period: "Sport Gala 2026",
    type: "Membership",
    description:
      "Active participation in the University of Baltistan Sport week and played circket from department of Computer Science as a bestment.",
    achievements: [],
    verified: true,
    accent: "primary",
  },
];