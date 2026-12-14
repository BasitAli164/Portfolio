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
    evidence: "https://drive.google.com/file/d/1QiU-a4bHqcfuzxddx9VJNT2CMNZ1QdAO/view?usp=sharing",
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
    evidence: "https://drive.google.com/file/d/16x26Tb3jDYiDqIfxZaDTwJakyIHimOTl/view?usp=sharing",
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
    evidence: "https://drive.google.com/file/d/1jwl8rVSV9bqtntmIJ8BygnxRS2gpq7La/view?usp=sharing",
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
    evidence: "https://drive.google.com/file/d/1i5P7caMLp8wUuYaME7mD2Y772axOrkzS/view?usp=sharing",
    verified: true,
    accent: "emerald-accent",
  },
  {
    id: "mern-6month-netbots",
    number: "05",
    category: "certification",
    title: "MERN Stack Development — 6-Month Course",
    issuer: "NetBots",
    year: "2024",
    type: "Certification",
    description:
      "Completed a 6-month MERN Stack development course at NetBots and received a certificate of completion.",
    evidence: "https://drive.google.com/file/d/1rQCmTtjYLeS05drEU-c5_5OAEky-Gc98/view?usp=sharing",
    verified: true,
    accent: "primary",
  },
  {
    id: "gb-hazza-3month",
    number: "06",
    category: "certification",
    title: "MERN Stack Course — GB Government & Hazza Institute of Technology",
    issuer: "Hazza Institute of Technology (GB Government Initiative), University of Baltistan",
    year: "2024",
    type: "Certification",
    description:
      "Completed a 3-month MERN Stack development course offered through a GB Government initiative in collaboration with Hazza Institute of Technology, hosted at the University of Baltistan. Received a certificate of completion.",
    evidence: "https://drive.google.com/file/d/1Cl1f8el_5OKnXbANEGsOBep6EHveiV3y/view?usp=sharing",
    verified: true,
    accent: "emerald-accent",
  },
  {
    id: "pef-interactive-training",
    number: "07",
    category: "certification",
    title: "PEF Interactive Training — Resume Writing & Interview Skills",
    issuer: "Professional Education Foundation",
    year: "June 19, 2025",
    type: "Training",
    description:
      "Completed a one-day interactive training session organized by PEF at the University of Baltistan. Covered resume writing, interview skills, confidence building, and leadership skills through practical activities and group sessions.",
    evidence: "https://drive.google.com/file/d/1sWIgAJbqa5PT1gMcpytJxSMZqHA5X6jX/view?usp=sharing",
    verified: true,
    accent: "primary",
  },
  {
    id: "coursera-research-paper",
    number: "08",
    category: "certification",
    title: "How to Write a Research Paper",
    issuer: "Coursera (The University of Faisalabad / HEC)",
    year: "September 11, 2026",
    type: "Course Certificate",
    description:
      "Successfully completed the online course 'How to Write a Research Paper', authorized by the Higher Education Commission, Pakistan, and offered through Coursera.",
    evidence: "https://drive.google.com/file/d/1AsQOQTKnvfDQyVDvrNyRv3quQBdSvIB9/view?usp=sharing",
    verified: true,
    accent: "emerald-accent",
  },
  {
    id: "hec-ieee-xplore",
    number: "09",
    category: "certification",
    title: "IEEE Xplore Resources Training",
    issuer: "Higher Education Commission (HEC) & IEEE",
    year: "2026",
    type: "Training / Attendance",
    description:
      "Attended a one-hour online training session conducted by HEC, titled 'Integrating IEEE Xplore Resources into Your Teaching'. The session was led by the Manager of Client Services for Asia at IEEE and focused on effectively utilizing IEEE Xplore resources.",
    evidence: "https://drive.google.com/file/d/1Yag7oWQdCGXvbae12AlWO9CTTBJZJQwv/view?usp=sharing",
    verified: true,
    accent: "primary",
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
    evidence: "https://drive.google.com/file/d/19Enqbs2CVb001x2qjYi0OzDlihKNhCN2/view?usp=sharing",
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
    evidence: "https://drive.google.com/file/d/13JCeci8DQyVZZrFfvPGdR0ZYTMh0X9KL/view?usp=sharing",
    verified: true,
    accent: "primary",
  },
  {
    id: "ccjpo-volunteer",
    number: "04",
    role: "Volunteer / Member",
    organization: "Career Counselling and Job Placement Office (CCJPO), University of Baltistan",
    period: "2026 – Present",
    type: "Volunteer",
    description:
      "Joined as a member in 2026 and worked voluntarily to support the CCJPO's initiatives. Received a Certificate of Appreciation for valuable contributions and dedicated volunteer services. The office operates in collaboration with the European Union, German Cooperation (GIZ), and NAVTTC.",
    achievements: [],
    evidence: "https://drive.google.com/file/d/1aYHqp-lC4g5PreGgFVGXj95G7FkoDKY5/view?usp=sharing",
    verified: true,
    accent: "emerald-accent",
  },
];