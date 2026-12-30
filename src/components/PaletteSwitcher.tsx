"use client";

import { useState } from "react";
import { Palette } from "lucide-react";
import { RISO_PALETTES, type RisoPalette } from "@/data/portfolio";

export function PaletteSwitcher() {
  const [activeId, setActiveId] = useState<string>(RISO_PALETTES[0].id);

  const applyPalette = (p: RisoPalette) => {
    setActiveId(p.id);
    const root = document.documentElement.style;
    root.setProperty("--paper", p.paper);
    root.setProperty("--ink", p.ink);
    root.setProperty("--c1", p.c1);
    root.setProperty("--c2", p.c2);
    root.setProperty("--c3", p.c3);
    root.setProperty("--c4", p.c4);
  };

  return (
    <div className="inline-flex items-center gap-2 border-2 border-[var(--ink)] bg-white px-2.5 py-1 shadow-[3px_3px_0_var(--ink)]">
      <Palette className="h-3.5 w-3.5 text-[var(--ink)] shrink-0" />
      <span className="hidden sm:inline font-mono text-[11px] font-bold uppercase">
        Ink:
      </span>
      <div className="flex items-center gap-1.5">
        {RISO_PALETTES.map((p) => {
          const isSelected = p.id === activeId;
          return (
            <button
              key={p.id}
              onClick={() => applyPalette(p)}
              title={p.name}
              aria-label={`Switch to ${p.name} ink palette`}
              className={`h-5 w-5 rounded-full border-2 border-[var(--ink)] transition-transform cursor-pointer ${
                isSelected ? "scale-115 ring-2 ring-[var(--ink)] ring-offset-1" : "hover:scale-105"
              }`}
              style={{
                background: `linear-gradient(135deg, ${p.c1} 50%, ${p.c2} 50%)`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
