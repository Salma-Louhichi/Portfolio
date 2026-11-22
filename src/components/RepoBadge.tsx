"use client";

import { Globe, Lock } from "lucide-react";
import { cn } from "@/utils/cn";
import { useTranslation } from "@/hooks/useTranslation";
import { projectRepo } from "@/utils/projects";

/** "Private" / "Public" keyword: whether the project's code can be seen on GitHub */
export const RepoBadge = ({
  id,
  className,
}: {
  id: string;
  className?: string;
}) => {
  const { t } = useTranslation();
  const repo = projectRepo(id);
  if (!repo) return null;
  const isPrivate = repo === "private";
  const Icon = isPrivate ? Lock : Globe;
  return (
    <span
      title={isPrivate ? t.projects.repo.privateHint : t.projects.repo.publicHint}
      className={cn(
        "inline-flex items-center gap-1 shrink-0 rounded-full border px-2 py-[2px] text-[10.5px] font-semibold uppercase tracking-wider leading-none font-poppins",
        isPrivate
          ? "border-zinc-500/30 text-muted-foreground bg-zinc-500/5"
          : "border-pink-500/35 text-pink-600 dark:text-pink-400 bg-pink-500/5",
        className,
      )}
    >
      <Icon size={10} strokeWidth={2.5} aria-hidden />
      {isPrivate ? t.projects.repo.private : t.projects.repo.public}
    </span>
  );
};
