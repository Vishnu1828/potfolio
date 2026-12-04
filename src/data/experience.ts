import type { EducationEntry, ExperienceEntry } from "@/types";

export const experience: ExperienceEntry[] = [
  {
    role: "Associate Software Engineer",
    company: "Flyers Soft Pvt Ltd",
    start: "2023-01",
    end: null,
    summary:
      "Full-stack engineering across web, backend, mobile and game development in the iGaming, IoT, HR-Tech and Payroll domains.",
    points: [
      "Games: architecting the frontend of a theme-based 2D casino game with PixiJS and React, with a CI/CD pipeline and Cloudflare R2 for build and asset delivery.",
      "Mobile: building a cross-platform React Native app for Android and iOS with Bluetooth Low Energy IoT integration and secure login.",
      "Web: developed responsive applications in React and Next.js with Ant Design, Tailwind CSS and SCSS; managed state with Redux, Redux-Saga, Zustand and React Context; integrated REST APIs with Axios and React Query.",
      "Backend: developed services in Node.js (Express) and NestJS with JWT authentication, RBAC and a modular API architecture.",
      "Architecture: designed a multi-tenant system in which one database serves multiple frontend apps, with SSO-based login for shared access control.",
      "Quality: collaborated with cross-functional teams to deliver tested, scalable features, and wrote end-to-end tests with Cypress.",
    ],
    tags: ["React", "Next.js", "NestJS", "React Native", "PixiJS", "PostgreSQL"],
  },
  {
    role: "UI Developer Intern",
    company: "Flyers Soft Pvt Ltd",
    start: "2022-10",
    end: "2022-12",
    summary: "Front-end development of responsive websites.",
    points: [
      "Developed responsive static websites using HTML, CSS and JavaScript.",
      "Built React components and layouts, translating design mockups into user-friendly interfaces.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "React"],
  },
];

export const education: EducationEntry = {
  degree: "Bachelor of Engineering",
  field: "Electrical and Electronics Engineering",
  institution: "Panimalar Institute of Technology",
  location: "Chennai",
  period: "2017–2021",
  grade: "CGPA 8.67/10",
};
