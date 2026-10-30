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
      "ApplyNow is a full frontend application flow for managing submissions, tracking application status and giving administrators a focused review workflow.",
    role: "Frontend Developer",
    technologies: ["React", "JavaScript", "Tailwind CSS", "React Router", "Context API", "Axios", "Vitest"],
    liveUrl: "https://apply-now-three.vercel.app",
    githubUrl: "https://github.com/sherifCodess/ApplyNow.git",
    featured: true,
    accent: "teal",
    images: [
      { src: "/images/projects/applynow-home.png", alt: "ApplyNow application interface", label: "Application flow" },
      { src: "/images/projects/applynow-admin.png", alt: "ApplyNow admin dashboard", label: "Admin dashboard" }
    ],
    problem:
      "Applicants need a clear journey from starting an application to understanding exactly where their submission stands, while administrators need a practical review workflow.",
    solution:
      "ApplyNow connects the application journey, status tracking and administrative review into one responsive interface with clear navigation and shared application state.",
    contribution: [
      "Designed and implemented the frontend application experience.",
      "Built the multi-step application flow and validation.",
      "Implemented applicant and administrative dashboard interfaces.",
      "Integrated frontend API requests with Axios and JSON Server during development.",
      "Implemented routing and reusable components.",
      "Added frontend tests for important validation and application behavior."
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
    category: "AI Backend",
    year: "2026",
    status: "In progress",
    shortDescription:
      "An AI-powered document Q&A backend. Users add documents and start conversations about them through a secure REST API with role-based access.",
    description:
      "DocuChat is a backend API for asking questions about your own documents. Users sign up, add documents and hold conversations through a layered Express service with token authentication, role-based permissions and interactive API docs. It is still being built, and there is no frontend yet.",
    role: "Backend Developer",
    technologies: ["Node.js", "Express", "TypeScript", "Prisma", "JWT", "BullMQ"],
    githubUrl: "https://github.com/sherifCodess/DocuChat.git",
    featured: true,
    accent: "blue",
    images: [],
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
