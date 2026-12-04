import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { Project } from "@/types";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/animation/Reveal";
import { SectionShell } from "@/components/ui/Section";
import type { EdgeShape } from "@/components/ui/edges";
import { HeroIntro } from "@/components/animation/HeroIntro";
import { ProjectCover } from "@/components/visuals/ProjectCover";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

const blockEdges: EdgeShape[] = ["slant-up", "notch", "slant-down", "jagged"];

function Block({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  const id = `cs-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  const order = Number(label);
  return (
    <SectionShell
      tone={order % 2 === 0 ? "deep" : "navy"}
      edge={blockEdges[order % blockEdges.length]}
      labelledBy={id}
      className="py-16 md:py-20"
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-3">
            <p className="label-mono text-accent-text">{label}</p>
            <h2 id={id} className="mt-3 font-display text-2xl uppercase">
              <span className="highlight">{title}</span>
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8 lg:col-start-5" delay={0.05}>
            {children}
          </Reveal>
        </div>
      </Container>
    </SectionShell>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item} className="flex gap-4 leading-relaxed">
          <span aria-hidden="true" className="mt-[0.55em] size-2 shrink-0 rotate-45 bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  return (
    <article>
      <header className="relative overflow-hidden bg-accent pt-[calc(var(--nav-h)+3rem)] pb-24 md:pt-[calc(var(--nav-h)+5rem)] md:pb-32">
        <Container className="relative">
          <HeroIntro>
            <div data-hero-fade>
              <Link
                href="/#work"
                className="group inline-flex items-center gap-2 bg-bg-deep px-4 py-2 font-display text-sm text-fg uppercase transition-colors hover:bg-fg hover:text-bg-deep"
              >
                <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden="true" />
                All work
              </Link>
            </div>

            <p data-hero-fade className="label-mono mt-10 text-bg-deep">
              Mission file <span aria-hidden="true">/</span> {project.domain}
              {project.ongoing ? <span> / In progress</span> : null}
            </p>
            <h1 className="mt-5 max-w-[18ch] overflow-hidden pb-2 font-display text-[clamp(2.25rem,5.5vw,5rem)] leading-[0.95] tracking-[-0.035em] text-white uppercase text-hard-shadow">
              <span data-hero-line className="block">
                {project.title}
              </span>
            </h1>
            <p data-hero-fade className="text-lead mt-6 max-w-2xl font-semibold text-bg-deep">
              {project.tagline}
            </p>

            <dl data-hero-fade className="mt-12 grid gap-6 border-t-4 border-bg-deep pt-8 sm:grid-cols-3">
              <div>
                <dt className="label-mono text-bg-deep">Domain</dt>
                <dd className="mt-2 font-display text-lg text-bg-deep uppercase">{project.domain}</dd>
              </div>
              <div>
                <dt className="label-mono text-bg-deep">Role</dt>
                <dd className="mt-2 font-display text-lg text-bg-deep uppercase">Software Engineer</dd>
              </div>
              <div>
                <dt className="label-mono text-bg-deep">Stack</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {project.stack.map((technology) => (
                    <Tag key={technology} className="border-bg-deep bg-bg-deep text-fg">
                      {technology}
                    </Tag>
                  ))}
                </dd>
              </div>
            </dl>
          </HeroIntro>

          <Reveal className="mt-14" y={40}>
            <ProjectCover slug={project.slug} title={project.title} />
          </Reveal>
        </Container>
      </header>

      <Block label="01" title="Overview">
        <p className="text-lead">{project.overview}</p>
      </Block>

      <Block label="02" title="Problem">
        <p className="leading-relaxed text-muted">{project.problem}</p>
      </Block>

      <Block label="03" title="My responsibilities">
        <BulletList items={project.responsibilities} />
      </Block>

      <Block label="04" title="Technical challenges">
        <div className="grid gap-4 sm:grid-cols-2">
          {project.challenges.map((challenge) => (
            <div key={challenge.title} className="border-t-[5px] border-accent bg-bg-deep/70 p-5">
              <h3 className="font-display text-base uppercase">{challenge.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{challenge.detail}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block label="05" title="Engineering solution">
        <div className="space-y-5">
          {project.solution.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-muted first:text-fg">
              {paragraph}
            </p>
          ))}
        </div>
      </Block>

      <Block label="06" title="Architecture">
        <ArchitectureDiagram layers={project.architecture.layers} summary={project.architecture.summary} />
      </Block>

      <Block label="07" title="Key features">
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 border-b-2 border-line pb-3 font-semibold">
              <Check className="mt-1 size-4 shrink-0 text-accent-text" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      </Block>

      <Block label="08" title="Outcomes">
        <BulletList items={project.outcomes} />
        <p className="mt-8 text-sm leading-relaxed text-muted">
          This is professional work, so source code, screenshots and figures are not published here.
          The illustrations on this page are conceptual.
        </p>
      </Block>

      <nav aria-label="Next case study" className="relative bg-accent">
        <Link href={`/work/${next.slug}`} className="group block py-16 md:py-24">
          <Container className="flex items-end justify-between gap-8">
            <div>
              <p className="label-mono text-bg-deep">
                Next mission <span aria-hidden="true">/</span> {next.domain}
              </p>
              <p className="mt-4 max-w-[18ch] font-display text-[clamp(1.75rem,4vw,3.5rem)] leading-[1] text-white uppercase transition-transform duration-300 group-hover:translate-x-1">
                {next.title}
              </p>
            </div>
            <span className="mb-2 inline-flex size-16 shrink-0 items-center justify-center bg-bg-deep text-fg transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight className="size-5" aria-hidden="true" />
            </span>
          </Container>
        </Link>
      </nav>
    </article>
  );
}
