import {
  Braces,
  Cloud,
  Database,
  FlaskConical,
  Gamepad2,
  Layers,
  PanelsTopLeft,
  Server,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { skillCategories } from "@/data/skills";
import type { SkillIcon } from "@/types";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/animation/Reveal";

const icons: Record<SkillIcon, LucideIcon> = {
  languages: Braces,
  frontend: PanelsTopLeft,
  state: Layers,
  backend: Server,
  mobile: Smartphone,
  game: Gamepad2,
  database: Database,
  cloud: Cloud,
  testing: FlaskConical,
};

/** Every skill name once, for the ticker. */
const allSkills = skillCategories.flatMap((category) => category.skills.map((skill) => skill.name));

export function Skills() {
  return (
    <Section
      id="skills"
      index="05"
      label="Inventory"
      heading="Tools in the inventory"
      intro="Grouped by where each tool sits in a system, without arbitrary percentage bars."
      tone="deep"
      edge="notch"
    >
      {/* Ticker: decorative, the same names are listed below. */}
      <div aria-hidden="true" className="-mx-5 mb-12 -rotate-1 overflow-hidden bg-accent py-3 sm:-mx-8 lg:-mx-12">
        <div className="animate-marquee flex w-max gap-8 font-display text-xl whitespace-nowrap text-on-accent uppercase">
          {[...allSkills, ...allSkills].map((name, index) => (
            <span key={`${name}-${index}`} className="flex items-center gap-8">
              {name}
              <span className="size-2.5 rotate-45 bg-on-accent" />
            </span>
          ))}
        </div>
      </div>

      <Reveal stagger={0.05} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category) => {
          const Icon = icons[category.id];
          return (
            <section
              key={category.id}
              aria-labelledby={`skills-${category.id}`}
              className="border-t-[6px] border-accent bg-surface p-6 shadow-[0_8px_0_0_rgba(0,0,0,0.25)] sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center bg-accent text-on-accent">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 id={`skills-${category.id}`} className="font-display text-lg uppercase">
                  {category.title}
                </h3>
              </div>

              <ul className="mt-6 space-y-1">
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    data-hover-sound
                    className="group/skill -mx-2 px-2 py-2 transition-colors duration-200 hover:bg-bg-deep"
                  >
                    <p className="flex items-center gap-3 text-[0.9375rem] font-bold">
                      <span
                        aria-hidden="true"
                        className="flex size-10 shrink-0 items-center justify-center border-2 border-line-strong bg-bg-deep font-display text-sm text-muted transition-colors duration-200 group-hover/skill:border-accent group-hover/skill:bg-accent group-hover/skill:text-on-accent"
                      >
                        {skill.code}
                      </span>
                      <span>
                        {skill.name}
                        <span className="block text-sm font-medium text-muted">{skill.description}</span>
                      </span>
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </Reveal>
    </Section>
  );
}
