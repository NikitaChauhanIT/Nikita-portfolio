export type ProjectType = "video" | "code";

export interface Project {
  id: string;
  type: ProjectType;
  title: string;
  category: string;
  year: string;
  client: string;
  description: string;
  longDescription: string;
  metrics: string[];
  tags: string[];
  accentColor: string;
  featured: boolean;
  videoUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  duration?: string;
  aspectRatio?: string;
}

export interface SkillCategory {
  title: string;
  type: "video" | "code" | "motion" | "education";
  subtitle: string;
  skills: { name: string; note: string }[];
}

export const PORTFOLIO_DATA = {
  hero: {
    name: "NIKITA CHAUHAN",
    shortName: "NIKITA",
    title: "Python Developer | AI/ML Enthusiast",
    tagline: "B.Tech IT student with a Diploma in Information Technology",
    subtagline: "Interested in Python development, data science, and machine learning",
    status: "Python Developer · AI/ML Enthusiast",
    timecode: "00:01:24:12",
    videoSkills: [
      { name: "B.Tech Information Technology", tag: "Study", color: "#a78bfa" },
      { name: "Diploma in Information Technology", tag: "Diploma", color: "#22d3ee" },
    ],
    codeSkills: [
      { name: "Python", tag: "Developer", color: "#a78bfa" },
      { name: "AI/ML", tag: "Enthusiast", color: "#22d3ee" },
    ],
    narrative: [
      { progress: [0, 0.22], heading: "NIKITA CHAUHAN", subheading: "Python Developer & AI/ML Enthusiast", details: "B.Tech Information Technology Student · Diploma in Information Technology", align: "center" as const },
      { progress: [0.25, 0.48], heading: "PYTHON DEVELOPER.", subheading: "Python Development", details: "Python Developer.", align: "left" as const },
      { progress: [0.52, 0.75], heading: "CURIOUS ABOUT AI & ML.", subheading: "AI/ML Enthusiast", details: "AI/ML Enthusiast.", align: "right" as const },
      { progress: [0.80, 0.98], heading: "INFORMATION TECHNOLOGY.", subheading: "B.Tech Student · Diploma in Information Technology", details: "B.Tech Information Technology Student with a Diploma in Information Technology.", align: "center" as const },
    ],
  },
  stats: [
    { label: "Undergraduate", value: "B.Tech IT", detail: "S. N. Patel Institute of Technology" },
    { label: "Diploma", value: "Information Technology", detail: "Gujarat Polytechnic College" },
    { label: "Internship", value: "15 Days", detail: "Data Science & Machine Learning Using Python" },
    { label: "Career interests", value: "Python · AI/ML", detail: "Data Science and Machine Learning" },
  ],
  projects: [
    { id: "smart-attendance", type: "code", title: "Smart Attendance System", category: "Attendance · QR Code", year: "", client: "", description: "QR code-based attendance system.", longDescription: "Smart Attendance System using QR Code.", metrics: [], tags: ["QR Code"], accentColor: "#22d3ee", featured: true },
    { id: "hardware-shop", type: "code", title: "Hardware Shop Management System", category: "Management System", year: "", client: "", description: "Project details to be added.", longDescription: "Project description and implementation details to be added.", metrics: [], tags: [], accentColor: "#a78bfa", featured: true },
    { id: "careerpilot-ai", type: "code", title: "CareerPilot AI", category: "AI Project", year: "", client: "", description: "Project details to be added.", longDescription: "Project description and implementation details to be added.", metrics: [], tags: [], accentColor: "#22d3ee", featured: true },
    { id: "campusconnect", type: "code", title: "CampusConnect", category: "Student Portal · Flask", year: "", client: "", description: "A Flask and SQLite student portal with separate student and admin views.", longDescription: "CampusConnect is a student portal built with Flask and SQLite. It includes separate student and admin views, password hashing, and server-side validation.", metrics: [], tags: ["Python", "Flask", "SQLite", "Authentication", "Server-side Validation"], accentColor: "#a78bfa", featured: true },
    { id: "todo-list", type: "code", title: "Todo List", category: "Project", year: "", client: "", description: "Project details to be added.", longDescription: "Project description and implementation details to be added.", metrics: [], tags: [], accentColor: "#a78bfa", featured: false },
    { id: "number-game", type: "code", title: "Number Guessing Game", category: "Project", year: "", client: "", description: "Project details to be added.", longDescription: "Project description and implementation details to be added.", metrics: [], tags: [], accentColor: "#22d3ee", featured: false },
    { id: "library-catalog", type: "code", title: "Library Book Catalog", category: "Project", year: "", client: "", description: "Project details to be added.", longDescription: "Project description and implementation details to be added.", metrics: [], tags: [], accentColor: "#a78bfa", featured: false },
    { id: "student-database", type: "code", title: "Student Database Management System", category: "Project", year: "", client: "", description: "Project details to be added.", longDescription: "Project description and implementation details to be added.", metrics: [], tags: [], accentColor: "#22d3ee", featured: false },
  ] as Project[],
  colorGradeDemo: {
    title: "AREAS OF FOCUS",
    subtitle: "Python Development · AI/ML · Information Technology",
    description: "Nikita Chauhan is a Python Developer and AI/ML Enthusiast, currently studying B.Tech Information Technology and holding a Diploma in Information Technology.",
    beforeLabel: "PYTHON DEVELOPER",
    afterLabel: "AI/ML ENTHUSIAST",
  },
  terminalCommands: [
    { cmd: "whoami", output: "Nikita Chauhan — Python Developer & AI/ML Enthusiast." },
    { cmd: "skills", output: "Python Development\nAI/ML Enthusiast" },
    { cmd: "education", output: "B.Tech Information Technology Student\nDiploma in Information Technology" },
    { cmd: "projects", output: "CampusConnect, Smart Attendance System, Hardware Shop Management System, CareerPilot AI, and learning projects." },
  ],
  capabilities: [
    { title: "Python", type: "code" as const, subtitle: "Python Developer", skills: [{ name: "Python", note: "Python Developer" }] },
    { title: "AI/ML", type: "motion" as const, subtitle: "AI/ML Enthusiast", skills: [{ name: "Artificial Intelligence & Machine Learning", note: "AI/ML Enthusiast" }] },
    { title: "Education", type: "education" as const, subtitle: "Information Technology", skills: [{ name: "B.Tech in Information Technology", note: "Currently studying" }, { name: "Diploma in Information Technology", note: "Diploma completed" }] },
  ] as SkillCategory[],
  experience: [
    { period: "15 Days", role: "Data Science & Machine Learning Using Python", studio: "Internship", description: "Organization, dates, and responsibilities have not been provided." },
    { period: "Current", role: "B.Tech in Information Technology", studio: "Education", description: "Currently studying Information Technology. Institution and dates: [to be added]." },
    { period: "Completed", role: "Diploma in Information Technology", studio: "Education", description: "Institution and dates: [to be added]." },
  ],
  socials: [] as { name: string; handle: string; url: string }[],
  contact: {
    email: "nikuchauhan28@gmail.com",
    linkedin: "https://www.linkedin.com/in/nikita-chauhan-it/",
    github: "https://github.com/NikitaChauhanIT",
  },
};
