import React from "react";
import { cn } from "@/utils/cn";

/** Section eyebrow: short ink line + uppercase label (e.g. "— FEATURED WORK") */
export const SectionLabel = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <span className={cn("flex items-center gap-3", className)}>
    <span className="block h-[3px] w-8 shrink-0 rounded-full bg-pink-500" />
    <span className="text-[14px] md:text-sm font-bold uppercase tracking-[0.16em] text-foreground font-poppins">
      {children}
    </span>
  </span>
);
