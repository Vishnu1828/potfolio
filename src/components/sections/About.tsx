import { ArrowDown } from "lucide-react";
import { about } from "@/data/about";
import { Container } from "@/components/ui/Container";
import { SectionShell } from "@/components/ui/Section";
import { buttonStyles } from "@/components/ui/button";
import { Reveal } from "@/components/animation/Reveal";
import { BigWord } from "@/components/animation/BigWord";
import { SectionLink } from "@/components/animation/SectionLink";
import { Highlights } from "./Highlights";

export function About() {
  return (
    <SectionShell id="about" tone="navy" edge="slant-up" backdrop="/images/world/view-2.jpg" labelledBy="about-heading" className="pb-24 md:pb-32">
      <div className="pt-10 md:pt-14">
        <BigWord>Full Stack</BigWord>
      </div>

      <Container className="mt-14 md:mt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal stagger={0.08} className="lg:col-span-7 lg:col-start-2">
            <p className="label-mono flex items-center gap-3 text-accent-text">
              <span>01</span>
              <span aria-hidden="true" className="h-[3px] w-10 bg-accent" />
              <span className="text-fg">About</span>
            </p>
            <h2 id="about-heading" className="text-heading mt-5">
              <span className="highlight">{about.heading}</span>
            </h2>
            <div className="mt-8 space-y-5">
              {about.paragraphs.map((paragraph, index) => (
                <p key={paragraph} className={index === 0 ? "text-lead font-semibold text-fg" : "leading-relaxed text-muted"}>
                  {paragraph}
                </p>
              ))}
            </div>
            <SectionLink section="experience" className={buttonStyles({ className: "mt-9" })}>
              Career
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </SectionLink>
          </Reveal>

          <Reveal stagger={0.06} className="space-y-3 lg:col-span-3 lg:col-start-10">
            <p className="label-mono text-accent-text">How I work</p>
            {about.principles.map((principle) => (
              <div key={principle.title} className="border-l-[5px] border-accent bg-bg-deep/70 px-4 py-3">
                <h3 className="font-display text-[0.9375rem] uppercase">{principle.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{principle.description}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="mt-20">
          <Highlights />
        </div>
      </Container>
    </SectionShell>
  );
}
