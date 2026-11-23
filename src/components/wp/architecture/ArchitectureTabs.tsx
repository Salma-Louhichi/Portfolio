"use client";

import { useState } from "react";
import { cn } from "@/utils/cn";
import { ArchitectureFlow } from "./ArchitectureFlow";

/** Several diagrams in one place (e.g. "System" and "Data model"), switched with tabs */
export function ArchitectureTabs({ tabs }: { tabs: { graph: string; label: string }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="not-prose flex flex-col gap-3 font-poppins">
      <div role="tablist" className="inline-flex w-fit gap-1 rounded-full border border-zinc-500/20 bg-zinc-500/[0.05] p-1">
        {tabs.map((t, i) => (
          <button key={t.graph} role="tab" type="button" aria-selected={i === active} onClick={() => setActive(i)}
            className={cn("rounded-full px-4 py-1.5 text-[13px] font-semibold transition",
              i === active ? "bg-pink-500 text-white shadow-sm" : "text-muted-foreground hover:text-foreground")}>
            {t.label}
          </button>
        ))}
      </div>
      <ArchitectureFlow key={tabs[active].graph} graph={tabs[active].graph} />
    </div>
  );
}
