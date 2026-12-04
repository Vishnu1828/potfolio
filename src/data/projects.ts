import type { Project } from "@/types";

/**
 * Case-study content.
 *
 * Everything here is derived from the resume. No metrics, client names or
 * proprietary details are included. Edit the text here; the UI reads it.
 */
export const projects: Project[] = [
  {
    slug: "casino-game-platform",
    ongoing: true,
    title: "Theme-Based 2D Casino Game Platform",
    domain: "iGaming",
    tagline: "One reusable game architecture, many themes, driven by configuration.",
    overview:
      "A platform for 2D casino games in which the game logic and rendering are written once and each new theme is delivered as configuration and assets. React owns the interface around the game; PixiJS owns the WebGL canvas.",
    problem:
      "Building every themed game as its own codebase duplicates rendering, state and loading logic, and makes each new theme a fresh engineering effort. The platform needed a structure where a theme is data, the game core is shared, and UI work never has to reach into the render loop.",
    responsibilities: [
      "Designed the complete frontend game architecture, separating the PixiJS rendering layer (game canvas, animations) from the React UI layer (menus, HUD, controls).",
      "Built the theme setup in which each theme's assets, symbols, sounds and layout are driven by configuration, so new themes need no change to core game logic.",
      "Set up the full game codebase structure, including scene management, asset loading and game state handling.",
      "Configured a CI/CD pipeline that builds and deploys game builds automatically on every merge.",
      "Implemented a Cloudflare R2 bucket flow to store and serve game builds and theme assets.",
    ],
    challenges: [
      {
        title: "Two rendering models in one screen",
        detail:
          "React re-renders declaratively while PixiJS draws imperatively every frame. Letting either one drive the other leads to wasted renders or stale visuals.",
      },
      {
        title: "Themes without code changes",
        detail:
          "A new theme changes artwork, layout and presentation. The game core has to read all of that from configuration instead of branching on theme names.",
      },
      {
        title: "Asset weight",
        detail:
          "Game assets are large compared with application code, so loading has to be staged per scene and served from storage built for it.",
      },
    ],
    solution: [
      "The PixiJS application runs as an isolated rendering layer. React renders the surrounding interface and communicates with the game through shared game state, so neither layer depends on the other's lifecycle.",
      "Each theme is described by configuration. The same scenes, animation systems and state handling read that configuration at start-up, which makes the game architecture reusable across themes.",
      "A scene manager controls which scene is active and what it needs loaded. Assets are delivered from Cloudflare R2, and a CI/CD pipeline builds and deploys automatically.",
    ],
    architecture: {
      summary:
        "React and PixiJS sit side by side over a shared game state, with themes and assets supplied from outside the code.",
      layers: [
        { label: "Interface", nodes: ["React UI layer", "Controls and overlays"] },
        { label: "State", nodes: ["Game state", "Theme configuration"] },
        { label: "Rendering", nodes: ["PixiJS scenes", "Scene manager", "Asset loader"] },
        { label: "Delivery", nodes: ["CI/CD pipeline", "Cloudflare R2 assets"] },
      ],
    },
    stack: ["React", "PixiJS", "TypeScript", "Cloudflare R2", "CI/CD"],
    features: [
      "Separation of React UI and PixiJS rendering layers",
      "Configuration-driven themes",
      "Reusable game architecture",
      "Scene management",
      "Asset loading",
      "Game state handling",
      "Automated build and deployment",
      "Cloud-based asset delivery",
    ],
    outcomes: [
      "A single game architecture reused across themes through configuration.",
      "UI and rendering code that can be changed independently of each other.",
      "Builds and deployments that run through an automated pipeline.",
      "Game assets served from cloud storage instead of the application bundle.",
    ],
  },
  {
    slug: "iot-device-control",
    ongoing: true,
    title: "IoT Device Control Mobile Application",
    domain: "IoT",
    tagline: "A cross-platform app that finds, connects to and commands BLE devices.",
    overview:
      "A React Native application for Android and iOS that communicates with IoT hardware over Bluetooth Low Energy. It scans for devices, manages the connection, reads and writes GATT characteristics, sends device commands and shows battery level in real time.",
    problem:
      "Controlling a physical device from a phone depends on a wireless link that drops, on platform differences between Android and iOS, and on hardware that is not always on the developer's desk. The app needed dependable connection handling and a way to develop against the device protocol without waiting for hardware.",
    responsibilities: [
      "Built the application in React Native for Android and iOS.",
      "Implemented device scanning, pairing, connection handling and GATT characteristic read/write with react-native-ble-plx.",
      "Designed the BLE control flow for command handling, characteristic change notifications, real-time battery status and device data.",
      "Used nRF Connect to simulate a GATT server, so development and testing could proceed without physical hardware.",
    ],
    challenges: [
      {
        title: "Connection lifecycle",
        detail:
          "Scanning, connecting, discovering services and disconnecting are asynchronous steps that can each fail. The interface has to reflect the real state of the link at all times.",
      },
      {
        title: "One codebase, two platforms",
        detail:
          "Bluetooth behaves differently on Android and iOS. The communication layer has to present one consistent API to the rest of the app.",
      },
      {
        title: "Developing without hardware",
        detail:
          "Device protocol work cannot wait for physical units, so the peripheral side needed a stand-in during development.",
      },
    ],
    solution: [
      "BLE access is contained in a communication layer built on react-native-ble-plx that handles scanning, connection management and GATT reads and writes.",
      "Device commands are written to characteristics through that layer, and battery level is monitored in real time and reflected in the interface.",
      "A GATT server simulated with nRF Connect stood in for the peripheral, so characteristic reads, writes and command handling could be exercised from the app during development.",
    ],
    architecture: {
      summary:
        "Screens talk to a BLE communication layer, which talks to the device through GATT services and characteristics.",
      layers: [
        { label: "App", nodes: ["React Native screens", "Device and connection state"] },
        { label: "Communication", nodes: ["react-native-ble-plx", "Scan and connect", "Command handling"] },
        { label: "Protocol", nodes: ["GATT services", "Characteristics read/write"] },
        { label: "Peripheral", nodes: ["IoT device", "nRF Connect GATT server (simulation)"] },
      ],
    },
    stack: ["React Native", "react-native-ble-plx", "Android", "iOS", "nRF Connect"],
    features: [
      "BLE device scanning",
      "Connection management",
      "GATT characteristic read/write",
      "Device command handling",
      "Real-time battery monitoring",
      "Cross-platform mobile development",
      "GATT server simulation using nRF Connect",
    ],
    outcomes: [
      "One React Native codebase running on both Android and iOS.",
      "Device control and battery status available from the phone over BLE.",
      "Device communication developed and tested against a simulated GATT server.",
    ],
  },
  {
    slug: "hrms-saas-platform",
    ongoing: false,
    title: "HRMS SaaS Platform",
    domain: "HR-Tech",
    tagline: "A multi-tenant HR platform with roles each organisation defines for itself.",
    overview:
      "A software-as-a-service HR management system covering employee and leave management. Several organisations share one platform, each with its own data and its own roles and permissions.",
    problem:
      "A shared HR platform must keep every organisation's data separate, and a fixed list of roles never fits how each company is actually structured. The platform needed tenant isolation and access control that an organisation can configure without a code change.",
    responsibilities: [
      "Built the Employee Data Management and Leave Management modules: employee records, leave applications, approvals and attendance tracking.",
      "Developed backend APIs in Node.js and NestJS with JWT authentication, DTO-based validation and a modular architecture.",
      "Designed the PostgreSQL schema for employees, roles, leaves and timesheets, supporting dynamic role creation and multi-tenant access.",
      "Implemented RBAC across the stack, with route guards and role-based routing in the frontend matching backend permission levels.",
      "Created the responsive UI with React, Ant Design and custom hooks.",
    ],
    challenges: [
      {
        title: "Tenant isolation",
        detail:
          "Every request has to be resolved to a tenant, and every query has to stay inside that tenant's data.",
      },
      {
        title: "Roles as data",
        detail:
          "When organisations create their own roles, permissions can no longer be hard-coded. Access checks have to be evaluated against what is stored.",
      },
      {
        title: "Trustworthy input",
        detail:
          "HR data comes in through many endpoints. Each one needs its input validated before it reaches business logic.",
      },
    ],
    solution: [
      "The backend is organised into NestJS modules, one per area of the product, each exposing REST APIs. Incoming requests are validated through DTOs.",
      "Authentication uses JWT. Roles are created dynamically and stored in the database, and role-based access control checks each request against the permissions of the caller's role.",
      "The PostgreSQL schema is designed around tenants, so employees, leave records and roles all belong to an organisation.",
    ],
    architecture: {
      summary:
        "A React client calls modular NestJS APIs; every request passes authentication, access control and validation before reaching tenant-scoped data.",
      layers: [
        { label: "Client", nodes: ["React", "Ant Design"] },
        { label: "API boundary", nodes: ["JWT authentication", "RBAC checks", "DTO validation"] },
        { label: "Modules", nodes: ["Employee data", "Leave and approvals", "Attendance and timesheets", "Roles and permissions"] },
        { label: "Data", nodes: ["PostgreSQL", "Tenant-scoped schema"] },
      ],
    },
    stack: ["React", "Ant Design", "Axios", "Node.js", "NestJS", "PostgreSQL", "JWT"],
    features: [
      "Employee management",
      "Leave management",
      "Multi-tenant architecture",
      "Dynamic role creation",
      "Role-based access control",
      "Modular backend APIs",
      "DTO validation",
      "Database schema design",
    ],
    outcomes: [
      "Multiple organisations served from one platform with separated data.",
      "Roles and permissions that organisations define themselves.",
      "A modular API with validated input at every endpoint.",
    ],
  },
  {
    slug: "payroll-management-system",
    ongoing: false,
    title: "Automated Payroll Management System",
    domain: "Payroll and FinTech",
    tagline: "Payroll calculations, schedules and leave in one responsive interface.",
    overview:
      "A payroll management application that automates payroll calculations, handles employee leave and supports flexible payroll schedules, built as a responsive React front end over REST APIs.",
    problem:
      "Payroll done by hand is repetitive and error-prone, and it depends on leave data and pay schedules that differ between teams. The system needed to automate the calculation while staying secure and usable on any screen.",
    responsibilities: [
      "Developed the automated payroll system with employee leave management, flexible payroll schedules and automated calculations for multiple employees.",
      "Built the responsive UI with React and SCSS, using Redux for scalable state management.",
      "Integrated secure REST APIs with user authentication and role-based access to protect sensitive payroll data.",
    ],
    challenges: [
      {
        title: "Interdependent data",
        detail:
          "Payroll figures depend on leave records and on the schedule in use, so the interface has to keep those pieces of state consistent with each other.",
      },
      {
        title: "Sensitive information",
        detail:
          "Salary data must only be reachable by authenticated users with the right access.",
      },
      {
        title: "Dense screens on small devices",
        detail: "Payroll views are data-heavy and still need to work on smaller screens.",
      },
    ],
    solution: [
      "Redux holds payroll, leave and schedule data in one predictable store, so calculated values stay in step with the data they depend on.",
      "API integration goes through authenticated requests, and the interface applies access control to what each user can see and do.",
      "Layouts are built responsively with SCSS so the same screens adapt from desktop to mobile.",
    ],
    architecture: {
      summary:
        "React views read from a Redux store that is filled through an authenticated REST API layer.",
      layers: [
        { label: "Views", nodes: ["React screens", "Responsive SCSS layouts"] },
        { label: "State", nodes: ["Redux store", "Payroll, leave and schedule data"] },
        { label: "Integration", nodes: ["REST API client", "Authentication", "Access control"] },
        { label: "Services", nodes: ["Payroll REST APIs"] },
      ],
    },
    stack: ["React", "Redux", "SCSS", "REST APIs"],
    features: [
      "Automated payroll calculations",
      "Employee leave management",
      "Flexible payroll schedules",
      "Secure API integration",
      "Authentication and access control",
      "Responsive user interfaces",
    ],
    outcomes: [
      "Payroll calculations automated instead of performed by hand.",
      "Leave and payroll schedules managed in the same application.",
      "Interfaces that work across desktop and mobile screens.",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  const next = projects[(index + 1) % projects.length];
  // `projects` is a non-empty literal, so `next` always exists.
  return next ?? projects[0]!;
}
