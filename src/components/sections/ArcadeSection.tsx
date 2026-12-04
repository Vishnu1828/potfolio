import { liveGames } from "@/data/games";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/animation/Reveal";
import { Arcade } from "@/features/arcade/Arcade";

export function ArcadeSection() {
  if (liveGames.length === 0) return null;

  return (
    <Section
      id="arcade"
      index="04"
      label="Arcade"
      heading="Don't look at screenshots. Play."
      intro="Games I built, running live. Pick one and press Play: it runs right here in the page."
      tone="navy"
      edge="jagged"
      backdrop="/images/world/view-3.jpg"
    >
      <Reveal y={40}>
        <Arcade />
      </Reveal>
    </Section>
  );
}
