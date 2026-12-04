import { education, experience } from "@/data/experience";
import { formatPeriod } from "@/lib/dates";
import { Container } from "@/components/ui/Container";
import { Section, SectionShell } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/animation/Reveal";
import { TimelineProgress } from "@/components/animation/TimelineProgress";

export function Experience() {
  return (
    <Section id="experience" index="06" label="Career" heading="Where the work happened" tone="navy" edge="slant-up">
      <div className="lg:grid lg:grid-cols-12 lg:gap-8">
        <TimelineProgress className="lg:col-span-10 lg:col-start-2">
          <ol className="space-y-12">
            {experience.map((entry) => (
              <li key={entry.role} className="relative pl-12 sm:pl-16">
                <span
                  aria-hidden="true"
                  className="absolute top-3 left-0 flex size-[18px] rotate-45 items-center justify-center border-[3px] border-accent bg-bg"
                >
                  {entry.end ? null : <span className="size-1.5 bg-accent" />}
                </span>

                <Reveal stagger={0.06}>
                  <div className="border-l-[6px] border-accent bg-surface p-6 shadow-[0_8px_0_0_rgba(0,0,0,0.25)] sm:p-8">
                    <p className="label-mono flex flex-wrap items-center gap-3 text-accent-text">
                      {formatPeriod(entry.start, entry.end)}
                      {entry.end ? null : (
                        <span className="bg-accent px-2 py-0.5 text-[0.625rem] text-on-accent">Current</span>
                      )}
                    </p>
                    <h3 className="text-subheading mt-3">{entry.role}</h3>
                    <p className="mt-1 font-bold text-muted">{entry.company}</p>
                    <p className="mt-5 max-w-3xl leading-relaxed">{entry.summary}</p>
                    <ul className="mt-5 max-w-3xl space-y-3">
                      {entry.points.map((point) => (
                        <li key={point} className="flex gap-3 text-[0.9375rem] leading-relaxed text-muted">
                          <span aria-hidden="true" className="mt-[0.55em] size-2 shrink-0 rotate-45 bg-accent" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                      {entry.tags.map((tag) => (
                        <li key={tag}>
                          <Tag>{tag}</Tag>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </TimelineProgress>
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <SectionShell id="education" tone="deep" edge="slant-down" labelledBy="education-heading" className="py-20 md:py-24">
      <Container>
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-3">
            <p className="label-mono flex items-center gap-3 text-accent-text">
              <span>08</span>
              <span aria-hidden="true" className="h-[3px] w-10 bg-accent" />
            </p>
            <h2 id="education-heading" className="mt-4 font-display text-3xl uppercase">
              <span className="highlight">Education</span>
            </h2>
          </div>
          <div className="flex flex-col gap-4 border-l-[6px] border-accent bg-surface p-6 sm:flex-row sm:items-end sm:justify-between lg:col-span-9">
            <div>
              <p className="text-subheading">
                {education.degree} <span className="text-muted">— {education.field}</span>
              </p>
              <p className="mt-2 font-semibold text-muted">
                {education.institution}, {education.location}
              </p>
            </div>
            <p className="label-mono shrink-0 text-muted sm:text-right">
              {education.period}
              <span className="mt-1 block text-base text-accent-text">{education.grade}</span>
            </p>
          </div>
        </Reveal>
      </Container>
    </SectionShell>
  );
}
