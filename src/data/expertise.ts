import type { ExpertiseArea } from "@/types";

export const expertise: ExpertiseArea[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    summary:
      "Responsive interfaces with a clear component architecture and predictable state.",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Ant Design",
      "Redux",
      "Zustand",
    ],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    summary:
      "Modular REST APIs with authentication, role-based access and tenant isolation.",
    technologies: ["Node.js", "NestJS", "Express.js", "REST APIs", "JWT", "RBAC", "SSO", "Multi-tenant"],
  },
  {
    id: "mobile",
    title: "Mobile and IoT",
    summary:
      "Cross-platform apps that scan, connect to and control devices over Bluetooth Low Energy.",
    technologies: ["React Native", "Android", "iOS", "BLE", "GATT"],
  },
  {
    id: "game",
    title: "Interactive Game Development",
    summary:
      "WebGL-rendered 2D games with scene management and configuration-driven themes.",
    technologies: ["PixiJS", "React", "WebGL", "Animation systems", "Scene management"],
  },
  {
    id: "cloud",
    title: "Cloud and Developer Tools",
    summary: "Automated build and deployment, cloud asset delivery and end-to-end tests.",
    technologies: ["Cloudflare R2", "CI/CD", "Git", "PostgreSQL", "Cypress"],
  },
];
