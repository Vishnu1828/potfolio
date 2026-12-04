import { ArrowUp } from "lucide-react";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionShell } from "@/components/ui/Section";
import { SectionLink } from "@/components/animation/SectionLink";
import { getCopyrightYear } from "@/lib/experience";

/** Giant stacked wordmark on black bars, framed in orange. */
export async function Footer() {
  const year = await getCopyrightYear();

  return (
    <SectionShell tone="black" edge="jagged" ariaLabel="Site footer" className="border-x-[10px] border-b-[10px] border-accent">
      <footer className="pt-10 pb-10">
        <div aria-hidden="true" className="space-y-[0.06em] overflow-hidden px-3 sm:px-5">
          <p className="bg-accent text-center font-display text-[clamp(3rem,15vw,14rem)] leading-[1] tracking-[-0.04em] whitespace-nowrap text-white uppercase">
            {site.name}
          </p>
          <p className="bg-accent text-center font-display text-[clamp(1.5rem,7.2vw,7rem)] leading-[1.05] tracking-[-0.03em] whitespace-nowrap text-white uppercase">
            Full Stack Engineer
          </p>
        </div>

        <Container className="mt-12 grid gap-10 md:grid-cols-3 md:items-start">
          <div>
            <h2 className="font-display text-2xl uppercase">
              <span className="highlight">Location</span>
            </h2>
            <p className="mt-4 font-semibold text-muted">{site.location}</p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-display text-2xl uppercase">
              <span className="highlight">Explore</span>
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 font-semibold text-muted">
              {navigation.slice(1).map((item) => (
                <li key={item.id}>
                  <SectionLink section={item.id} className="transition-colors hover:text-accent-text">
                    {item.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:text-right">
            <h2 className="font-display text-2xl uppercase">
              <span className="highlight">Contact</span>
            </h2>
            {site.social.email ? (
              <p className="mt-4">
                <a
                  href={`mailto:${site.social.email}`}
                  className="font-semibold break-all text-fg underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                >
                  {site.social.email}
                </a>
              </p>
            ) : null}
          </div>
        </Container>

        <Container className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t-2 border-line pt-6">
          <p className="text-sm font-semibold text-muted">
            © {year} {site.name}. {site.title}.
          </p>
          <SectionLink
            section="home"
            className="group inline-flex h-11 items-center gap-2 border-[3px] border-fg bg-accent px-4 font-display text-sm text-on-accent uppercase transition-transform hover:-translate-y-0.5"
          >
            <ArrowUp className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
            To top
          </SectionLink>
        </Container>
      </footer>
    </SectionShell>
  );
}
