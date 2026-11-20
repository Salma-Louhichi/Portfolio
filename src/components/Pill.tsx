import React from "react";
import { cn } from "@/utils/cn";

export const Pill = ({
  icon,
  children,
  className,
}: {
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full",
      "text-[12px] font-medium font-poppins",
      "border border-border/60 bg-white/80 dark:bg-zinc-900/50 text-muted-foreground hover:bg-muted/80 transition-colors",
      className,
    )}
  >
    {icon && <span className="shrink-0 flex items-center">{icon}</span>}
    {children}
  </span>
);
