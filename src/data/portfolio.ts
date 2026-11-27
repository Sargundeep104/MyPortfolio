import type { Project } from "./types";

export const profile = {
  name: "Sargundeep Singh",
  initials: "SS",
  role: "Full Stack Software Engineer",
  leadershipRole: "Software Development Engineer",
  specialty: "Generative AI",
  intro:
    "I build scalable web applications, enterprise backend services, and AI-powered tools. I also lead a development team and work directly with clients on delivery.",
  title: "Full Stack Software Engineer · Software Development Engineer · Generative AI",
  email: "sargundeep104@gmail.com",
  linkedin: "https://www.linkedin.com/in/sargundeep-singh-976702230",
  company: "Innostax SoftwareTech LLC",
  location: "India",
  opportunities: "Gurugram, Noida, Delhi NCR, and Remote",
  resume: "/sargundeep-singh-resume.pdf",
  about: [
    "I build full-stack applications from the first implementation through production, working across React interfaces, REST APIs, database optimization, and cloud deployment.",
    "At Innostax, I lead a team of developers, guide technical decisions, and work directly with clients through delivery and demos. My work also includes LLM-powered and agentic AI applications, with a particular interest in system design and modern AI engineering.",
  ],
} as const;

export const stats = [
  { value: "2.5+", label: "Years of experience", icon: "clock" },
  { value: "4–5", label: "Developers led", icon: "users" },
  { value: "90+", label: "Banks supported", icon: "bank" },
  { value: "40+", label: "Backend APIs built", icon: "api" },
  {
    value: "4–5s",
    label: "API response time, down from 60–120s",
    icon: "speed",
  },
  { value: "80–90", label: "AI-generated test cases", icon: "tests" },
] as const;

export const experience = [
  {
    role: "Project Lead",
    dates: "January 2026 – Present",
    current: true,
    items: [
      "Lead architecture, development, and end-to-end delivery of client-facing applications with a team of 4–5 developers.",
      "Manage sprint planning, task allocation, technical guidance, and code reviews.",
      "Implement complex business logic across the frontend and backend, and guide technical decisions and architecture discussions.",
      "Work directly with clients and conduct product demonstrations.",
    ],
  },
  {
    role: "Software Development Engineer",
    dates: "May 2024 – December 2025",
    current: false,
    items: [
      "Developed full-stack applications across travel, real estate, insurance, and SaaS, including two applications built from scratch.",
      "Built REST APIs with Node.js, Express.js, and Prisma ORM.",
      "Reduced API response times from 60–120 seconds to 4–5 seconds by moving complex calculations into database functions.",
      "Developed React interfaces, Java backend APIs, DAO methods, and SQL queries for an insurance quoting platform.",
    ],
  },
] as const;

export const skills = [
  {
    title: "Programming languages",
    icon: "code",
    terms: ["JavaScript", "TypeScript", "Python", "Java", "SQL"],
  },
  {
    title: "Frontend development",
    icon: "frontend",
    terms: [
      "React.js",
      "Next.js",
      "Redux",
      "Context API",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
    ],
  },
  {
    title: "Backend development",
    icon: "api",
    terms: [
      "Node.js",
      "Express.js",
      "NestJS",
      "FastAPI",
      "REST APIs",
      "Microservices",
      "JWT",
      "OAuth",
      "RBAC",
    ],
  },
  {
    title: "Databases and caching",
    icon: "database",
    terms: ["PostgreSQL", "MySQL", "Redis", "Prisma ORM", "JDBC", "Flyway"],
  },
  {
    title: "Cloud and DevOps",
    icon: "cloud",
    terms: ["AWS (EC2, S3, RDS, EKS)", "Docker", "GitHub Actions", "CI/CD"],
  },
  {
    title: "Generative AI",
    icon: "ai",
    terms: [
      "Generative AI",
      "LLMs",
      "Agentic AI",
      "Prompt Engineering",
      "RAG",
      "MCP",
    ],
  },
  {
    title: "Testing and automation",
    icon: "tests",
    terms: ["Playwright", "Stagehand"],
  },
  {
    title: "Developer tools",
    icon: "tools",
    terms: ["Git", "GitHub", "Bitbucket", "JIRA", "Postman"],
  },
] as const;

export const categories = ["All", "Full Stack", "Backend", "AI"] as const;

export const projects: readonly Project[] = [
  {
    id: "qa-scanner",
    title: "AI-Powered SaaS QA Scanner",
    timeline: "August 2026 – Present",
    categories: ["AI"],
    description:
      "An AI-powered platform that explores web applications from a single URL, identifies issues, and generates automated tests.",
    problem:
      "Exploring unfamiliar SaaS interfaces and turning findings into repeatable tests takes manual effort.",
    solution:
      "An agentic browser workflow uses ARIA trees to explore interfaces and turns findings into replayable tests.",
    contributions: [
      "Developed agentic exploration using ARIA trees and automated browser navigation.",
      "Detected functional, accessibility, SEO, performance, navigation, and UI issues.",
      "Built selector fallbacks and supported Playwright export, screenshots, network logs, and diff evidence.",
      "Implemented an interactive authentication workflow using Stagehand.",
    ],
    challenge:
      "Supporting authenticated workflows and making replays resilient when selectors change.",
    stack: ["Agentic AI", "LLMs", "Playwright", "Stagehand"],
    impact:
      "Explored initial pages within 25–30 minutes and generated 80–90 replayable, self-healing test cases.",
    flow: [
      "Website URL",
      "AI Exploration Agent",
      "Issue Detection",
      "Test Case Generation",
      "Playwright Export",
    ],
  },
  {
    id: "enterprise-reporting",
    title: "Reporting Microservice and Enterprise Analytics Dashboard",
    timeline: "February 2025 – July 2026",
    categories: ["Full Stack", "Backend"],
    description:
      "An enterprise reporting platform for operational data, reviews, and billing across more than 90 banks.",
    problem:
      "Operations teams needed visibility into production data alongside bank-specific settings and administrative workflows.",
    solution:
      "A reporting microservice ingests production events through webhooks and feeds operational dashboards.",
    contributions: [
      "Developed dashboards for order counts, status, vendor information, and review data.",
      "Implemented webhook ingestion and role-based access control for administrative workflows.",
      "Developed bank-specific billing configuration and complex business calculations.",
    ],
    challenge:
      "Handling daily ingestion volume while supporting bank-specific calculation and billing rules.",
    stack: [],
    impact: "Supported 90+ banks and processed thousands of records daily.",
    flow: [
      "Production Applications",
      "Webhooks",
      "Reporting Microservice",
      "Database",
      "Analytics Dashboard",
    ],
  },
  {
    id: "openquote",
    title: "Understory OpenQuote — Insurance Quoting Platform",
    timeline: "May 2024 – January 2025",
    categories: ["Full Stack", "Backend"],
    description:
      "A customer portal and insurance quoting platform with a shared Java backend.",
    problem:
      "Insurance quoting workflows required coordinated portal features and backend data operations.",
    solution:
      "Integrated React interfaces with Java APIs and managed database changes with Flyway.",
    contributions: [
      "Developed frontend and backend features, including backend CRUD APIs and DAO methods.",
      "Optimized SQL queries and database operations.",
      "Managed database migrations using Flyway and built features across three frontend repositories.",
    ],
    challenge:
      "Coordinating changes across three frontend repositories, a shared Java backend, and the database.",
    stack: ["React.js", "Java", "JDBC", "Flyway"],
    impact:
      "Built 40+ backend CRUD APIs and DAO methods and delivered UI features across three frontend repositories.",
  },
];

export const achievements = [
  {
    title: "Client’s Hero of the Quarter",
    date: "January–March 2026",
    icon: "trophy",
  },
  {
    title: "Star of the Month",
    date: "April 2025 · Innostax SoftwareTech LLC",
    icon: "star",
  },
  { title: "Promoted to Project Lead", date: "January 2026", icon: "growth" },
] as const;

export const education = {
  school: "Chandigarh University",
  degree: "Bachelor of Engineering in Computer Science",
  dates: "2020–2024",
  cgpa: "8.0",
};

export const editorTabs = [
  {
    name: "profile.ts",
    icon: "profile",
    lines: [
      ["export const", " engineer = {"],
      ["  name:", ` "${profile.name}",`],
      ["  role:", ' "Full Stack Engineer",'],
      ["  team:", ` "${profile.leadershipRole}",`],
      ["  focus:", ' ["Backend", "Generative AI"],'],
      ["};", ""],
    ],
  },
  {
    name: "systems.ts",
    icon: "systems",
    lines: [
      ["export const", " reporting = {"],
      ["  ingestion:", ' "Production webhooks",'],
      ["  scope:", ' "90+ banks",'],
      ["  volume:", ' "Thousands of records daily",'],
      ["  access:", ' "Role-based controls",'],
      ["};", ""],
    ],
  },
  {
    name: "qa.ts",
    icon: "scan",
    lines: [
      ["export const", " qaScanner = {"],
      ["  input:", ' "Website URL",'],
      ["  engine:", ' "Agentic exploration",'],
      ["  output:", ' "80–90 replayable tests",'],
      ["  export:", ' "Playwright",'],
      ["};", ""],
    ],
  },
] as const;
