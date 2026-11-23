"use client";
import { useTranslation } from "@/hooks/useTranslation";
import { SearchX } from "lucide-react";
import Link from "next/link";

export const ProjectNotFound = () => {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-center w-full min-h-[60vh] font-poppins px-6">
      <div className="flex flex-col items-center gap-6 p-10 text-card-foreground max-w-xs w-full text-center">
        <SearchX size={36} className="text-muted-foreground" />
        <div className="flex flex-col gap-1.5">
          <span className="text-lg font-semibold text-foreground">
            {t.project.notFound}
          </span>
          <span className="text-sm text-muted-foreground">
            {t.project.notFoundHint}
          </span>
        </div>
        <Link
          href="/projects"
          className="px-5 py-2.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:opacity-80 transition-opacity"
        >
          {t.project.backToProjects}
        </Link>
      </div>
    </div>
  );
};
