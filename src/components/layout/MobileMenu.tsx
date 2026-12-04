"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { SectionLink } from "@/components/animation/SectionLink";
import { useSmoothScroll } from "@/components/animation/SmoothScrollProvider";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { SocialLinks } from "@/components/ui/SocialLinks";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  activeSection: string | null;
  resumeHref: string | null;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu({ open, onClose, activeSection, resumeHref }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const { setScrollLocked } = useSmoothScroll();

  // Lock page scroll, trap focus and close on Escape while the menu is open.
  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    setScrollLocked(true);
    panelRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      setScrollLocked(false);
      previouslyFocused?.focus();
    };
  }, [open, onClose, setScrollLocked]);

  // Close automatically if the viewport grows to the desktop layout.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => desktop.matches && onClose();
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-0 z-[70] flex h-dvh flex-col border-[8px] border-accent bg-bg-deep lg:hidden"
        >
          <div className="flex h-[var(--nav-h)] shrink-0 items-center justify-between px-5 sm:px-8">
            <span className="font-display text-xl text-accent-text uppercase">
              {site.wordmark}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex size-11 items-center justify-center bg-accent text-on-accent"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pt-6 sm:px-8">
            <ul>
              {navigation.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + index * 0.045, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b-2 border-line"
                >
                  <SectionLink
                    section={item.id}
                    onNavigate={onClose}
                    aria-current={activeSection === item.id ? "true" : undefined}
                    className={cn(
                      "flex items-baseline justify-between py-4 font-display text-3xl tracking-tight uppercase",
                      activeSection === item.id ? "text-accent-text" : "text-fg",
                    )}
                  >
                    {item.label}
                    <span className="label-mono text-accent-text" aria-hidden="true">
                      0{index + 1}
                    </span>
                  </SectionLink>
                </motion.li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8">
            <ResumeButton href={resumeHref} onClick={onClose} />
            <SocialLinks />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
