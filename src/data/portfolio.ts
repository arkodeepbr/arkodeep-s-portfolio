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
  profileImage: "/profile.png",
  showProfilePhoto: true,
};

export const about =
  "Computer Science & Data Science undergraduate at RV College of Engineering with hands-on experience across hackathons, IoT projects, computer vision and full-stack AI apps. Winner of Hack4Soc 3.0 (IEEE) for building a privacy-first, edge-based fitness application, and builder of an AI business assistant for merchants at the Paytm AI Hackathon. Active member of Studio Zero and the Rotaract Club of RVCE, with hackathon and coding-competition credentials from IIT Madras, IISc Bangalore, NITK Surathkal and The Economic Times.";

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
  problem?: string;
  solution?: string;
  implementation?: string[];
  tech?: string[];
  liveUrl?: string;
  results?: string[];
  diagram?: string;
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
    repo: "https://github.com/arkodeepbr/Fit-sense-ai",
    problem: "Fitness checking that works without sending camera video to a server.",
    solution:
      "An Android app that uses the camera and on-device ML pose estimation to suggest fitness moves.",
    implementation: [
      "Camera input feeds an on-device pose model.",
      "Quantized inference keeps processing on low-power hardware.",
      "The app turns pose output into move suggestions and calorie estimates.",
    ],
    tech: ["Android", "Java", "C++", "Qualcomm QAIRT", "YOLO-NAS-SSD", "HRNet"],
    results: ["1st Prize, ₹20,000"],
    diagram: "fitness",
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
    problem:
      "Merchant operations need clear sales, inventory, settlement and dues answers in one place.",
    solution:
      "An AI assistant for merchants with bilingual voice support and approval-based workflows.",
    implementation: [
      "Tenant-scoped FastAPI and PostgreSQL data model.",
      "Exact sales and dues answers are computed from merchant data.",
      "Open-ended questions route to an LLM with approval gates for actions.",
    ],
    tech: ["Expo / React Native", "FastAPI", "PostgreSQL", "Ollama", "Qwen", "Docker Compose"],
    diagram: "merchant",
    tags: ["Expo / React Native", "FastAPI", "PostgreSQL", "LLM"],
    points: [
      "Built an Android merchant operations app (Expo / React Native) with a FastAPI backend, PostgreSQL and tenant-scoped data, covering sales summaries, inventory, settlements and customer dues.",
      "Added a bilingual (English and Hindi) voice assistant: exact sales and dues answers are computed from the merchant database, while open-ended questions use an LLM (Ollama locally, Qwen on Cloudflare Workers AI when hosted).",
      "Implemented approval-based workflows for supplier purchase orders and campaign drafts, with Docker Compose setup, Alembic migrations and an OpenAPI contract.",
    ],
  },
  {
    id: "mpuf",
    title: "MPUF – Multipurpose User-Friendly Device",
    event: "Experiential Learning",
    date: "Jan 2026",
    summary: "Experiential Learning project focused on environmental monitoring.",
    repo: "https://github.com/arkodeepbr/EVERGREEN",
    tags: ["IoT", "Sensors", "Dashboard"],
    points: [
      "Designed a device to measure air quality and water quality parameters for pollution monitoring.",
      "Built a live sensor dashboard tracking temperature, humidity, AQI, turbidity, pH and TDS in real time.",
      "Gained hands-on experience in sensor integration, data monitoring and analysis.",
    ],
  },
  {
    id: "loom-vision",
    title: "LoomVision AI",
    event: "Independent Computer Vision Project",
    date: "2026",
    summary:
      "Real-time fabric defect detection for handloom workers using mobile vision and cloud AI.",
    repo: "https://github.com/arkodeepbr/LoomVision-",
    tags: ["PyTorch", "OpenCV", "Flask", "WebSockets"],
    points: [
      "Built a Dynamic PatchCore anomaly detector with ResNet-18 features to learn normal fabric textures without labelled defect images.",
      "Combined OpenCV heuristics with temporal sequence debouncing to classify stains, loose weaves and broken threads while suppressing wrinkles, shadows and embroidery.",
      "Created a mobile-first split-cloud system with live camera streaming, defect logs, analytics and WhatsApp alerts through Twilio.",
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
  working: ["Web Development", "CAD", "Project Management", "Analytical Skills", "Communication"],
  usedInProjects: [
    "Android · Fit-sense-ai",
    "Computer vision · Fit-sense-ai / LoomVision",
    "Flask · LoomVision",
    "PostgreSQL · Paytm AI",
    "IoT sensors · EVERGREEN",
    "LLM agents · Paytm AI",
  ],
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
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export type SlideId = (typeof slides)[number]["id"];

/** Safe lookup: out-of-range indexes fall back to the first slide. */
export const slideAt = (index: number) => slides[index] ?? slides[0];
