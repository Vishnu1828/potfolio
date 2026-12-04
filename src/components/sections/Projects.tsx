import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import type { Project } from "@/types";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { buttonStyles } from "@/components/ui/button";
import { Reveal } from "@/components/animation/Reveal";
import { Tilt } from "@/components/animation/Tilt";
import { ProjectCover } from "@/components/visuals/ProjectCover";

function MissionMeta({ project, index }: { project: Project; index: number }) {
  return (
    <p className="label-mono flex flex-wrap items-center gap-x-2 gap-y-2 text-accent-text">
      <span>Mission 0{index + 1}</span>
      <span aria-hidden="true">·</span>
      <span>{project.domain}</span>
      {project.ongoing ? (
        <span className="ml-1 inline-flex items-center gap-1.5 bg-accent px-2 py-0.5 text-[0.625rem] text-on-accent">
          <span className="animate-soft-blink size-1.5 bg-on-accent" aria-hidden="true" />
          In progress
        </span>
      ) : null}
    </p>
  );
}

export function Projects() {
  const [featured, ...rest] = projects;
  if (!featured) return null;

  return (
    <Section
      id="work"
      index="03"
      label="Missions"
      heading="Selected missions"
      intro="Four projects across four domains. Each has a mission file covering the problem, my role and the engineering behind it."
      tone="deep"
      edge="slant-down"
    >
      <Reveal y={40}>
        <div className="border-t-[6px] border-accent bg-surface p-5 shadow-[0_10px_0_0_rgba(0,0,0,0.3)] sm:p-8 lg:p-10">
          {/* Featured mission */}
          <article className="group relative grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <Tilt className="lg:col-span-7">
              <ProjectCover slug={featured.slug} title={featured.title} />
            </Tilt>
            <div className="lg:col-span-5">
              <MissionMeta project={featured} index={0} />
              <h3 className="mt-4 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.1]">
                <Link
                  href={`/work/${featured.slug}`}
                  className="text-title outline-none after:absolute after:inset-0 hover:text-accent-text focus-visible:after:outline-[3px] focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
                >
                  {featured.title}
                </Link>
              </h3>
              <p className="mt-5 leading-relaxed text-muted">{featured.tagline}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                {featured.stack.map((technology) => (
                  <li key={technology}>
                    <Tag>{technology}</Tag>
                  </li>
                ))}
              </ul>
              <span aria-hidden="true" className={buttonStyles({ variant: "secondary", className: "mt-8" })}>
                Open mission file
                <ArrowUpRight className="size-4" />
              </span>
            </div>
          </article>

          <div aria-hidden="true" className="my-10 h-[3px] bg-accent lg:my-12" />

          {/* Other missions */}
          <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
            {rest.map((project, index) => (
              <li key={project.slug}>
                <article className="group relative">
                  <Tilt max={5}>
                    <ProjectCover slug={project.slug} title={project.title} />
                  </Tilt>
                  <div className="mt-5">
                    <MissionMeta project={project} index={index + 1} />
                    <h3 className="mt-3 text-[1.375rem] leading-[1.15]">
                      <Link
                        href={`/work/${project.slug}`}
                        className="text-title outline-none after:absolute after:inset-0 hover:text-accent-text focus-visible:after:outline-[3px] focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{project.tagline}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
