import { Mail } from "lucide-react";
import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionShell } from "@/components/ui/Section";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Reveal } from "@/components/animation/Reveal";
import { ContactForm } from "@/features/contact/ContactForm";
import { getEmailConfig } from "@/features/contact/config";

export function Contact({ resumeHref }: { resumeHref: string | null }) {
  const { email } = site.social;

  return (
    <SectionShell
      id="contact"
      tone="navy"
      edge="peak"
      backdrop="/images/world/view-4.jpg"
      labelledBy="contact-heading"
      className="py-24 md:py-32"
    >
      <Container>
        <Reveal stagger={0.08} className="flex flex-col items-center text-center">
          <p className="label-mono flex items-center gap-3 text-accent-text">
            <span>09</span>
            <span aria-hidden="true" className="h-[3px] w-10 bg-accent" />
            <span className="text-fg">Contact</span>
          </p>
          <h2 id="contact-heading" className="text-display mt-6 max-w-[14ch] text-hard-shadow">
            Let&rsquo;s build something <span className="highlight">meaningful.</span>
          </h2>
          <p className="text-lead mt-7 max-w-xl font-semibold text-muted">
            Open to full-stack engineering roles and to conversations about web, backend, mobile, IoT and game
            projects. Based in {site.location}.
          </p>

          {email ? (
            <a
              href={`mailto:${email}`}
              className="animate-button-pulse group mt-12 inline-flex min-h-24 items-center gap-4 bg-accent px-10 font-display text-[clamp(1.5rem,3vw,2.25rem)] text-white uppercase transition-transform duration-150 hover:-translate-y-1 active:translate-y-1 sm:px-16"
            >
              <Mail className="size-8 shrink-0" aria-hidden="true" />
              Get in touch
            </a>
          ) : null}

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <SocialLinks />
            <ResumeButton href={resumeHref} variant="secondary" size="lg" />
          </div>
        </Reveal>

        <Reveal className="mx-auto mt-20 max-w-3xl" y={40}>
          <div className="border-[6px] border-accent bg-bg-deep p-6 shadow-[14px_14px_0_0_rgba(0,0,0,0.4)] sm:p-9">
            <p className="label-mono text-accent-text">Or send a message</p>
            <div className="mt-6">
              <ContactForm deliveryConfigured={getEmailConfig() !== null} fallbackEmail={email} />
            </div>
          </div>
        </Reveal>
      </Container>
    </SectionShell>
  );
}
