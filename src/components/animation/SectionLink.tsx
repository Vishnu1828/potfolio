"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { useSmoothScroll } from "./SmoothScrollProvider";

interface SectionLinkProps {
  /** Home-page section id, without "#". */
  section: string;
  children: ReactNode;
  className?: string;
  onNavigate?: () => void;
  "aria-current"?: "true" | undefined;
}

/**
 * Link to a home-page section. On the home page it scrolls smoothly in place;
 * from any other route it navigates to "/#section".
 */
export function SectionLink({ section, children, className, onNavigate, ...rest }: SectionLinkProps) {
  const pathname = usePathname();
  const { scrollToSection } = useSmoothScroll();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onNavigate?.();
    if (pathname !== "/") return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    scrollToSection(section);
  }

  return (
    <Link href={section === "home" ? "/" : `/#${section}`} onClick={handleClick} className={className} {...rest}>
      {children}
    </Link>
  );
}
