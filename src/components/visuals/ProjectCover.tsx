import type { ProjectSlug } from "@/types";
import { cn } from "@/lib/cn";

/* Shared SVG presentation: thin strokes in the text colour, accents in violet. */
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1 } as const;
const ACCENT = "var(--accent)";

/** React UI frame layered over a PixiJS canvas of symbols. */
function CasinoCover() {
  return (
    <g transform="translate(32 0) scale(0.9)">
      <rect x="150" y="70" width="340" height="230" rx="14" {...stroke} opacity="0.35" />
      <g opacity="0.9">
        {Array.from({ length: 15 }, (_, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const highlighted = row === 1;
          return (
            <rect
              key={i}
              x={176 + col * 60}
              y={96 + row * 62}
              width="48"
              height="50"
              rx="8"
              className={highlighted ? "animate-soft-blink" : undefined}
              style={highlighted ? { animationDelay: `${col * 0.25}s`, animationDuration: "1.8s" } : undefined}
              fill={highlighted ? ACCENT : "currentColor"}
              fillOpacity={highlighted ? 0.75 : 0.08}
              stroke="currentColor"
              strokeOpacity="0.25"
            />
          );
        })}
      </g>
      <rect x="110" y="40" width="420" height="290" rx="20" {...stroke} opacity="0.6" strokeDasharray="4 6" />
      <rect x="130" y="314" width="120" height="32" rx="16" fill="var(--surface)" stroke="currentColor" strokeOpacity="0.5" />
      <rect x="390" y="314" width="120" height="32" rx="16" fill={ACCENT} fillOpacity="0.9" />
      <text x="124" y="30" className="font-mono" fontSize="11" fill="currentColor" opacity="0.6">
        react ui layer
      </text>
      <text x="402" y="62" className="font-mono" fontSize="11" fill={ACCENT}>
        pixi canvas
      </text>
    </g>
  );
}

/** A phone, a signal, and a device reporting its battery. */
function IotCover() {
  return (
    <>
      <rect x="130" y="60" width="130" height="250" rx="22" {...stroke} opacity="0.6" />
      <rect x="150" y="96" width="90" height="12" rx="6" fill="currentColor" opacity="0.15" />
      <rect x="150" y="122" width="60" height="12" rx="6" fill="currentColor" opacity="0.1" />
      <rect x="150" y="230" width="90" height="46" rx="12" fill={ACCENT} fillOpacity="0.2" stroke={ACCENT} />
      <rect x="160" y="246" width="52" height="14" rx="4" fill={ACCENT} />
      {[40, 70, 100].map((r, i) => (
        <path
          key={r}
          d={`M ${320 - r * 0.25} ${185 - r} A ${r} ${r} 0 0 1 ${320 - r * 0.25} ${185 + r}`}
          {...stroke}
          stroke={ACCENT}
          strokeWidth={1.5}
          className="animate-soft-blink"
          style={{ animationDelay: `${i * 0.35}s`, animationDuration: "1.8s" }}
        />
      ))}
      <circle cx="470" cy="185" r="54" {...stroke} opacity="0.6" />
      <circle cx="470" cy="185" r="30" {...stroke} opacity="0.3" />
      <circle cx="470" cy="185" r="30" fill="none" stroke={ACCENT} className="animate-pulse-ring" />
      <circle cx="470" cy="185" r="6" fill={ACCENT} />
      <text x="436" y="270" className="font-mono" fontSize="11" fill="currentColor" opacity="0.6">
        gatt server
      </text>
    </>
  );
}

/** Tenants as columns, roles as rows, permissions as a matrix. */
function HrmsCover() {
  const granted = new Set([0, 1, 2, 3, 5, 6, 10, 12, 15]);
  return (
    <>
      {["tenant a", "tenant b", "tenant c", "tenant d"].map((name, col) => (
        <g key={name}>
          <rect x={150 + col * 92} y="56" width="76" height="258" rx="12" {...stroke} opacity="0.3" />
          <text x={162 + col * 92} y="80" className="font-mono" fontSize="10" fill="currentColor" opacity="0.6">
            {name}
          </text>
        </g>
      ))}
      {Array.from({ length: 16 }, (_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const on = granted.has(i);
        return (
          <circle
            key={i}
            cx={188 + col * 92}
            cy={122 + row * 52}
            r="11"
            className={on ? "animate-soft-blink" : undefined}
            style={on ? { animationDelay: `${(i % 5) * 0.4}s`, animationDuration: "3.2s" } : undefined}
            fill={on ? ACCENT : "none"}
            fillOpacity={on ? 0.85 : 0}
            stroke={on ? ACCENT : "currentColor"}
            strokeOpacity={on ? 1 : 0.3}
          />
        );
      })}
      {["role a", "role b", "role c", "role d"].map((role, row) => (
        <text
          key={role}
          x="136"
          y={126 + row * 52}
          textAnchor="end"
          className="font-mono"
          fontSize="10"
          fill="currentColor"
          opacity="0.6"
        >
          {role}
        </text>
      ))}
    </>
  );
}

/** Pay periods as bars feeding a ledger. */
function PayrollCover() {
  const bars = [120, 160, 96, 190, 140, 172];
  return (
    <>
      <line x1="110" y1="300" x2="370" y2="300" {...stroke} opacity="0.4" />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={124 + i * 40}
          y={300 - h}
          width="24"
          height={h}
          rx="6"
          className="animate-bar-grow"
          style={{ animationDelay: `${i * 0.3}s` }}
          fill={i === 3 ? ACCENT : "currentColor"}
          fillOpacity={i === 3 ? 0.9 : 0.14}
        />
      ))}
      <rect x="400" y="70" width="140" height="240" rx="14" {...stroke} opacity="0.5" />
      {[0, 1, 2, 3, 4, 5].map((row) => (
        <g key={row}>
          <rect x="416" y={96 + row * 32} width={row % 2 ? 56 : 72} height="8" rx="4" fill="currentColor" opacity="0.2" />
          <rect x="500" y={96 + row * 32} width="24" height="8" rx="4" fill={row === 5 ? ACCENT : "currentColor"} opacity={row === 5 ? 1 : 0.3} />
        </g>
      ))}
      <path d="M 372 200 C 384 200, 388 190, 400 190" {...stroke} stroke={ACCENT} />
      <text x="124" y="324" className="font-mono" fontSize="10" fill="currentColor" opacity="0.6">
        pay schedule
      </text>
    </>
  );
}

const covers: Record<ProjectSlug, () => React.ReactElement> = {
  "casino-game-platform": CasinoCover,
  "iot-device-control": IotCover,
  "hrms-saas-platform": HrmsCover,
  "payroll-management-system": PayrollCover,
};

interface ProjectCoverProps {
  slug: ProjectSlug;
  title: string;
  className?: string;
}

/**
 * Conceptual cover artwork for a project. These are abstract illustrations,
 * labelled as such, and stand in until real screenshots are supplied.
 */
export function ProjectCover({ slug, title, className }: ProjectCoverProps) {
  const Cover = covers[slug];

  return (
    <figure
      className={cn(
        "relative overflow-hidden border-[3px] border-line-strong bg-bg-deep text-fg transition-colors duration-300 group-hover:border-accent",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 60% at 70% 15%, var(--glow), transparent 70%), radial-gradient(50% 50% at 10% 100%, color-mix(in srgb, var(--accent) 9%, transparent), transparent 70%)",
        }}
      />
      <svg
        viewBox="0 0 640 370"
        role="img"
        aria-label={`Conceptual illustration for ${title}`}
        className="relative block h-auto w-full"
      >
        <Cover />
      </svg>
      <figcaption className="label-mono absolute right-3 bottom-2 text-[0.5625rem] text-muted">
        Conceptual illustration
      </figcaption>
    </figure>
  );
}
