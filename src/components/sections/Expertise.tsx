import { expertise } from "@/data/expertise";
import type { ExpertiseId } from "@/types";
import { cn } from "@/lib/cn";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/animation/Reveal";
import { ExpertiseVisual } from "@/components/visuals/ExpertiseVisual";

/** Bento placement on the 6-column desktop grid. */
const spans: Record<ExpertiseId, string> = {
  frontend: "lg:col-span-3",
  backend: "lg:col-span-3",
  mobile: "lg:col-span-2",
  game: "lg:col-span-2",
  cloud: "md:col-span-2 lg:col-span-2",
};

export function Expertise() {
  return (
    <Section
      id="expertise"
      index="02"
      label="Expertise"
      heading="Five disciplines, one engineer"
      intro="The areas I work in day to day, and the tools I use in each."
      tone="navy"
      edge="notch"
    >
      <Reveal stagger={0.07} className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
        {expertise.map((area, index) => (
          <article
            key={area.id}
            className={cn(
              "group relative flex flex-col border-t-[6px] border-accent bg-surface shadow-[0_8px_0_0_rgba(0,0,0,0.25)] transition-transform duration-300 ease-out-expo hover:-translate-y-1.5",
              spans[area.id],
            )}
          >
            <div className="border-b-2 border-line bg-bg-deep/60">
              <ExpertiseVisual id={area.id} />
            </div>
            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <p className="label-mono text-accent-text">Class 0{index + 1}</p>
              <h3 className="text-subheading mt-2">{area.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{area.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2 pt-1" aria-label={`${area.title} technologies`}>
                {area.technologies.map((technology) => (
                  <li key={technology}>
                    <Tag>{technology}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
