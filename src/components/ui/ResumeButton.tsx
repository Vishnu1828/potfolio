import { Download } from "lucide-react";
import { site } from "@/data/site";
import { buttonStyles } from "./button";

interface ResumeButtonProps {
  /** `null` when no resume PDF is present; the button is then not rendered. */
  href: string | null;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  className?: string;
  onClick?: () => void;
}

export function ResumeButton({ href, variant = "secondary", size = "md", className, onClick }: ResumeButtonProps) {
  if (!href) return null;

  return (
    <a
      href={href}
      download={site.resumeFileName}
      onClick={onClick}
      className={buttonStyles({ variant, size, className })}
    >
      Download Resume
      <Download className="size-5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
    </a>
  );
}
