import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 font-display uppercase tracking-tight whitespace-nowrap transition-[background-color,border-color,color,transform,box-shadow] duration-150 ease-out hover:-translate-y-0.5 active:translate-y-1 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  // Navy text on orange: 4.85:1. The hard shadow is the side of the key.
  primary:
    "bg-accent text-on-accent shadow-[0_5px_0_0_#a8340a] hover:shadow-[0_7px_0_0_#a8340a] active:shadow-none",
  secondary:
    "border-[3px] border-accent bg-bg-deep/60 text-fg shadow-[0_5px_0_0_rgba(0,0,0,0.35)] hover:bg-accent hover:text-on-accent active:shadow-none",
  ghost: "text-muted hover:text-fg",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-base",
};

/** Class names for anything that should look like a button (a, Link, button). */
export function buttonStyles(options: { variant?: Variant; size?: Size; className?: string } = {}) {
  const { variant = "primary", size = "md", className } = options;
  return cn(base, variants[variant], sizes[size], className);
}
