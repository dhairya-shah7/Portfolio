export interface RisoPalette {
  id: string;
  name: string;
  paper: string;
  ink: string;
  c1: string;
  c2: string;
  c3: string;
  c4: string;
}

export const RISO_PALETTES: RisoPalette[] = [
  {
    id: "bauhaus",
    name: "Electric Bauhaus",
    paper: "#f6f1e7",
    ink: "#121212",
    c1: "#ff3b1d",
    c2: "#1d4ed8",
    c3: "#fde047",
    c4: "#10b981",
  },
  {
    id: "riso-pop",
    name: "Fluorescent Zine",
    paper: "#fbf6f0",
    ink: "#181024",
    c1: "#ff2e93",
    c2: "#4f46e5",
    c3: "#ff8c00",
    c4: "#00c49a",
  },
  {
    id: "cobalt-zine",
    name: "Cobalt & Sunburst",
    paper: "#f4f6fb",
    ink: "#0f172a",
    c1: "#0047ff",
    c2: "#ff5a1f",
    c3: "#facc15",
    c4: "#06b6d4",
  },
  {
    id: "mint-press",
    name: "Mint & Crimson",
    paper: "#f2f7f4",
    ink: "#111815",
    c1: "#e11d48",
    c2: "#059669",
    c3: "#fb923c",
    c4: "#6366f1",
  },
];

export const PROFILE = {
  name: "Dhairya Vimal Shah",
  monogram: "DS",
  role: "AI & Software Developer",
  location: "Ahmedabad, India",
  email: "shahdhairya7806@gmail.com",
  phone: "+91 7574004001",
  github: "https://github.com/dhairya-shah7",
  linkedin: "https://www.linkedin.com/in/dhairya-shah-d7s8m6",
  education: "GLS University — B.Tech in Computer Science (AI/ML), 2028 · CGPA 8.3",
};

export interface StoryChapter {
  index: string;
  id: string;
  kicker: string;
  title: string;
  tagline: string;
  story: string;
  impact: string[];
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  shape: "thermal" | "campus" | "radar" | "waveform";
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    index: "01",
    id: "chapter-aethel",
    kicker: "MICROSOFT INTERNSHIP PROJECT",
    title: "AETHEL — Smart Energy Saver",
    tagline: "Helping computers run cooler and waste less electricity.",
    story:
      "Big servers use huge amounts of electricity and overheat fast. During my Microsoft internship project, I built AETHEL—a smart tool that watches computer heat and power use, then automatically shifts tasks so machines stay cool and cut down wasted energy.",
    impact: ["Cuts Wasted Power", "Prevents Overheating", "Live Energy Tracker"],
    stack: ["Python", "Docker", "Energy Tracking"],
    liveUrl: "https://aethel-cloud.vercel.app",
    liveLabel: "aethel-cloud.vercel.app",
    shape: "thermal",
  },
  {
    index: "02",
    id: "chapter-moodle",
    kicker: "GLS UNIVERSITY // LIVE CAMPUS APP",
    title: "Moodle 2.0 — College Portal",
    tagline: "A faster, cleaner learning website used by 100+ students.",
    story:
      "College websites often slow down or break right before assignment deadlines. I rebuilt GLS University's student portal from scratch so students can submit homework easily and teachers can share class files smoothly—used every day by over 100 students.",
    impact: ["100+ Active Students", "Easy Homework Uploads", "Fast & Reliable"],
    stack: ["Next.js", "TypeScript", "Cloud Hosting"],
    liveUrl: "https://moodle-1.vercel.app",
    liveLabel: "moodle-1.vercel.app",
    shape: "campus",
  },
  {
    index: "03",
    id: "chapter-regiment",
    kicker: "CYBERSECURITY AI",
    title: "Regiment — Instant Threat Guard",
    tagline: "Spotting hackers and strange network activity in a split second.",
    story:
      "Cyberattacks happen in milliseconds, so security tools have to be even faster. I built an AI security system that watches live internet traffic, catches unusual behavior almost instantly, and flags threats before they can cause damage.",
    impact: ["Under 1ms Detection", "3 AI Models Combined", "Live Alert Dashboard"],
    stack: ["AI / ML", "Python", "Live Alerts", "Rust"],
    liveUrl: "https://regiment-three.vercel.app",
    liveLabel: "regiment-three.vercel.app",
    shape: "radar",
  },
  {
    index: "04",
    id: "chapter-vyra",
    kicker: "VOICE AI & CLIENT WEBSITES",
    title: "VYRA AI, Cards Ocean & Loan Easy",
    tagline: "Smart voice assistants and real-world payment & loan apps.",
    story:
      "I built VYRA AI to handle automated sales calls and live language translation, along with two paid client websites: Cards Ocean (an online gift card store for ₹1,000–₹10,000 cards) and Loan Easy (a simple, fast online loan application portal).",
    impact: ["40% Sales Close Rate", "Secure Online Payments", "Built for Real Clients"],
    stack: ["Voice AI", "Databases", "Next.js", "Payments"],
    liveUrl: "https://cards-ocean.vercel.app",
    liveLabel: "cards-ocean.vercel.app",
    shape: "waveform",
  },
];

export const ARCHIVE_BUILDS = [
  {
    title: "VERDE",
    tag: "Programming Language",
    summary:
      "My own custom programming language built from scratch to make AI software run faster while using less electricity.",
  },
  {
    title: "EchoLocate",
    tag: "Accessibility App",
    summary:
      "A smartphone app that uses safe high-pitched sound waves (like a bat's sonar) to help visually impaired people walk safely indoors.",
  },
  {
    title: "Shunya-X",
    tag: "ISRO Space Hackathon",
    summary:
      "Built for an ISRO competition—an AI system that predicts dangerous space radiation so satellites can stay protected.",
  },
  {
    title: "V.E.R.D.A.N.T.",
    tag: "Google & DeepMind Event",
    summary:
      "Created for the Google Cloud & DeepMind Buildathon to automatically test apps and help them run greener with less power.",
  },
  {
    title: "Merox & TulsiVeda AI",
    tag: "Health & Document AI",
    summary:
      "A privacy-safe smart document reader, plus an Android app that checks whether herbal remedies safely mix with regular medicines.",
  },
  {
    title: "SIH '25 Finalist & PRAYATNA",
    tag: "National Competitions",
    summary:
      "Reached the Smart India Hackathon 2025 Finals, built tamper-proof document sharing, astronaut activity tracking, and cricket analytics.",
  },
  {
    title: "TOAST, Clipify AI & VISH",
    tag: "Everyday Tools",
    summary:
      "A college organizer app (TOAST), an automatic short-video maker (Clipify AI), a resume scorer, and a food-rescue helper (Vyanjan).",
  },
];

export const EXPERIENCES = [
  {
    role: "COO & Head of Sales & Marketing",
    org: "SVECTOR (AI Software Company)",
    period: "Sep 2025 – Dec 2025",
    detail: "Helped run daily operations, build AI products, and pitch to businesses—closing deals with 2 out of 5 companies (40%).",
  },
  {
    role: "Microsoft Internship Project",
    org: "AETHEL — Smart Energy Saver",
    period: "2026",
    detail: "Built a system that watches computer heat and power use to save energy automatically.",
  },
  {
    role: "Campus Website Lead",
    org: "GLS University — Moodle 2.0",
    period: "2025 – Present",
    detail: "Rebuilt and launched the university's homework and course portal, used daily by 100+ students.",
  },
  {
    role: "Freelance Software Developer",
    org: "Elite Pay (Cards Ocean) & Finnovate (Loan Easy)",
    period: "2025",
    detail: "Built paid client websites for buying digital gift cards securely and applying for loans online.",
  },
];
