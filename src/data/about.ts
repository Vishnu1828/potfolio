import type { Highlight, Principle } from "@/types";

/** The first highlight (years of experience) is computed from `site.careerStart`. */
export const staticHighlights: Highlight[] = [
  { value: "4 domains", label: "iGaming, IoT, HR-Tech and Payroll" },
  { value: "Full-stack", label: "Interface, API, database and deployment" },
  { value: "Cross-platform", label: "Web, Android and iOS from shared skills" },
];

export const about = {
  heading: "More than a frontend developer.",
  paragraphs: [
    "I build complete software solutions. A typical piece of my work starts at the user interface and continues through the backend API, the database schema behind it, the mobile app that talks to a device over Bluetooth, and the pipeline that ships it.",
    "That range comes from the work itself: theme-based 2D casino games in React and PixiJS, a React Native app that controls IoT hardware over BLE, a multi-tenant HRMS platform with dynamic roles on NestJS and PostgreSQL, and a payroll system that automates salary calculations.",
    "Working across the stack means I can reason about a feature end to end, and make the trade-offs between layers deliberately.",
  ],
  principles: [
    {
      title: "Engineering mindset",
      description: "Understand the system first, then write the smallest design that serves it.",
    },
    {
      title: "Problem solving",
      description: "Break unclear requirements into concrete, testable pieces of work.",
    },
    {
      title: "Scalable architecture",
      description: "Multi-tenant data models, modular APIs and configuration-driven frontends.",
    },
    {
      title: "Maintainable code",
      description: "Typed boundaries, clear separation of layers and reusable components.",
    },
    {
      title: "Cross-functional collaboration",
      description: "Working with designers, QA and product to turn intent into shipped software.",
    },
    {
      title: "Continuous learning",
      description: "From web to backend, mobile, BLE and game rendering as each project required.",
    },
  ] satisfies Principle[],
};
