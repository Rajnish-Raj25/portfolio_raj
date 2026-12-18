export const profile = {
  name: "Rajnish Raj",
  title: "Frontend-focused Full Stack Software Engineer",
  location: "Bengaluru, India",
  image: "/rajnish-raj-profile.jpeg",
  heroIntro:
    "I'm Rajnish, a Full Stack Software Engineer building modern web applications, scalable backend systems, and exploring AI-powered software experiences.",
  email: "rajnishraj268@gmail.com",
  phone: "+91 72549 57750",
  github: "https://github.com/Rajnish-Raj25",
  linkedin: "https://www.linkedin.com/in/rajnishraj25",
  resume: "/rajnish-raj-resume.pdf",
  summary:
    "Frontend-focused Full Stack Developer with nearly 5 years of experience building enterprise applications using React.js, Next.js, TypeScript, JavaScript, Node.js, and REST APIs. Experienced in frontend architecture, API development and integration, complex business workflows, performance engineering, and component-based development across CRM, LMS, and tax compliance platforms serving 30,000+ active users.",
};

export const skillGroups = [
  {
    title: "Frontend",
    status: "Professional experience",
    detail:
      "React, Next.js, TypeScript, JavaScript, Redux, Tailwind CSS, Material UI",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux",
      "Tailwind CSS",
      "Material UI",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Backend",
    status: "Professional experience + expanding stack",
    detail: "Node.js, Express.js, REST APIs, NestJS, API development",
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "REST APIs",
      "Axios",
      "JWT authentication",
    ],
  },
  {
    title: "Databases",
    status: "CV + personal project stack",
    detail: "PostgreSQL, MongoDB, MySQL, Redis",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "TypeORM"],
  },
  {
    title: "Infrastructure",
    status: "CV + stated project stack",
    detail: "Docker, Kafka, CI/CD, Git, Microsoft Azure",
    skills: ["Docker", "Kafka", "CI/CD", "Git", "Microsoft Azure"],
  },
  {
    title: "AI Engineering",
    status: "Learning & exploration",
    detail:
      "RAG, LLM integration, embeddings, vector databases, agentic AI, AI agents, tool calling",
    skills: [
      "RAG",
      "LLM integration",
      "Embeddings",
      "Vector databases",
      "Agentic AI",
      "AI agents",
      "Tool calling",
    ],
  },
  {
    title: "System Design",
    status: "Core concepts + ongoing study",
    detail:
      "Caching, API design, distributed systems, database design, event-driven architecture",
    skills: [
      "Caching",
      "API design",
      "Distributed systems",
      "Database design",
      "Event-driven architecture",
    ],
  },
] as const;

export const aiEngineeringShowcase = [
  {
    title: "RAG and Knowledge Systems",
    status: "Learning & exploration",
    concept:
      "Retrieval-augmented generation retrieves relevant source material before an LLM responds, helping ground answers in a defined knowledge base.",
    technologies: ["Embeddings", "Vector databases", "LLM integration"],
    useCase: "Knowledge assistants over approved documentation.",
    relatedProject: "No production implementation is represented yet.",
  },
  {
    title: "Agentic AI and Intelligent Agents",
    status: "Learning & exploration",
    concept:
      "An agent can choose from bounded tools to complete a multi-step task. Reliable systems keep permissions narrow and validate tool inputs and outputs.",
    technologies: ["AI agents", "Tool calling", "LLMs"],
    useCase: "Supervised workflow assistance with explicit guardrails.",
    relatedProject: "No agent-based project is represented yet.",
  },
  {
    title: "Kafka and Event-Driven Systems",
    status: "Planned stack · TaskFlow in progress",
    concept:
      "Event-driven services communicate through durable messages, helping producers and consumers evolve independently.",
    technologies: ["Kafka", "NestJS", "PostgreSQL"],
    useCase: "Asynchronous processing and service integration.",
    relatedProject: "TaskFlow is a planned personal build; implementation is not published.",
    href: "/projects/taskflow",
  },
  {
    title: "AI-Enabled Software Engineering",
    status: "Tooling + exploration",
    concept:
      "AI can assist with implementation and review, while engineers remain accountable for correctness, security, and product decisions.",
    technologies: ["GitHub Copilot", "LLM integration", "Human review"],
    useCase: "Developer assistance with tests and code review still owned by the engineer.",
    relatedProject:
      "GitHub Copilot appears in my CV tooling; broader AI product integrations remain exploratory.",
  },
] as const;

export const engineeringPrinciples = [
  {
    title: "Start with the real problem",
    description:
      "Understand the people and workflow before choosing a UI pattern or technical approach.",
  },
  {
    title: "Make complexity understandable",
    description:
      "Use clear interfaces, stable APIs, and reusable components to make complex work easier to navigate.",
  },
  {
    title: "Build for the next change",
    description:
      "Prefer maintainable structures that support iteration without adding unnecessary machinery.",
  },
] as const;

export const experiences = [
  {
    company: "Ernst & Young (EY)",
    role: "Full Stack Developer",
    location: "Bengaluru, India",
    period: "February 2026 — Present",
    project: "EY DigiCorporateTax (DCT) · ITR-6 & ITR-7",
    summary:
      "Developing tax compliance workflows and shared UI for complex tax schedules, alongside REST API development and integration.",
    highlights: [
      "Delivered ITR-6 and ITR-7 workflows using React.js, TypeScript, Redux, and Material UI.",
      "Designed schema-driven forms and rule-based validations; contributed to API workflows for validation, calculations, and processing.",
      "Worked with tax experts, business analysts, QA, and engineering to translate regulatory requirements into production features.",
    ],
    stack: ["React.js", "TypeScript", "Redux", "Material UI", "REST APIs"],
    slug: "enterprise-tax-application",
  },
  {
    company: "Miles Education Pvt. Ltd",
    role: "Frontend Developer",
    location: "Bengaluru, India",
    period: "December 2023 — December 2025",
    project: "Milesforce CRM",
    summary:
      "Built CRM features, dashboards, reusable interface components, and responsive workflows for sales operations.",
    highlights: [
      "Delivered 40+ production features and improved data accuracy by 20%, eliminating 25 hours of redundant data entry weekly.",
      "Built API-driven dashboards with advanced filtering and visualizations, improving sales visibility by 35%.",
      "Used lazy loading, code splitting, caching, and modular architecture to achieve 40% faster load times across 90% of devices.",
      "Established reusable UI components, role-based access control, and mobile-first interfaces for 50+ active users.",
    ],
    stack: ["React.js", "Next.js", "Redux", "Tailwind CSS", "REST APIs"],
    slug: "enterprise-crm-platform",
  },
  {
    company: "Futurense Technology",
    role: "Frontend Developer",
    location: "Bengaluru, India",
    period: "November 2021 — December 2023",
    project: "Learning Management System (LMS) & Website",
    summary:
      "Developed LMS features for 30,000+ active users and responsive program landing pages for university partners.",
    highlights: [
      "Created 25+ shared React.js and Redux components and integrated REST APIs to accelerate feature delivery.",
      "Designed landing pages for IIT, IIM, and US university programs, driving 30% higher user engagement.",
      "Implemented analytics tracking associated with a 30% increase in retention and shortened release cycles from two weeks to five days.",
    ],
    stack: ["React.js", "Redux", "REST APIs", "Responsive UI", "Analytics"],
    slug: "learning-management-system",
  },
] as const;

export const projects = [
  {
    slug: "enterprise-crm-platform",
    number: "01",
    name: "Enterprise CRM Platform",
    category: "Enterprise product · Miles Education",
    shortDescription:
      "CRM workflows, API-driven dashboards, and reusable responsive interfaces for sales operations.",
    overview:
      "Milesforce CRM is an enterprise platform where I developed frontend features and workflows for sales teams. My work covered dashboards, reusable UI, role-based access, and performance improvements.",
    problem:
      "The work centered on streamlining sales operations and reducing manual data work while keeping dashboards and workflows useful across devices.",
    solution:
      "Built production CRM features, API-driven dashboards with advanced filtering and visualizations, reusable components, and responsive interfaces.",
    architecture: {
      note: "High-level view of my contribution; confidential internal architecture is not represented.",
      steps: [
        "Sales team workflows",
        "React / Next.js CRM interface",
        "REST API integrations",
        "Dashboards, filters, and role-based access",
      ],
    },
    challenges: [
      "Supporting complex business workflows with reusable, maintainable UI.",
      "Improving load performance through lazy loading, code splitting, and caching.",
      "Delivering consistent experiences across devices while implementing role-based access.",
    ],
    decisions: [
      "Used modular UI and reusable components to support ongoing feature development.",
      "Applied lazy loading, code splitting, and caching to improve application load times.",
      "Built mobile-first interfaces and role-based access control into the product experience.",
    ],
    stack: ["React.js", "Next.js", "Redux", "Tailwind CSS", "REST APIs"],
    experienceSlug: "enterprise-crm-platform",
  },
  {
    slug: "taskflow",
    number: "02",
    name: "TaskFlow",
    category: "Personal build · In progress",
    shortDescription:
      "A backend-focused project exploring a TypeScript service stack with PostgreSQL, Redis, and Kafka.",
    overview:
      "TaskFlow is a personal project in progress, intended to explore backend engineering and the technologies in its stack.",
    problem:
      "This project is still being developed; a detailed problem statement will be added when the scope is established.",
    solution:
      "Implementation details and architecture are not published yet.",
    architecture: {
      note: "Proposed view based on the stated stack. TaskFlow is in progress; these components are not represented as implemented.",
      steps: [
        "NestJS API",
        "PostgreSQL + TypeORM",
        "Redis caching",
        "Kafka events · Docker",
      ],
    },
    challenges: [
      "Technical challenges will be documented as the project develops.",
    ],
    decisions: [
      "The project stack is NestJS, PostgreSQL, TypeORM, Redis, Kafka, and Docker.",
    ],
    stack: ["NestJS", "PostgreSQL", "TypeORM", "Redis", "Kafka", "Docker"],
    status: "In progress",
  },
  {
    slug: "enterprise-tax-application",
    number: "03",
    name: "Enterprise Tax Application",
    category: "Enterprise product · EY DigiCorporateTax",
    shortDescription:
      "Schema-driven ITR-6 and ITR-7 workflows, validations, and shared UI for tax schedules.",
    overview:
      "Contributed to EY DigiCorporateTax (DCT), an enterprise tax compliance platform, delivering ITR-6 and ITR-7 workflows.",
    problem:
      "The workflows involve complex tax schedules and regulatory requirements that need structured forms, validations, and processing.",
    solution:
      "Built schema-driven forms, rule-based validations, shared UI components, and contributed to REST API development and integration for validation, calculations, and workflow processing.",
    architecture: {
      note: "High-level view of the workflows I contributed to; confidential internal architecture is not represented.",
      steps: [
        "ITR-6 / ITR-7 schedules",
        "Schema-driven forms and rules",
        "REST API validation and calculations",
        "Workflow processing",
      ],
    },
    challenges: [
      "Representing complex tax schedules through reusable form components.",
      "Translating regulatory requirements into maintainable application workflows.",
      "Connecting UI workflows with validation, calculation, and processing APIs.",
    ],
    decisions: [
      "Used schema-driven form patterns and shared components for complex schedules.",
      "Collaborated with tax experts, business analysts, QA, and engineering teams to shape production features.",
    ],
    stack: ["React.js", "TypeScript", "Redux", "Material UI", "REST APIs"],
    experienceSlug: "enterprise-tax-application",
  },
  {
    slug: "learning-management-system",
    number: "04",
    name: "Learning Management System",
    category: "Education platform · Futurense Technology",
    shortDescription:
      "Shared LMS components and responsive university-program pages for an active learner base.",
    overview:
      "Developed and maintained a React.js and Redux-based LMS serving 30,000+ active users, alongside landing pages for academic programs.",
    problem:
      "The work required reusable LMS features and responsive marketing pages that connect students with programs across devices.",
    solution:
      "Created shared components, integrated REST APIs, designed responsive landing pages, and implemented analytics tracking.",
    architecture: {
      note: "High-level view of my contribution; confidential internal architecture is not represented.",
      steps: [
        "Learner and program journeys",
        "React / Redux LMS features",
        "REST API integrations",
        "Program pages and analytics",
      ],
    },
    challenges: [
      "Maintaining shared LMS UI across a large active user base.",
      "Building responsive pages for varied university program content.",
      "Supporting product iteration with API integrations and analytics tracking.",
    ],
    decisions: [
      "Created 25+ shared components to accelerate feature delivery.",
      "Used React.js and Redux for the LMS and integrated REST APIs.",
      "Designed responsive landing pages for IIT, IIM, and US university programs.",
    ],
    stack: ["React.js", "Redux", "REST APIs", "Responsive UI", "Analytics"],
    experienceSlug: "learning-management-system",
  },
] as const;

export const engineeringTopics = [
  {
    title: "Frontend architecture",
    description:
      "Component boundaries, reusable UI, state management, and maintainable application structure.",
    status: "Exploring",
  },
  {
    title: "Performance engineering",
    description:
      "Practical performance work with lazy loading, code splitting, caching, and responsive delivery.",
    status: "Field notes",
  },
  {
    title: "APIs and system design",
    description:
      "Growing deeper in API design, authentication, monoliths, and microservices architecture.",
    status: "Learning",
  },
  {
    title: "Accessible product UI",
    description:
      "Building inclusive, responsive interfaces with attention to cross-browser behavior.",
    status: "Practice",
  },
] as const;
