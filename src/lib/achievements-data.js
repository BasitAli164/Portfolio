/**
 * Achievements, Certifications & Leadership Data
 *
 * IMPORTANT:
 * - Do NOT mark nomination as award
 * - Do NOT mark attendance as certification
 * - Distinguish achievement vs recognition vs participation
 *
 * evidence: Google Drive / Google Photos link to certificate or proof image
 */

export const ACHIEVEMENT_CATEGORIES = {
  academic: { label: "Academic", accent: "primary" },
  scholarship: { label: "Scholarships", accent: "emerald-accent" },
  certification: { label: "Certifications", accent: "primary" },
  recognition: { label: "Recognition", accent: "emerald-accent" },
  leadership: { label: "Leadership", accent: "primary" },
  community: { label: "Community", accent: "emerald-accent" },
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
    evidence: "YAHAN_PEF_SCHOLARSHIP_PROOF_LINK_DAALEIN",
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
    evidence: "YAHAN_PM_LAPTOP_PROOF_LINK_DAALEIN",
    verified: true,
    accent: "primary",
  },
  {
    id: "nsct",
    number: "03",
    category: "certification",
    title: "National Skill Competency Test (NSCT)",
    issuer: "Higher Education Commission",
    year: "April 4, 2026",
    type: "Competency Test",
    description:
      "Participated in the first-ever National Skill Competency Test organized by HEC across Pakistan. Secured top position at the university and achieved 82.7 percentile globally.",
    evidence: "YAHAN_NSCT_CERTIFICATE_LINK_DAALEIN",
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
    evidence: "YAHAN_AIEYS_CERTIFICATE_LINK_DAALEIN",
    verified: true,
    accent: "emerald-accent",
  },
  {
    id: "workshop-1",
    number: "05",
    category: "certification",
    title: "Workshop Certificate — [Workshop Name]",
    issuer: "[Organizer]",
    year: "[Year]",
    type: "Workshop",
    description:
      "Successfully completed a two-day workshop and received a certificate of participation.",
    evidence: "YAHAN_WORKSHOP1_CERTIFICATE_LINK_DAALEIN",
    verified: true,
    accent: "primary",
  },
  {
    id: "workshop-2",
    number: "06",
    category: "certification",
    title: "Workshop Certificate — [Workshop Name]",
    issuer: "[Organizer]",
    year: "[Year]",
    type: "Workshop",
    description:
      "Successfully completed a two-day workshop and received a certificate of participation.",
    evidence: "YAHAN_WORKSHOP2_CERTIFICATE_LINK_DAALEIN",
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
    period: "2023 – Present",
    type: "Leadership",
    description:
      "Served as Vice President of Basirat Welfare Organization, contributing to community service initiatives and organizational leadership.",
    achievements: [],
    evidence: "YAHAN_BASIRAT_PROOF_LINK_DAALEIN",
    verified: true,
    accent: "emerald-accent",
  },
  {
    id: "uobs-computing",
    number: "02",
    role: "Deputy General Secretary",
    organization: "UOBS Computing Society",
    period: "2026 Cabinet",
    type: "Leadership",
    description:
      "Active participation in the University of Baltistan Computing Society — supporting events, peer learning, and technical community initiatives.",
    achievements: [],
    evidence: "YAHAN_COMPUTING_SOCIETY_PROOF_LINK_DAALEIN",
    verified: true,
    accent: "primary",
  },
  {
    id: "uobs-sport",
    number: "03",
    role: "Cricket Player",
    organization: "Department of Computer Science",
    period: "Sport Gala 2026",
    type: "Membership",
    description:
      "Active participation in the University of Baltistan Sports Week, representing the Department of Computer Science cricket team as a batsman.",
    achievements: [],
    evidence: "YAHAN_SPORT_PROOF_LINK_DAALEIN",
    verified: true,
    accent: "primary",
  },
];