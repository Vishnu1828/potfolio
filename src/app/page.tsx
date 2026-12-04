import { resumeHref } from "@/lib/resume";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Projects } from "@/components/sections/Projects";
import { ArcadeSection } from "@/components/sections/ArcadeSection";
import { Skills } from "@/components/sections/Skills";
import { Education, Experience } from "@/components/sections/Experience";
import { PlaygroundSection } from "@/components/sections/PlaygroundSection";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero resumeHref={resumeHref} />
      <Highlights />
      <About />
      <Expertise />
      <Projects />
      <ArcadeSection />
      <Skills />
      <Experience />
      <PlaygroundSection />
      <Education />
      <Contact resumeHref={resumeHref} />
    </>
  );
}
