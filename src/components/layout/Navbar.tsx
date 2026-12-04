"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Menu } from "lucide-react";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { useActiveSection } from "@/hooks/useActiveSection";
import { SectionLink } from "@/components/animation/SectionLink";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { FlashlightToggle } from "@/features/flashlight/FlashlightToggle";
import { SoundToggle } from "@/features/sound/SoundToggle";
import { MobileMenu } from "./MobileMenu";
import { ScrollProgress } from "./ScrollProgress";

const sectionIds = navigation.map((item) => item.id);

export function Navbar({ resumeHref }: { resumeHref: string | null }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeSection = useActiveSection(sectionIds, isHome);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b-4 transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled ? "border-accent bg-bg-deep/95 backdrop-blur-md" : "border-transparent bg-gradient-to-b from-bg-deep/80 to-transparent",
      )}
    >
      <div className="mx-auto flex h-[var(--nav-h)] w-full max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <SectionLink
          section="home"
          className={cn(
            "font-display text-xl tracking-tight uppercase transition-colors duration-300",
            "text-accent-text",
          )}
        >
          {site.wordmark}
        </SectionLink>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = isHome && activeSection === item.id;
              return (
                <li key={item.id}>
                  <SectionLink
                    section={item.id}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative block px-3 py-2 text-[0.9375rem] font-bold lowercase transition-colors duration-300",
                      isActive ? "text-accent-text" : "text-fg hover:text-accent-text",
                    )}
                  >
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-0.5 h-[3px] bg-accent"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                  </SectionLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <SocialLinks variant="solid" size="sm" className="mr-1 hidden xl:flex" />
          <ResumeButton href={resumeHref} variant="primary" className="hidden h-10 lg:inline-flex" />
          <SoundToggle />
          <FlashlightToggle className="hidden [@media(hover:hover)_and_(pointer:fine)]:inline-flex" />
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className="inline-flex size-11 items-center justify-center bg-bg-deep text-fg transition-colors hover:bg-accent hover:text-on-accent lg:hidden"
          >
            <Menu className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <ScrollProgress />
    </header>

    {/* Outside <header>: its backdrop-filter would otherwise contain this fixed layer. */}
    <MobileMenu
      open={menuOpen}
      onClose={() => setMenuOpen(false)}
      activeSection={activeSection}
      resumeHref={resumeHref}
    />
    </>
  );
}
