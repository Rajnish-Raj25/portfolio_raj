import { ProjectStatus } from "./entities/project.entity";

export const initialProfile = {
  name: "Rajnish Raj",
  title: "Frontend-focused Full Stack Software Engineer",
  email: "rajnishraj268@gmail.com",
  phone: "+91 72549 57750",
  location: "Bengaluru, India",
  summary:
    "Frontend-focused Full Stack Developer with nearly 5 years of experience building enterprise applications using React.js, Next.js, TypeScript, JavaScript, Node.js, and REST APIs. Experienced in frontend architecture, API development and integration, complex business workflows, performance engineering, and component-based development across CRM, LMS, and tax compliance platforms serving 30,000+ active users.",
  socialLinks: {
    github: "https://github.com/Rajnish-Raj25",
    linkedin: "https://www.linkedin.com/in/rajnishraj25",
  },
};

export const initialSkills = [
  { name: "React.js", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "JavaScript (ES6+)", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "HTML5", category: "Frontend" },
  { name: "CSS3", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Material UI", category: "Frontend" },
  { name: "Redux Toolkit", category: "State management" },
  { name: "Redux", category: "State management" },
  { name: "Context API", category: "State management" },
  { name: "Node.js", category: "Backend & APIs" },
  { name: "NestJS", category: "Backend & APIs" },
  { name: "Express.js", category: "Backend & APIs" },
  { name: "REST APIs", category: "Backend & APIs" },
  { name: "API Development & Integration", category: "Backend & APIs" },
  { name: "Axios", category: "Backend & APIs" },
  { name: "JWT Authentication", category: "Backend & APIs" },
  { name: "MongoDB", category: "Databases & cloud" },
  { name: "MySQL", category: "Databases & cloud" },
  { name: "PostgreSQL", category: "Databases & cloud" },
  { name: "Redis", category: "Databases & cloud" },
  { name: "TypeORM", category: "Databases & cloud" },
  { name: "Docker", category: "Databases & cloud" },
  { name: "Kafka", category: "Databases & cloud" },
  { name: "Microsoft Azure", category: "Databases & cloud" },
  { name: "Jest", category: "Testing & tools" },
  { name: "Git", category: "Testing & tools" },
  { name: "GitHub", category: "Testing & tools" },
  { name: "Bitbucket", category: "Testing & tools" },
  { name: "Postman", category: "Testing & tools" },
  { name: "JIRA", category: "Testing & tools" },
  { name: "Figma", category: "Testing & tools" },
  { name: "GitHub Copilot", category: "Testing & tools" },
  { name: "CI/CD", category: "Testing & tools" },
  { name: "Single Page Applications", category: "Core competencies" },
  { name: "Frontend Architecture", category: "Core competencies" },
  { name: "Performance Optimization", category: "Core competencies" },
  { name: "Responsive & Accessible UI", category: "Core competencies" },
  { name: "Cross-Browser Compatibility", category: "Core competencies" },
  { name: "Agile/Scrum", category: "Core competencies" },
  { name: "Responsive UI", category: "Core competencies" },
  { name: "Analytics", category: "Core competencies" },
  {
    name: "Monolithic & Microservices Architecture",
    category: "Core competencies",
  },
] as const;

export const initialProjects = [
  {
    slug: "enterprise-crm-platform",
    name: "Enterprise CRM Platform",
    category: "Enterprise product · Miles Education",
    shortDescription:
      "CRM workflows, API-driven dashboards, and reusable responsive interfaces for sales operations.",
    overview:
      "Milesforce CRM is an enterprise platform where I developed frontend features and workflows for sales teams. My work covered dashboards, reusable UI, role-based access, and performance improvements.",
    problemStatement:
      "The work centered on streamlining sales operations and reducing manual data work while keeping dashboards and workflows useful across devices.",
    solution:
      "Built production CRM features, API-driven dashboards with advanced filtering and visualizations, reusable components, and responsive interfaces.",
    technicalChallenges: [
      "Supporting complex business workflows with reusable, maintainable UI.",
      "Improving load performance through lazy loading, code splitting, and caching.",
      "Delivering consistent experiences across devices while implementing role-based access.",
    ],
    engineeringDecisions: [
      "Used modular UI and reusable components to support ongoing feature development.",
      "Applied lazy loading, code splitting, and caching to improve application load times.",
      "Built mobile-first interfaces and role-based access control into the product experience.",
    ],
    stack: ["React.js", "Next.js", "Redux", "Tailwind CSS", "REST APIs"],
    status: ProjectStatus.PUBLISHED,
    sortOrder: 1,
  },
  {
    slug: "taskflow",
    name: "TaskFlow",
    category: "Personal build · In progress",
    shortDescription:
      "A backend-focused project exploring a TypeScript service stack with PostgreSQL, Redis, and Kafka.",
    overview:
      "TaskFlow is a personal project in progress, intended to explore backend engineering and the technologies in its stack.",
    problemStatement:
      "This project is still being developed; a detailed problem statement will be added when the scope is established.",
    solution: "Implementation details and architecture are not published yet.",
    technicalChallenges: [
      "Technical challenges will be documented as the project develops.",
    ],
    engineeringDecisions: [
      "The project stack is NestJS, PostgreSQL, TypeORM, Redis, Kafka, and Docker.",
    ],
    stack: ["NestJS", "PostgreSQL", "TypeORM", "Redis", "Kafka", "Docker"],
    status: ProjectStatus.IN_PROGRESS,
    sortOrder: 2,
  },
  {
    slug: "enterprise-tax-application",
    name: "Enterprise Tax Application",
    category: "Enterprise product · EY DigiCorporateTax",
    shortDescription:
      "Schema-driven ITR-6 and ITR-7 workflows, validations, and shared UI for tax schedules.",
    overview:
      "Contributed to EY DigiCorporateTax (DCT), an enterprise tax compliance platform, delivering ITR-6 and ITR-7 workflows.",
    problemStatement:
      "The workflows involve complex tax schedules and regulatory requirements that need structured forms, validations, and processing.",
    solution:
      "Built schema-driven forms, rule-based validations, shared UI components, and contributed to REST API development and integration for validation, calculations, and workflow processing.",
    technicalChallenges: [
      "Representing complex tax schedules through reusable form components.",
      "Translating regulatory requirements into maintainable application workflows.",
      "Connecting UI workflows with validation, calculation, and processing APIs.",
    ],
    engineeringDecisions: [
      "Used schema-driven form patterns and shared components for complex schedules.",
      "Collaborated with tax experts, business analysts, QA, and engineering teams to shape production features.",
    ],
    stack: ["React.js", "TypeScript", "Redux", "Material UI", "REST APIs"],
    status: ProjectStatus.PUBLISHED,
    sortOrder: 3,
  },
  {
    slug: "learning-management-system",
    name: "Learning Management System",
    category: "Education platform · Futurense Technology",
    shortDescription:
      "Shared LMS components and responsive university-program pages for an active learner base.",
    overview:
      "Developed and maintained a React.js and Redux-based LMS serving 30,000+ active users, alongside landing pages for academic programs.",
    problemStatement:
      "The work required reusable LMS features and responsive marketing pages that connect students with programs across devices.",
    solution:
      "Created shared components, integrated REST APIs, designed responsive landing pages, and implemented analytics tracking.",
    technicalChallenges: [
      "Maintaining shared LMS UI across a large active user base.",
      "Building responsive pages for varied university program content.",
      "Supporting product iteration with API integrations and analytics tracking.",
    ],
    engineeringDecisions: [
      "Created 25+ shared components to accelerate feature delivery.",
      "Used React.js and Redux for the LMS and integrated REST APIs.",
      "Designed responsive landing pages for IIT, IIM, and US university programs.",
    ],
    stack: ["React.js", "Redux", "REST APIs", "Responsive UI", "Analytics"],
    status: ProjectStatus.PUBLISHED,
    sortOrder: 4,
  },
] as const;

export const initialExperiences = [
  {
    slug: "enterprise-tax-application",
    company: "Ernst & Young (EY)",
    role: "Full Stack Developer",
    location: "Bengaluru, India",
    projectName: "EY DigiCorporateTax (DCT) · ITR-6 & ITR-7",
    projectSlug: "enterprise-tax-application",
    startDate: "2026-02-01",
    endDate: null,
    summary:
      "Developing tax compliance workflows and shared UI for complex tax schedules, alongside REST API development and integration.",
    highlights: [
      "Developed ITR-6 and ITR-7 workflows using React.js, TypeScript, Redux, and Material UI.",
      "Designed schema-driven forms and rule-based validations, contributing to REST API development and integration for validation, calculations, and workflow processing.",
      "Collaborated with tax experts, business analysts, QA, and engineering teams to translate regulatory requirements into production features.",
    ],
    stack: ["React.js", "TypeScript", "Redux", "Material UI", "REST APIs"],
    sortOrder: 1,
  },
  {
    slug: "enterprise-crm-platform",
    company: "Miles Education Pvt. Ltd",
    role: "Frontend Developer",
    location: "Bengaluru, India",
    projectName: "Milesforce CRM",
    projectSlug: "enterprise-crm-platform",
    startDate: "2023-12-01",
    endDate: "2025-12-31",
    summary:
      "Built CRM features, dashboards, reusable interface components, and responsive workflows for sales operations.",
    highlights: [
      "Delivered 40+ production features, improved data accuracy by 20%, and eliminated 25 hours of redundant data entry weekly.",
      "Built REST API-driven dashboards with advanced filtering and visualizations, improving sales visibility by 35%.",
      "Used lazy loading, code splitting, caching, and modular architecture to achieve 40% faster load times across 90% of devices.",
      "Established reusable UI components, role-based access control, and mobile-first interfaces for 50+ active users.",
    ],
    stack: ["React.js", "Next.js", "Redux", "Tailwind CSS", "REST APIs"],
    sortOrder: 2,
  },
  {
    slug: "learning-management-system",
    company: "Futurense Technology",
    role: "Frontend Developer",
    location: "Bengaluru, India",
    projectName: "Learning Management System (LMS) & Website",
    projectSlug: "learning-management-system",
    startDate: "2021-11-01",
    endDate: "2023-12-31",
    summary:
      "Developed LMS features for 30,000+ active users and responsive program landing pages for university partners.",
    highlights: [
      "Developed a React.js and Redux LMS serving 30,000+ active users, creating 25+ shared components and integrating REST APIs.",
      "Designed responsive landing pages for IIT, IIM, and US university programs, driving 30% higher user engagement.",
      "Implemented analytics tracking associated with a 30% increase in retention and shortened release cycles from two weeks to five days.",
    ],
    stack: ["React.js", "Redux", "REST APIs"],
    sortOrder: 3,
  },
] as const;


