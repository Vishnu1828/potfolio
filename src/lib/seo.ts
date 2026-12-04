import { site } from "@/data/site";

/** schema.org Person. `sameAs` lists only the profiles that are configured. */
export function personJsonLd() {
  const sameAs = [site.social.github, site.social.linkedin].filter((url): url is string => Boolean(url));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: site.title,
    description: site.seoDescription,
    worksFor: { "@type": "Organization", name: site.company },
    address: { "@type": "PostalAddress", addressRegion: "Tamil Nadu", addressCountry: "IN" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Panimalar Institute of Technology" },
    knowsAbout: ["React", "Next.js", "NestJS", "React Native", "Bluetooth Low Energy", "PixiJS", "TypeScript"],
    ...(site.social.email ? { email: `mailto:${site.social.email}` } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** Serialise JSON-LD safely for an inline <script>. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
