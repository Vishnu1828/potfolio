import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    skills: [
      { name: "TypeScript", code: "Ts", description: "Typed code across web, backend and games" },
      { name: "JavaScript", code: "Js", description: "The runtime language behind every layer" },
      { name: "HTML", code: "Ht", description: "Semantic, accessible markup" },
      { name: "CSS / SCSS", code: "Cs", description: "Responsive layouts and design systems" },
      { name: "SQL", code: "Sq", description: "Relational queries and schema work" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "React", code: "Re", description: "Component-driven user interfaces" },
      { name: "Next.js", code: "Nx", description: "Server rendering and routing for React" },
      { name: "React Router", code: "Rr", description: "Client-side routing and route guards" },
      { name: "Tailwind CSS", code: "Tw", description: "Utility-first styling" },
      { name: "Ant Design", code: "Ad", description: "Enterprise UI components" },
    ],
  },
  {
    id: "state",
    title: "State management",
    skills: [
      { name: "Redux and Redux-Saga", code: "Rx", description: "Predictable global state and side effects" },
      { name: "Zustand", code: "Zu", description: "Lightweight stores for focused state" },
      { name: "React Context and custom hooks", code: "Cx", description: "Shared logic without extra libraries" },
      { name: "React Query and Axios", code: "Rq", description: "Server state and REST API integration" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { name: "Node.js", code: "Nd", description: "Server-side JavaScript runtime" },
      { name: "NestJS", code: "Ns", description: "Modular, typed backend architecture" },
      { name: "Express.js", code: "Ex", description: "Minimal HTTP services" },
      { name: "REST APIs", code: "Ap", description: "Resource-oriented API design" },
      { name: "JWT, RBAC and SSO", code: "Au", description: "Authentication and access control" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    skills: [
      { name: "React Native", code: "Rn", description: "One codebase for Android and iOS" },
      { name: "react-native-ble-plx", code: "Bl", description: "Bluetooth Low Energy communication" },
      { name: "nRF Connect", code: "Nf", description: "GATT server simulation and debugging" },
    ],
  },
  {
    id: "game",
    title: "Game development",
    skills: [
      { name: "PixiJS", code: "Px", description: "2D rendering engine for the web" },
      { name: "WebGL rendering", code: "Gl", description: "GPU-accelerated scenes and animation" },
    ],
  },
  {
    id: "database",
    title: "Database",
    skills: [{ name: "PostgreSQL", code: "Pg", description: "Relational schema design and queries" }],
  },
  {
    id: "cloud",
    title: "Cloud and DevOps",
    skills: [
      { name: "Cloudflare R2", code: "R2", description: "Object storage for asset delivery" },
      { name: "CI/CD pipelines", code: "Ci", description: "Automated build and deployment" },
      { name: "Git", code: "Gt", description: "Version control and collaboration" },
    ],
  },
  {
    id: "testing",
    title: "Testing",
    skills: [{ name: "Cypress", code: "Cy", description: "End-to-end browser testing" }],
  },
];
