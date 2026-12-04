"use client";

import type { ReactNode } from "react";

type Chip = {
  label: string;
  slug: string;
  bg: string;
  fg: string;
  iconUrl?: string;
};

const CHIPS: Chip[] = [
  { label: "PHP", slug: "php", bg: "#777BB4", fg: "#ffffff" },
  { label: "Python", slug: "python", bg: "#3776AB", fg: "#ffffff" },
  { label: "JavaScript", slug: "javascript", bg: "#F7DF1E", fg: "#000000" },
  { label: "TypeScript", slug: "typescript", bg: "#3178C6", fg: "#ffffff" },

  { label: "Laravel", slug: "laravel", bg: "#FF2D20", fg: "#ffffff" },
  { label: "React", slug: "react", bg: "#61DAFB", fg: "#000000" },
  { label: "Next.js", slug: "nextdotjs", bg: "#000000", fg: "#ffffff" },
  { label: "Tailwind CSS", slug: "tailwindcss", bg: "#06B6D4", fg: "#ffffff" },
  { label: "Bootstrap", slug: "bootstrap", bg: "#7952B3", fg: "#ffffff" },

  { label: "HTML5", slug: "html5", bg: "#E34F26", fg: "#ffffff" },
  { label: "CSS3", slug: "css", bg: "#663399", fg: "#ffffff" },
  { label: "JWT", slug: "jsonwebtokens", bg: "#1f1f1f", fg: "#ffffff" },

  { label: "MySQL", slug: "mysql", bg: "#4479A1", fg: "#ffffff" },
  { label: "PostgreSQL", slug: "postgresql", bg: "#4169E1", fg: "#ffffff" },
  { label: "Swagger", slug: "swagger", bg: "#85EA2D", fg: "#000000" },

  { label: "Git", slug: "git", bg: "#F05032", fg: "#ffffff" },
  { label: "GitHub", slug: "github", bg: "#181717", fg: "#ffffff" },

  { label: "Postman", slug: "postman", bg: "#FF6C37", fg: "#ffffff" },
  { label: "Figma", slug: "figma", bg: "#1f1f1f", fg: "#ffffff", iconUrl: "https://svgl.app/library/figma.svg"},
  { label: "shadcn/ui", slug: "shadcnui", bg: "#5b54ff", fg: "#ffffff" },
  { label: "Vercel", slug: "vercel", bg: "#0a0a0a", fg: "#ffffff" },
];

const CHIP_RADIUS = 14;
const ICON_RADIUS = 10;

export function Stack(): ReactNode {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
          Tech Stack & Tools
        </h3>
      </div>

      <div className="rounded-4xl border border-foreground/5 bg-foreground/2 p-2 sm:p-4 dark:bg-foreground/5">
        <div className="flex flex-wrap justify-center gap-3">
          {CHIPS.map((chip) => (
            <ChipPill 
              key={chip.label}
              chip={chip}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ChipPill({ chip }: { chip: Chip }): ReactNode {
  return (
    <div
      className="dark:ring-1 dark:ring-white/15 inline-flex items-center gap-2 p-1 pr-2 text-[15px] font-medium tracking-tight sm:text-[16px]"
      style={{
        backgroundColor: chip.bg,
        color: chip.fg,
        borderRadius: `${CHIP_RADIUS}px`,
      }}
    >
      <span
        className="inline-flex h-8 w-8 items-center justify-center bg-white/95"
        style={{ borderRadius: `${ICON_RADIUS}px` }}
        aria-hidden="true"
      >
        <img
          src={chip.iconUrl ?? `https://cdn.simpleicons.org/${chip.slug}`}
          alt=""
          width={18}
          height={18}
          className="h-5 w-5"
          draggable={false}
        />
      </span>
      <span>{chip.label}</span>
    </div>
  );
}
