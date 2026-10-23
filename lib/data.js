// ─────────────────────────────────────────────────────────────
//  VOLTRA 26 — single source of truth for all site content.
//  Edit text here; every page reads from this file.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "VOLTRA",
  edition: "26",
  title: "VOLTRA 26",
  tagline: "A National Level Technical Symposium",
  motto: ["Innovate", "Integrate", "Inspire"],
  organizer: "Department of ECE & BME",
  college: "Syed Ammal Engineering College",
  location: "Ramanathapuram, Tamil Nadu",
  description:
    "VOLTRA 26 — a national level technical symposium by the Department of ECE & BME, Syed Ammal Engineering College. Paper & project presentation, circuit debugging, startup pitching and IPL auction.",
  // Set NEXT_PUBLIC_REGISTRATION_URL in .env.local to your Google Form link.
  registrationUrl: process.env.NEXT_PUBLIC_REGISTRATION_URL || "",
};

export const keyInfo = [
  { id: "date", label: "Event Date", short: "26 Oct 2026", long: "26 October 2026", icon: "calendar" },
  { id: "fee", label: "Registration Fee", short: "₹250/-", long: "₹250/-", icon: "rupee" },
  { id: "abstract", label: "Abstract Submission", short: "23 Oct 2026", long: "23 October 2026", icon: "upload" },
];

export const eventDateISO = "2026-10-26T09:00:00+05:30";

export const navLinks = [
  { href: "/#how", label: "How it works" },
  { href: "/#events", label: "Events" },
  { href: "/#team", label: "Team" },
  { href: "/faq", label: "FAQ" },
];

export const events = [
  {
    id: "paper-presentation",
    no: "01",
    name: "Paper Presentation",
    type: "Technical",
    icon: "paper", illo: "paper",
    blurb: "Present your innovative ideas and research work.",
    teamSize: "Up to 2 members",
    rules: [
      "Team size: up to 2 members",
      "Paper must be in the ECE / BME domain",
      "Slides: up to 10",
      "Presentation time: up to 10 minutes — 7 min presentation + 3 min queries",
    ],
  },
  {
    id: "project-presentation",
    no: "02",
    name: "Project Presentation",
    type: "Technical",
    icon: "project", illo: "project",
    blurb: "Showcase your innovative hardware or software projects.",
    teamSize: "Up to 3 members",
    rules: [
      "Team size: up to 3 members",
      "Project must be in the ECE / BME domain",
      "Slides: optional",
      "Presentation time: up to 10 minutes",
    ],
  },
  {
    id: "circuit-debugging",
    no: "03",
    name: "Circuit Debugging",
    type: "Technical",
    icon: "chip", illo: "circuit",
    blurb: "Analyze, troubleshoot and solve real-time circuit problems.",
    teamSize: "Up to 2 members",
    rules: [
      "Team size: up to 2 members",
      "Basic concepts related to diodes transistors rectifiers oscillators and logic gates"
    ],
  },
  {
    id: "startup-pitching",
    no: "04",
    name: "Startup Pitching",
    type: "Technical",
    icon: "rocket", illo: "startup",
    blurb: "Pitch your startup idea and turn your vision into reality.",
    teamSize: "Up to 3 members",
    rules: ["Team size: up to 3 members", "Slides: up to 12", "Pitching time: up to 10 minutes"],
  },
  {
    id: "ipl-auction",
    no: "05",
    name: "IPL Auction",
    type: "Non-Technical",
    icon: "gavel", illo: "ipl",
    blurb: "Experience the fun and strategy of our IPL Auction event.",
    teamSize: "Up to 4 members",
    rules: ["Team size: up to 4 members"],
  },
];

export const benefits = [
  { icon: "zap", text: "Enhance Technical Skills" },
  { icon: "users", text: "Network with Peers & Experts" },
  { icon: "trophy", text: "Win Exciting Cash Prizes" },
  { icon: "check", text: "E-Certificates for All Participants" },
];

export const conveners = [
  { name: "Dr. G. Mahendran", role: "HOD / ECE" },
  { name: "Dr. S. Murugeswari", role: "HOD / BME" },
];

export const facultyCoordinators = [
  { name: "Mr. S. Praveen Samuel Washburn", role: "AP / ECE" },
  { name: "Mr. M. Mohamed Faizal", role: "AP / ECE" },
  { name: "Mrs. I. Shamili Devi", role: "AP / BME" },
];

export const studentCoordinators = [
  // Secretaries
  { name: "A. Ajith Kumar", role: "Secretary", year: "IV", dept: "ECE" },
  { name: "K. Rohith", role: "Secretary", year: "IV", dept: "BME" },

  // Joint Secretaries
  { name: "M. Abinaya Vishalini", role: "Joint Secretary", year: "IV", dept: "ECE" },
  { name: "K. Atchayajanani", role: "Joint Secretary", year: "IV", dept: "BME" },

  // Executive Members — IV year
  { name: "I. Jeeva", role: "Executive Member", year: "IV", dept: "ECE" },
  { name: "Nandhu S. Mahendran", role: "Executive Member", year: "IV", dept: "ECE" },
  { name: "R. Varshini", role: "Executive Member", year: "IV", dept: "ECE" },
  { name: "S. Harini Akshya", role: "Executive Member", year: "IV", dept: "ECE" },
  { name: "A. Mohamed", role: "Executive Member", year: "IV", dept: "BME" },
  { name: "M. H. Rabinas", role: "Executive Member", year: "IV", dept: "BME" },

  // Executive Members — III year
  { name: "S. Al Naif", role: "Executive Member", year: "III", dept: "ECE" },
  { name: "A. Jahana", role: "Executive Member", year: "III", dept: "ECE" },
  { name: "T. Yogasaipriya", role: "Executive Member", year: "III", dept: "ECE" },
  { name: "G. K. Sowmiyanarayanan", role: "Executive Member", year: "III", dept: "ECE" },
  { name: "P. Thiruvasanth", role: "Executive Member", year: "III", dept: "ECE" },
  { name: "A. Jeevan Francis", role: "Executive Member", year: "III", dept: "BME" },
  { name: "S. Nibras Banu", role: "Executive Member", year: "III", dept: "BME" },
  { name: "S. Sri Vishalini", role: "Executive Member", year: "III", dept: "BME" },

  // Executive Members — II year
  { name: "P. Kesavan", role: "Executive Member", year: "II", dept: "ECE" },
  { name: "B. Ramalakshmi", role: "Executive Member", year: "II", dept: "ECE" },
  { name: "I. Raihana Parveen", role: "Executive Member", year: "II", dept: "BME" },
  { name: "T. Deepak Dharshan", role: "Executive Member", year: "II", dept: "BME" },
];

export const contacts = {
  student: ["+91 87603 86556", "+91 90254 79476", "+91 63741 69846"],
  faculty: ["+91 79048 79123", "+91 90957 12641"],
};

export const tel = (n) => "tel:" + n.replace(/\s+/g, "");

export const marqueeItems = [
  "Innovate",
  "Integrate",
  "Inspire",
  ...events.map((e) => e.name),
];

// ─────────────────────────────────────────────────────────────
//  Illustrations. Drop a file with this name into /public/illustrations/
//  and it replaces the placeholder automatically. See ILLUSTRATIONS.md.
// ─────────────────────────────────────────────────────────────
export const illos = {
  hero: { file: "hero.png", ratio: "5 / 4", brief: "Hero — two students mid-leap around a giant circuit chip and a heart with an ECG line" },
  step1: { file: "step-1-choose.png", ratio: "4 / 3", brief: "Step 1 — student browsing five event cards pinned on a board" },
  step2: { file: "step-2-abstract.png", ratio: "4 / 3", brief: "Step 2 — student writing an abstract on a laptop, papers flying" },
  step3: { file: "step-3-register.png", ratio: "4 / 3", brief: "Step 3 — student holding a ticket / registration pass with a rupee coin" },
  step4: { file: "step-4-compete.png", ratio: "4 / 3", brief: "Step 4 — student presenting on stage with a trophy nearby" },
  paper: { file: "event-paper.png", ratio: "1 / 1", brief: "Paper Presentation — stacked research paper with a pen" },
  project: { file: "event-project.png", ratio: "1 / 1", brief: "Project Presentation — a small robot / circuit board prototype" },
  circuit: { file: "event-circuit.png", ratio: "1 / 1", brief: "Circuit Debugging — breadboard with a magnifying glass" },
  startup: { file: "event-startup.png", ratio: "1 / 1", brief: "Startup Pitching — rocket launching from a pitch deck" },
  ipl: { file: "event-ipl.png", ratio: "1 / 1", brief: "IPL Auction — auction paddle / gavel with a cricket bat" },
  register: { file: "register.png", ratio: "4 / 3", brief: "Register — student leaping forward holding a laptop" },
  question: { file: "question.png", ratio: "4 / 3", brief: "Have a question — student lying down, reading, with a speech bubble" },
  faq: { file: "faq.png", ratio: "4 / 3", brief: "FAQ page — two students high-fiving" },
  collegeLogo: { file: "saec-logo.png", ratio: "1 / 1", brief: "Syed Ammal Engineering College logo (official, transparent PNG)" },
};

// ─────────────────────────────────────────────────────────────
//  FAQ — every answer comes from the official VOLTRA 26 details.
// ─────────────────────────────────────────────────────────────
export const faqs = [
  { q: "Who is organising VOLTRA 26?", a: "VOLTRA 26 is a national level technical symposium organised by the Department of ECE & BME, Syed Ammal Engineering College." },
  { q: "When is the event?", a: "VOLTRA 26 takes place on 26 October 2026." },
  { q: "What is the last date for abstract submission?", a: "Abstracts must be submitted by 23 October 2026." },
  { q: "How much is the registration fee?", a: "The registration fee is ₹250/-." },
  { q: "Which events can I take part in?", a: "Technical: Paper Presentation, Project Presentation, Circuit Debugging and Startup Pitching. Non-technical: IPL Auction." },
  { q: "How many members can be in a team?", a: "Paper Presentation: up to 2. Project Presentation: up to 3. Circuit Debugging: up to 2. Startup Pitching: up to 3. IPL Auction: up to 4." },
  { q: "Which domain should my paper or project be in?", a: "Paper and project entries must be in the ECE or BME domain." },
  { q: "How many slides can I use?", a: "Paper Presentation: up to 10 slides. Project Presentation: slides are optional. Startup Pitching: up to 12 slides." },
  { q: "How long do I get to present?", a: "Paper Presentation: up to 10 minutes (7 minutes to present + 3 minutes for queries). Project Presentation: up to 10 minutes. Startup Pitching: up to 10 minutes." },
  { q: "Are there prizes?", a: "Yes — exciting cash prizes for the winners." },
  { q: "Will I get a certificate?", a: "Yes — every participant receives an e-certificate." },
  { q: "Who can I contact for help?", a: "Students: +91 87603 86556 / +91 90254 79476 / +91 63741 69846. Faculty: +91 79048 79123 / +91 90957 12641." },
];

export const steps = [
  { illo: "step1", title: "Choose your event", text: "Pick from five events — four technical and one non-technical — and form your team within the allowed team size." },
  { illo: "step2", title: "Submit your abstract", text: "Papers and projects must be in the ECE / BME domain. Get your abstract in before 23 October 2026." },
  { illo: "step3", title: "Register for ₹250", text: "Complete your registration to lock in your spot. The fee is ₹250/-." },
  { illo: "step4", title: "Compete & win", text: "Show up on 26 October 2026, present your best work and compete for exciting cash prizes. Everyone gets an e-certificate." },
];
