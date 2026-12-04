import { ArrowDownRight } from "lucide-react";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { buttonStyles } from "@/components/ui/button";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { HeroIntro, heroOrder } from "@/components/animation/HeroIntro";
import { SectionLink } from "@/components/animation/SectionLink";
import { HeroWorld } from "@/features/world/HeroWorld";

export function Hero({ resumeHref }: { resumeHref: string | null }) {
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative isolate flex flex-col overflow-hidden bg-bg-deep lg:min-h-svh lg:pb-16"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-[1] hidden w-1/2 bg-gradient-to-r from-bg-deep/70 via-bg-deep/10 to-transparent lg:block" />

      <Container className="pointer-events-none relative z-[2] grid flex-1 items-center pt-[calc(var(--nav-h)+1.5rem)] pb-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] lg:pt-[calc(var(--nav-h)+2.5rem)] lg:pb-10">
        <HeroIntro className="pointer-events-auto">
          {/* Boxed card, offset on a navy frame */}
          <div data-hero-fade style={heroOrder(0)} className="border-[8px] border-bg-deep bg-accent shadow-[10px_10px_0_0_rgba(0,0,0,0.45)] sm:border-[10px] sm:shadow-[14px_14px_0_0_rgba(0,0,0,0.45)]">
            <div className="px-5 py-7 sm:px-10 sm:py-10">
              <p className="label-mono flex flex-wrap items-center gap-x-2 gap-y-1 text-on-accent">
                <span>Player 01</span>
                <span aria-hidden="true">/</span>
                <span>{site.title}</span>
                <span aria-hidden="true">/</span>
                <span>{site.location}</span>
              </p>

              <h1 id="home-heading" className="mt-5 uppercase">
                <span className="block overflow-hidden">
                  <span
                    data-hero-line
                    style={heroOrder(1)}
                    className="block font-display text-[clamp(2.75rem,5.6vw,5.25rem)] leading-[0.9] tracking-[-0.04em] text-white text-hard-shadow"
                  >
                    Hi, I&rsquo;m {site.name}!
                  </span>
                </span>
                <span className="mt-5 block font-display text-[clamp(1.25rem,1.9vw,1.75rem)] leading-[1.15] tracking-[-0.01em] text-bg-deep">
                  <span className="block overflow-hidden">
                    <span data-hero-line style={heroOrder(2)} className="block">
                      Building digital experiences.
                    </span>
                  </span>
                  <span className="block overflow-hidden">
                    <span data-hero-line style={heroOrder(3)} className="block">
                      Engineering beyond the interface.
                    </span>
                  </span>
                </span>
              </h1>

              <p data-hero-fade style={heroOrder(2)} className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed font-semibold text-bg-deep">
                I build scalable web applications, intelligent backend systems, connected mobile experiences and
                interactive 2D games.
              </p>
            </div>
          </div>

          <div data-hero-fade style={heroOrder(3)} className="mt-9 flex flex-wrap items-center gap-4">
            <SectionLink section="work" className={buttonStyles({
                variant: "secondary",
                size: "lg",
                className:
                  "border-accent bg-accent text-on-accent lg:border-bg-deep lg:bg-bg-deep lg:text-fg lg:hover:border-bg-deep",
              })}>
              Explore My Work
              <ArrowDownRight
                className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </SectionLink>
            <ResumeButton
              href={resumeHref}
              size="lg"
              variant="secondary"
              className="border-bg-deep bg-fg text-bg-deep hover:border-bg-deep hover:bg-bg-deep hover:text-fg"
            />
          </div>

          <div data-hero-fade style={heroOrder(4)}>
            <SocialLinks className="mt-8" />
          </div>
        </HeroIntro>

      </Container>

      {/* Drivable 3D world: behind the content on desktop, its own block below
          the card on phones and tablets (see HeroWorld). */}
      <HeroWorld className="h-[64svh] min-h-[22rem] w-full border-t-[6px] border-accent lg:absolute lg:inset-0 lg:z-0 lg:h-auto lg:min-h-0 lg:border-t-0" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 left-[30%] z-[2] hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="label-mono text-[0.625rem] text-fg">Scroll</span>
        <span className="relative block h-10 w-[3px] overflow-hidden bg-fg/30">
          <span className="animate-scroll-hint absolute inset-0 block bg-accent" />
        </span>
      </div>
    </section>
  );
}
