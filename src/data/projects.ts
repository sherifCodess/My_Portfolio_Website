import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "applynow",
    slug: "applynow",
    title: "ApplyNow",
    category: "Application Platform",
    year: "2026",
    shortDescription:
      "A complete application-tracking experience that takes users from submission to status updates and final administrative verification.",
    description:
      "ApplyNow is a fullstack application for managing submissions, tracking application status and giving administrators a focused review workflow.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "TypeScript", "Prisma ORM", "Tailwind CSS"],
    stack: [
      { label: "Frontend", items: ["React", "JavaScript", "Vite", "Tailwind CSS", "React Router", "Context API", "Axios"] },
      { label: "Backend", items: ["Node.js", "TypeScript", "Express", "Zod", "Prisma ORM", "PostgreSQL", "Server-managed sessions"] }
    ],
    liveUrl: "https://apply-now-three.vercel.app",
    githubUrl: "https://github.com/sherifCodess/ApplyNow.git",
    featured: true,
    accent: "teal",
    images: [
      { src: "/images/projects/applynow-home.png", alt: "ApplyNow landing page", label: "Landing page" },
      { src: "/images/projects/applynow-signin.png", alt: "ApplyNow sign in page", label: "Sign in" }
    ],
    problem:
      "Applicants need a clear journey from starting an application to understanding exactly where their submission stands, while administrators need a practical review workflow.",
    solution:
      "ApplyNow connects the application journey, status tracking and administrative review into one responsive interface with clear navigation and shared application state.",
    contributionHeading: "Problems I solved",
    contribution: [
      "Designed and built the application end to end, from the React interface to the Express API.",
      "Built the multi-step application flow and validation.",
      "Implemented applicant and administrative dashboard interfaces.",
      "Built the Express and TypeScript backend API on PostgreSQL with Prisma ORM, replacing the mock JSON Server with a real database and version-controlled migrations.",
      "Implemented server-managed session authentication with HTTP-only cookies, Argon2 password hashing, email verification and role-based access for students and admins.",
      "Connected the React frontend to the live API through an Axios client, validating requests with Zod and enforcing the one-pending-application rule in both the API and the database.",
      "Implemented routing and reusable components.",
      "Wrote automated tests across the stack with Vitest, React Testing Library and Supertest, covering form validation, authentication, sessions and authorization."
    ],
    features: [
      "Application submission",
      "Multi-step workflow",
      "Application status tracking",
      "Applicant dashboard",
      "Admin dashboard",
      "Application verification",
      "Form validation"
    ]
  },
  {
    id: "safenest",
    slug: "safenest",
    title: "SafeNest",
    category: "Personal Finance",
    year: "2026",
    shortDescription:
      "A collaborative finance product helping Nigerians plan everyday expenses, bills and savings goals for future needs.",
    description:
      "SafeNest helps users plan and manage everyday expenses and bills while setting savings goals. The product was developed by a three-developer team, with my work focused heavily on the user-facing experience.",
    role: "Frontend Developer",
    team: "3 developers",
    technologies: ["Next.js", "TypeScript", "API Integration", "Reusable Components", "Figma"],
    liveUrl: "https://safenest-mu.vercel.app",
    githubUrl: "https://github.com/Eyinadepeter/Safenest.git",
    featured: true,
    accent: "gold",
    images: [
      { src: "/images/projects/safenest-home.png", alt: "SafeNest landing page", label: "Landing page" },
      { src: "/images/projects/safenest-settings.png", alt: "SafeNest settings page", label: "Settings" }
    ],
    problem:
      "Users need a simple way to turn a future financial goal into a practical contribution plan while also managing everyday expenses and bills.",
    solution:
      "SafeNest lets users define a goal, target amount and deadline, choose weekly or monthly contributions and receive a proposed plan.",
    contribution: [
      "Built the entire landing-page experience from the supplied Figma design.",
      "Implemented the Calculate My Plan feature and its user input flow.",
      "Worked on API integration and application navigation.",
      "Built reusable frontend components.",
      "Built the entire Settings page experience.",
      "Collaborated with the other developers in the three-person team."
    ],
    features: [
      "Goal planning",
      "Expense and bill management",
      "Savings planning",
      "Calculate My Plan",
      "Weekly or monthly contributions",
      "Proposed savings plan",
      "Settings management"
    ]
  },
  {
    id: "docuchat",
    slug: "docuchat",
    title: "DocuChat",
    category: "AI Document Research",
    year: "2026",
    status: "In progress",
    shortDescription:
      "An AI document research workspace. Add PDF, text or Markdown files and ask questions about them, with a React interface on an Express API.",
    description:
      "DocuChat is a full-stack workspace for asking questions about your own documents. A React frontend handles uploads, conversations and research, backed by an Express API with token authentication and role-based permissions. It is still in progress, and live AI is limited to approved demo accounts.",
    role: "Full-Stack Developer",
    technologies: ["React", "TypeScript", "Node.js", "Express", "Prisma", "JWT", "BullMQ", "PostgreSQL"],
    liveUrl: "https://docuchat-workspace.pages.dev",
    githubUrl: "https://github.com/sherifCodess/DocuChat.git",
    featured: true,
    accent: "blue",
    images: [
      { src: "/images/projects/docuchat-workspace.png", alt: "DocuChat workspace with a question box and document library", label: "Workspace" }
    ],
    terminal: {
      title: "docuchat-api: example requests",
      lines: [
        { kind: "cmd", text: "curl -X POST localhost:3000/api/v1/auth/login \\" },
        { kind: "cmd", text: "  -H \"Content-Type: application/json\" \\" },
        { kind: "cmd", text: "  -d '{\"email\":\"user@example.com\",\"password\":\"********\"}'" },
        { kind: "out", text: "{ \"accessToken\": \"eyJ...\", \"refreshToken\": \"...\", \"user\": { ... } }" },
        { kind: "gap", text: "" },
        { kind: "cmd", text: "curl -X POST localhost:3000/api/v1/documents \\" },
        { kind: "cmd", text: "  -H \"Authorization: Bearer $TOKEN\" \\" },
        { kind: "cmd", text: "  -d '{\"title\":\"Q3 Report\",\"content\":\"...\"}'" },
        { kind: "out", text: "201 { \"success\": true, \"data\": { \"status\": \"pending\", ... } }" },
        { kind: "gap", text: "" },
        { kind: "cmd", text: "curl -X POST localhost:3000/api/v1/conversations/$ID/messages \\" },
        { kind: "cmd", text: "  -H \"Authorization: Bearer $TOKEN\" \\" },
        { kind: "cmd", text: "  -d '{\"content\":\"Summarise the key findings\"}'" },
        { kind: "out", text: "201 { \"success\": true, \"data\": { ... } }" }
      ]
    },
    problem:
      "Answering questions about a document means managing who can see it, tracking it as it is processed and keeping the conversation history that goes with it.",
    solution:
      "DocuChat separates the API into routes, services and a database layer, so authentication, permissions, documents and conversations each have a clear place and can be tested on their own.",
    contribution: [
      "Built the React workspace for uploading documents, asking questions and browsing conversations.",
      "Designed and built the API with a routes, services and database layered structure.",
      "Implemented registration, login and refresh-token rotation with JWT.",
      "Added role-based permissions that control access to each endpoint.",
      "Built document and conversation endpoints with validation, pagination and search.",
      "Documented the API with Swagger and wrote unit and integration tests."
    ],
    features: [
      "JWT authentication with refresh tokens",
      "Role-based permissions",
      "Document management with status tracking",
      "Conversations and messages",
      "Request validation",
      "Interactive Swagger API docs",
      "Unit and integration tests"
    ]
  }
];

export const featuredProjects = projects.filter((project) => project.featured);
