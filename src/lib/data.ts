import type {
  Project,
  SkillCategory,
  SkillBar,
  Achievement,
  TimelineItem,
  ContactLink,
  NavItem,
} from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { emoji: "🎟", label: "Lobby", href: "#lobby" },
  { emoji: "🎭", label: "Stage", href: "#main-stage" },
  { emoji: "⭐", label: "Act I", href: "#act1" },
  { emoji: "🎬", label: "Act II", href: "#act2" },
  { emoji: "🏆", label: "Encore", href: "#encore" },
  { emoji: "📖", label: "Playbill", href: "#playbill" },
  { emoji: "🎤", label: "Backstage", href: "#backstage" },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: "2023 – Present",
    title: "B.E. Computer Science & Engineering",
    org: "Dr. N.G.P Institute of Technology",
    desc: "CGPA 7.9 (till 5th semester) · DSA, OS, DBMS, OOP, Computer Networks.",
    color: "#FF4F87",
  },
  {
    year: "Internship",
    title: "Full Stack Web Developer Intern",
    org: "Ether Infotech",
    desc: "Built responsive apps with HTML, CSS, JS, Node.js, Express.js & MongoDB. REST API integration and database management.",
    color: "#00D9FF",
  },
  {
    year: "2022 – 2023",
    title: "Higher Secondary (HSC)",
    org: "Saratha Institutions",
    desc: "Scored 85.3% · Strong foundation in Mathematics and Computer Science.",
    color: "#F5C65B",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: "🖥",
    skills: [{ name: "Java" }, { name: "JavaScript" }, { name: "C" }],
  },
  {
    title: "Frontend",
    icon: "🌐",
    skills: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript ES6+" },
      { name: "Responsive Design" },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [{ name: "Node.js" }, { name: "Express.js" }, { name: "REST APIs" }],
  },
  {
    title: "Databases",
    icon: "🗄",
    skills: [{ name: "MongoDB" }, { name: "Database Management" }],
  },
  {
    title: "AI & IoT",
    icon: "🤖",
    skills: [
      { name: "Machine Learning" },
      { name: "MATLAB" },
      { name: "IoT Integration" },
      { name: "NodeMCU / GSM" },
    ],
  },
  {
    title: "Developer Tools",
    icon: "🛠",
    skills: [{ name: "Git & GitHub" }, { name: "VS Code" }, { name: "Postman" }],
  },
  {
    title: "Soft Skills",
    icon: "💡",
    skills: [
      { name: "Leadership" },
      { name: "Teamwork" },
      { name: "Adaptability" },
      { name: "Time Management" },
      { name: "Problem Solving" },
      { name: "Versatile Learner" },
    ],
  },
];

export const SKILL_BARS: SkillBar[] = [
  { name: "JavaScript / Node.js", percentage: 82 },
  { name: "HTML & CSS", percentage: 88 },
  { name: "Java", percentage: 75 },
  { name: "Express.js & REST APIs", percentage: 78 },
  { name: "MongoDB", percentage: 72 },
  { name: "Problem Solving & DSA", percentage: 70 },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Border Alert System Using GPS",
    category: "IoT · Embedded Systems · GPS",
    description:
      "Smart border monitoring with GPS, NodeMCU and GSM — detects boundary violations in real time and automatically sends alert notifications. Designed for security, surveillance and remote monitoring.",
    tags: ["NodeMCU", "GPS", "GSM", "IoT", "Embedded C"],
    icon: "🛰",
    posterGradient: "linear-gradient(135deg,#1a0520,#6A1034,#0d0018)",
    glowColor: "rgba(255,79,135,0.22)",
    githubUrl: "https://github.com/hemaSupriya2809",
  },
  {
    id: 2,
    title: "IngrediMatch",
    category: "Full Stack · Web Application",
    description:
      "Full-stack recipe recommendation app — users enter available ingredients, the app generates suitable recipes with instructions. Integrates external APIs for dynamic data with a responsive, user-friendly interface.",
    tags: ["Node.js", "Express.js", "REST API", "HTML / CSS", "JavaScript"],
    icon: "🍽",
    posterGradient: "linear-gradient(135deg,#0a2e1a,#091d20,#101722)",
    glowColor: "rgba(0,217,255,0.22)",
    githubUrl: "https://github.com/hemaSupriya2809/ingredimatch",
  },
  {
    id: 3,
    title: "Decentralized Environmental Monitoring",
    category: "Smart City · Full Stack",
    description:
      "Web-based smart city environmental monitoring platform — analyzes real-time pollution levels and environmental data through visualization, improving public safety and smart city sustainability management.",
    tags: ["Full Stack", "Data Visualization", "MongoDB", "Node.js", "Real-time"],
    icon: "🌍",
    posterGradient: "linear-gradient(135deg,#0c1a30,#081828,#101722)",
    glowColor: "rgba(245,198,91,0.18)",
    githubUrl: "https://github.com/hemaSupriya2809/Decentralised-Environmental-Monitoring",
  },
  {
    id: 4,
    title: "Life Guard AI",
    category: "Hackathon · AI / Healthcare",
    description:
      "AI-assisted healthcare monitoring system — analyzes smartwatch sensor data, monitors heart rate and vital signs in real time, detects abnormal patterns and automatically triggers emergency alerts for rapid medical response.",
    tags: ["AI / ML", "Smartwatch API", "Real-time", "Healthcare", "Automation"],
    icon: "💗",
    posterGradient: "linear-gradient(135deg,#1a0820,#22081c,#101722)",
    glowColor: "rgba(255,79,135,0.28)",
    githubUrl: "https://github.com/hemaSupriya2809",
  },
  {
    id: 5,
    title: "Coming Soon…",
    category: "[ Next Chapter ]",
    description:
      "The next act is still being written. Watch this space for something extraordinary.",
    tags: ["???"],
    icon: "＋",
    posterGradient: "linear-gradient(135deg,#0a0a12,#0e0e18,#101722)",
    glowColor: "rgba(255,79,135,0.05)",
    githubUrl: "https://github.com/hemaSupriya2809",
    isComingSoon: true,
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    icon: "🎓",
    category: "Education",
    title: "B.E. Computer Science & Engineering",
    detail: "Dr. N.G.P Institute of Technology · CGPA 7.9 · 2023–2027",
  },
  {
    icon: "💼",
    category: "Internship",
    title: "Full Stack Web Developer",
    detail: "Ether Infotech · HTML, CSS, JS, Node.js, Express.js, MongoDB, REST APIs",
  },
  {
    icon: "🏅",
    category: "Hackathon",
    title: "Life Guard AI",
    detail: "Smart health monitoring & emergency response system built during hackathon",
  },
  {
    icon: "📜",
    category: "Certificate — Coursera",
    title: "Advanced Statistical Analysis & Tools",
    detail: "Comprehensive course covering statistical methods and data analysis tools",
  },
  {
    icon: "📜",
    category: "Certificate — NPTEL",
    title: "Introduction to Internet of Things",
    detail: "IoT fundamentals, sensor integration and embedded systems design",
  },
  {
    icon: "☁️",
    category: "Certificate — NPTEL",
    title: "Cloud Computing",
    detail: "Cloud infrastructure, deployment models and distributed computing",
  },
  {
    icon: "🍃",
    category: "Certificate — MongoDB",
    title: "MongoDB Fundamentals",
    detail: "Database design, queries, aggregation pipelines and performance optimisation",
  },
  {
    icon: "🤖",
    category: "Certificate — MathWorks",
    title: "Machine Learning Onramp",
    detail: "ML fundamentals with MATLAB · classification, regression, model evaluation",
  },
  {
    icon: "📐",
    category: "Certificate — MathWorks",
    title: "MATLAB Fundamentals",
    detail: "Programming and data analysis for engineering and scientific computing",
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    icon: "✉",
    label: "Email",
    value: "hemasupriyat@gmail.com",
    href: "mailto:hemasupriyat@gmail.com",
    iconStyle: "pink",
  },
  {
    icon: "in",
    label: "LinkedIn",
    value: "hema-supriya-t-790052288",
    href: "https://www.linkedin.com/in/hema-supriya-t-790052288",
    iconStyle: "cyan",
  },
  {
    icon: "GH",
    label: "GitHub",
    value: "hemaSupriya2809",
    href: "https://github.com/hemaSupriya2809",
    iconStyle: "gold",
  },
  {
    icon: "📞",
    label: "Phone",
    value: "+91 9597586999",
    href: "tel:+919597586999",
    iconStyle: "cyan",
  },
  {
    icon: "📍",
    label: "Location",
    value: "Tiruppur, Tamil Nadu, India",
    href: "#",
    iconStyle: "pink",
  },
];
