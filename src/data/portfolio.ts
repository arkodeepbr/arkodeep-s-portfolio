/**
 * All portfolio content lives here.
 * Edit this file to update any text on the site — every slide reads from it.
 * Source of truth: Arkodeep Banerjee's resume (public/resume.pdf).
 */

export const profile = {
  name: "Arkodeep Banerjee",
  firstName: "Arkodeep",
  lastName: "Banerjee",
  role: "Computer Science & Data Science Undergraduate",
  /** The first part (the city) is highlighted in the hero. */
  location: "Bengaluru, Karnataka, India",
  email: "arkodeepbr10260@gmail.com",
  links: {
    github: "https://github.com/arkodeepbr",
    linkedin: "https://linkedin.com/in/arkodeep-banerjee",
  },
  resumeUrl: "/resume.pdf",
  /** Drop a photo at public/profile.jpg. Nothing is shown until it loads. */
  profileImage: "/profile.jpg",
  showProfilePhoto: true,
  /** Transparent cut-out used only by the home hero (public/profile-hero.webp). */
  heroImage: "/profile-hero.webp",
};

export const about =
  "Computer Science & Data Science undergraduate at RV College of Engineering with hands-on experience across hackathons, IoT projects, computer vision and full-stack AI apps. Winner of Hack4Soc 3.0 (IEEE) for building a privacy-first, edge-based fitness application, and builder of an AI business assistant for merchants at the Paytm AI Hackathon. Senior Associate at the RVCE ACM Student Chapter and active member of Studio Zero and the Rotaract Club of RVCE, with hackathon and coding-competition credentials from IIT Madras, IISc Bangalore, NITK Surathkal and The Economic Times.";

/** Short highlights pulled from the About paragraph, shown as chips. */
export const aboutHighlights = [
  "Hackathons",
  "IoT projects",
  "Computer vision",
  "Full-stack AI apps",
];

export type Education = {
  school: string;
  detail: string;
  period: string;
};

export const education: Education[] = [
  {
    school: "RV College of Engineering",
    detail: "B.E., Computer Science & Data Science",
    period: "Jul 2025 – Sep 2029",
  },
  {
    school: "Don Bosco Academy, Patna",
    detail: "Class X — Grade: 95.6%",
    period: "Mar 2011 – Apr 2022",
  },
];

export type Experience = {
  role: string;
  org: string;
  note?: string;
  period: string;
};

export const experience: Experience[] = [
  {
    role: "Senior Associate",
    org: "RVCE ACM Student Chapter",
    period: "Nov 2026 – Present",
  },
  {
    role: "Senior Executive",
    org: "RVCE ACM Student Chapter",
    period: "Nov 2026 – Present",
  },
  {
    role: "Web Developer",
    org: "RVCE ACM Student Chapter",
    period: "Nov 2026 – Present",
  },
  {
    role: "Member",
    org: "Studio Zero",
    note: "formerly Carv Access",
    period: "Nov 2025 – Present",
  },
  {
    role: "Member",
    org: "Rotaract Club of RVCE",
    period: "Nov 2025 – Present",
  },
];

export type Project = {
  id: string;
  title: string;
  event: string;
  date: string;
  summary: string;
  award?: string;
  featured?: boolean;
  repo?: string;
  tags: string[];
  points: string[];
};

/** Featured project first. */
export const projects: Project[] = [
  {
    id: "hack4soc",
    title: "Edge-First Fitness Check App",
    event: "Hack4Soc 3.0 (IEEE)",
    date: "Jun 2026",
    summary: "Real-time bicep-curl form detector and calorie estimator, running fully on-device.",
    award: "1st Prize (₹20,000) in a 24-hour overnight hackathon powered by Qualcomm",
    featured: true,
    tags: ["On-device CV", "Quantization", "Privacy-first"],
    points: [
      "Built a real-time bicep-curl form detector and calorie estimator running fully on-device.",
      "Applied on-device computer vision, model quantization and energy-efficient inference for low-power hardware.",
      "Designed with a privacy-first approach: no data is sent to the cloud.",
    ],
  },
  {
    id: "paytm",
    title: "AI Business Partner for Merchants",
    event: "Paytm AI Hackathon",
    date: "Oct 2026",
    summary:
      "AI business assistant for merchants — Expo / React Native app, FastAPI backend and an English & Hindi voice assistant.",
    repo: "https://github.com/arkodeepbr/ai-business-partner-for-merchants",
    tags: ["Expo / React Native", "FastAPI", "PostgreSQL", "LLM"],
    points: [
      "Built an Android merchant operations app (Expo / React Native) with a FastAPI backend, PostgreSQL and tenant-scoped data, covering sales summaries, inventory, settlements and customer dues.",
      "Added a bilingual (English and Hindi) voice assistant: exact sales and dues answers are computed from the merchant database, while open-ended questions use an LLM (Ollama locally, Qwen on Cloudflare Workers AI when hosted).",
      "Implemented approval-based workflows for supplier purchase orders and campaign drafts, with Docker Compose setup, Alembic migrations and an OpenAPI contract.",
    ],
  },
  {
    id: "loomvision",
    title: "LoomVision AI",
    event: "[EVENT NAME, e.g. final-year project / hackathon]",
    date: "[MON YYYY]",
    summary: "Real-time fabric defect detection from a mobile camera using deep learning and computer vision.",
    award: "Shortlisted for IPMV Conference 2027, Tokyo, Japan",
    repo: "https://github.com/arkodeepbr/loomvision-",
    tags: ["PyTorch", "PatchCore", "OpenCV", "Flask-SocketIO", "Twilio"],
    points: [
      "Built a real-time system that streams live fabric images from a mobile phone to a cloud AI engine and detects broken threads, loose weaves and stains.",
      "Implemented Dynamic PatchCore anomaly detection on a pretrained ResNet-18 with a sliding memory bank, so it learns normal fabric without labelled defect images, and suppresses false positives from wrinkles, shadows and embroidery.",
      "Added temporal debouncing across frames and real-time WhatsApp alerts via Twilio, with a split Vercel frontend and Flask/Render backend.",
    ],
  },
];

export type Achievement = {
  title: string;
  result?: string;
  org: string;
  date: string;
};

export const achievements: Achievement[] = [
  { title: "IPMV Conference 2027", result: "Shortlisted (Tokyo, Japan)", org: "[ORGANISER]", date: "[MON YYYY]" },
  { title: "Hack4Soc 3.0", result: "1st Place", org: "IEEE", date: "Jun 2026" },
  {
    title: "ET AI Hackathon",
    result: "Semi-Finalist",
    org: "The Economic Times",
    date: "May 2026",
  },
  {
    title: "Lazarus Missions — Nuclear Winter",
    org: "NITK Surathkal Alumni Assoc.",
    date: "Mar 2026",
  },
  { title: "BITATHON", org: "SAS", date: "Mar 2026" },
  {
    title: "Revcoding",
    result: "Finalist",
    org: "Indian Institute of Science (IISc)",
    date: "Feb 2026",
  },
  { title: "Reverse X Coding Hackathon", org: "IIT Madras", date: "Jan 2026" },
];

export const skills = {
  programming: ["C++", "Python", "Java", "HTML/CSS", "MySQL"],
  other: ["Web Development", "CAD", "Project Management", "Analytical Skills", "Communication"],
};

export const languages = [
  { name: "Bengali", level: "Native" },
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Full Professional" },
];

/** Slide order + labels used by the dot navigation and the URL (?slide=…). */
export const slides = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "skills", label: "Skills & Languages" },
  { id: "contact", label: "Contact" },
] as const;

export type SlideId = (typeof slides)[number]["id"];

/** Safe lookup: out-of-range indexes fall back to the first slide. */
export const slideAt = (index: number) => slides[index] ?? slides[0];
