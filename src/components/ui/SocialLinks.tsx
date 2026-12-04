import { Mail } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

interface SocialLinksProps {
  className?: string;
  /** "tile": white squares (on art). "solid": orange squares (in the navbar). */
  variant?: "tile" | "solid";
  size?: "sm" | "md";
}

/** Icon links for the profiles that are configured. Renders nothing if none are. */
export function SocialLinks({ className, variant = "tile", size = "md" }: SocialLinksProps) {
  const { email, github, linkedin } = site.social;
  if (!email && !github && !linkedin) return null;

  const itemClass = cn(
    "inline-flex items-center justify-center transition-[transform,background-color,color,box-shadow] duration-150 hover:-translate-y-0.5",
    size === "md" ? "size-12" : "size-9",
    variant === "tile"
      ? "bg-fg text-bg shadow-[0_5px_0_0_rgba(0,0,0,0.35)] hover:bg-accent hover:text-on-accent"
      : "bg-accent text-on-accent hover:bg-fg hover:text-bg",
  );
  const iconClass = size === "md" ? "size-5" : "size-4";

  return (
    <ul className={cn("flex items-center", size === "md" ? "gap-3" : "gap-2", className)}>
      {linkedin ? (
        <li>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className={itemClass}>
            <LinkedInIcon className={iconClass} />
            <span className="sr-only">LinkedIn profile (opens in a new tab)</span>
          </a>
        </li>
      ) : null}
      {github ? (
        <li>
          <a href={github} target="_blank" rel="noopener noreferrer" className={itemClass}>
            <GitHubIcon className={iconClass} />
            <span className="sr-only">GitHub profile (opens in a new tab)</span>
          </a>
        </li>
      ) : null}
      {email ? (
        <li>
          <a href={`mailto:${email}`} className={itemClass}>
            <Mail className={iconClass} aria-hidden="true" />
            <span className="sr-only">Send an email</span>
          </a>
        </li>
      ) : null}
    </ul>
  );
}
