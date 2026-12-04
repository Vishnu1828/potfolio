import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/animation/Reveal";
import { Playground } from "@/features/playground/Playground";

export function PlaygroundSection() {
  return (
    <Section
      id="playground"
      index="07"
      tone="deep"
      edge="jagged"
      label="Engineering Playground"
      heading="Engineering Playground"
      intro="Small interactive demonstrations of the kinds of systems I build. Each one is a simulation that runs entirely in your browser and loads only when opened."
    >
      <Reveal y={40}>
        <Playground />
      </Reveal>
    </Section>
  );
}
