import { staticHighlights } from "@/data/about";
import { getExperience } from "@/lib/experience";
import { Reveal } from "@/components/animation/Reveal";

/** Player stats: experience as a level with an XP bar, plus three facts. */
export async function Highlights() {
  const experience = await getExperience();
  const level = String(experience.level).padStart(2, "0");

  return (
    <div aria-label="Professional highlights" role="group">
      <Reveal stagger={0.08} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="border-[3px] border-accent bg-bg-deep/85 p-6 shadow-[8px_8px_0_0_var(--accent)]">
          <p className="label-mono text-accent-text">Player level</p>
          <p className="mt-3 flex items-baseline gap-3">
            <span className="font-display text-5xl tracking-tight uppercase">Lv {level}</span>
          </p>
          <p className="mt-1 text-sm font-semibold text-muted">{experience.label} of professional work</p>
          <div
            role="img"
            aria-label={`${experience.monthsIntoLevel} of 12 months completed toward level ${experience.level + 1}`}
            className="mt-4 flex gap-1"
          >
            {Array.from({ length: 12 }, (_, month) => (
              <span
                key={month}
                className={month < experience.monthsIntoLevel ? "h-3 flex-1 bg-accent" : "h-3 flex-1 bg-line-strong"}
              />
            ))}
          </div>
          <p className="label-mono mt-2 text-[0.625rem] text-muted">XP {experience.monthsIntoLevel}/12 to next level</p>
        </div>

        {staticHighlights.map((item, index) => (
          <div key={item.value} className="border-[3px] border-line-strong bg-bg-deep/85 p-6 transition-colors duration-300 hover:border-accent">
            <p className="label-mono text-accent-text">Stat 0{index + 1}</p>
            <p className="mt-3 font-display text-[1.75rem] leading-none tracking-tight uppercase">{item.value}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.label}</p>
          </div>
        ))}
      </Reveal>
    </div>
  );
}
