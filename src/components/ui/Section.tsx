import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { Backdrop } from "./Backdrop";
import { EDGE_HEIGHT, edgeClipPath, type EdgeShape } from "./edges";
import { Reveal } from "@/components/animation/Reveal";
import { EdgeStroke } from "@/components/animation/EdgeStroke";

export type Tone = "navy" | "deep" | "black";

const tones: Record<Tone, string> = {
  navy: "bg-bg",
  deep: "bg-bg-deep",
  black: "bg-bg-black",
};

interface SectionShellProps {
  id?: string;
  tone?: Tone;
  /** Cut shape of the top edge. Omit for a straight edge. */
  edge?: EdgeShape;
  /** Screenshot shown behind the section. */
  backdrop?: string;
  labelledBy?: string;
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Outer frame shared by every band of the page: background tone, optional
 * art, and the cut top edge that overlaps the previous band.
 */
export function SectionShell({
  id,
  tone = "navy",
  edge,
  backdrop,
  labelledBy,
  ariaLabel,
  className,
  children,
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={ariaLabel}
      className={cn("relative isolate", tones[tone], className)}
      style={
        edge
          ? { clipPath: edgeClipPath(edge), marginTop: -EDGE_HEIGHT, paddingTop: EDGE_HEIGHT }
          : undefined
      }
    >
      {backdrop ? <Backdrop src={backdrop} tint="none" strength={0.9} /> : null}
      {edge ? <EdgeStroke shape={edge} /> : null}
      <div className="relative">{children}</div>
    </section>
  );
}

interface SectionProps {
  id: string;
  /** Two-digit index shown in the eyebrow, e.g. "02". */
  index: string;
  label: string;
  heading: string;
  intro?: string;
  children: ReactNode;
  tone?: Tone;
  edge?: EdgeShape;
  backdrop?: string;
  className?: string;
}

/** Standard content section: eyebrow, highlighted heading, intro, content. */
export function Section({ id, index, label, heading, intro, children, tone, edge, backdrop, className }: SectionProps) {
  return (
    <SectionShell
      id={id}
      tone={tone}
      edge={edge}
      backdrop={backdrop}
      labelledBy={`${id}-heading`}
      className={cn("py-24 md:py-32", className)}
    >
      <Container>
        <Reveal stagger={0.08} className="mb-14 md:mb-20">
          <p className="label-mono flex items-center gap-3 text-accent-text">
            <span>{index}</span>
            <span aria-hidden="true" className="h-[3px] w-10 bg-accent" />
            <span className="text-fg">{label}</span>
          </p>
          <h2 id={`${id}-heading`} className="text-heading mt-5 max-w-[22ch]">
            <span className="highlight">{heading}</span>
          </h2>
          {intro ? <p className="text-lead mt-7 max-w-2xl text-muted">{intro}</p> : null}
        </Reveal>
        {children}
      </Container>
    </SectionShell>
  );
}
