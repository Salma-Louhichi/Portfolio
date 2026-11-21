"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Milestone, ChevronRight, FolderKanban, X } from "lucide-react";
import { Modal } from "./Modal";
import { useTranslation } from "@/hooks/useTranslation";
import { useAppDispatch } from "@/hooks/redux";
import { appActions } from "@/redux/reducers/app";
import type { StackItem } from "@/utils/marqueeTexts";
import type { SkillUsage } from "@/utils/skillUsage";

const rowClass =
  "group flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-left hover:bg-muted/60 transition-colors cursor-pointer";

/** Lists the experiences and projects where a "My Stack" skill was used */
export const SkillUsageModal = ({
  skill,
  usage,
  onClose,
}: {
  skill: StackItem;
  usage: SkillUsage;
  onClose: () => void;
}) => {
  const { t, lang } = useTranslation();
  const dispatch = useAppDispatch();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <Modal onClose={onClose} className="md:!basis-[480px] !overflow-hidden">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="skill-usage-title"
        className="flex flex-col max-h-[75vh] bg-background border border-border rounded-2xl shadow-2xl overflow-hidden font-poppins"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-border">
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex items-center justify-center size-9 shrink-0 rounded-xl bg-zinc-200/70 dark:bg-muted/50">
              {skill.CustomIcon(20, 20)}
            </span>
            <span
              id="skill-usage-title"
              className="text-sm font-semibold text-foreground truncate"
            >
              {t.stack.usageTitleFmt.replace("{skill}", skill.text)}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.project.viewer.close}
            className="flex items-center justify-center size-8 shrink-0 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="flex flex-col gap-4 p-3 overflow-y-auto">
          {/* Experiences: open the experience modal on that company */}
          {!!usage.experiences.length && (
            <section className="flex flex-col gap-1">
              <h3 className="flex items-center gap-1.5 px-3 pt-1 text-[11px] uppercase tracking-widest font-semibold text-amber-700 dark:text-amber-300">
                <Milestone size={11} />
                {t.stack.usageExperiences}
                <span className="tabular-nums text-muted-foreground">
                  {usage.experiences.length}
                </span>
              </h3>
              {usage.experiences.map((e) => (
                <button
                  key={`${e.companyId}-${e.role.en}`}
                  type="button"
                  className={rowClass}
                  onClick={() => {
                    onClose();
                    dispatch(appActions.openExperience(e.companyId));
                  }}
                >
                  <span className="flex flex-col min-w-0 grow">
                    <span className="text-sm font-semibold text-foreground truncate">
                      {e.company}
                    </span>
                    <span className="text-xs text-muted-foreground truncate">
                      {e.role[lang as keyof typeof e.role] ?? e.role.en}
                    </span>
                  </span>
                  <ChevronRight
                    size={14}
                    className="shrink-0 text-muted-foreground group-hover:text-foreground transition-colors"
                  />
                </button>
              ))}
            </section>
          )}

          {/* Projects: go to the project page (or its card on /projects) */}
          {!!usage.projects.length && (
            <section className="flex flex-col gap-1">
              <h3 className="flex items-center gap-1.5 px-3 pt-1 text-[11px] uppercase tracking-widest font-semibold text-blue-700 dark:text-blue-300">
                <FolderKanban size={11} />
                {t.stack.usageProjects}
                <span className="tabular-nums text-muted-foreground">
                  {usage.projects.length}
                </span>
              </h3>
              {usage.projects.map((p) => (
                <Link
                  key={p.key}
                  href={p.href}
                  onClick={onClose}
                  className={rowClass}
                >
                  <span className="text-sm font-semibold text-foreground truncate grow">
                    {p.title}
                  </span>
                  <ChevronRight
                    size={14}
                    className="shrink-0 text-muted-foreground group-hover:text-foreground transition-colors"
                  />
                </Link>
              ))}
            </section>
          )}
        </div>
      </div>
    </Modal>
  );
};
