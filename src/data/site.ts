import type { SiteConfig } from "@/types";

/**
 * Single source of truth for identity, links and SEO copy.
 *
 * Set a social link to `null` to hide it everywhere on the site.
 */
export const site: SiteConfig = {
  name: "Vishnu R",
  wordmark: "VISHNU.R",
  title: "Full Stack Software Engineer",
  seoTitle: "Vishnu R | Full Stack Software Engineer",
  seoDescription:
    "Full Stack Software Engineer specializing in React, Next.js, NestJS, React Native, IoT integration and interactive 2D game development.",
  location: "Tamil Nadu, India",
  company: "Flyers Soft Pvt Ltd",
  summary: [
    "Full Stack Software Engineer experienced in building scalable web applications, mobile applications, backend services and interactive 2D games using React, Next.js, React Native, Node.js, NestJS and PixiJS.",
    "Experienced across iGaming, IoT, HR-Tech and Payroll domains, with expertise in authentication, role-based access control, multi-tenant systems, BLE communication and frontend architecture.",
  ],
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, ""),
  resumePath: "/resume.pdf",
  resumeFileName: "Vishnu-R-Resume.pdf",
  careerStart: "2023-01",
  social: {
    email: "vishnuravichandran78@gmail.com",
    github: "https://github.com/Vishnu1828",
    linkedin: "https://www.linkedin.com/in/vishnu-r-570b6418b/",
  },
};
