"use client";
import { RelativeToPageLink } from "@components/RelativeToPageLink";
import { ChevronLeft } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

export const ProjectsPageHeading = () => {
  const { t } = useTranslation();
  return (
    <span className="text-2xl font-semibold font-poppins flex items-center gap-2 px-4 !max-w-full md:px-0">
      <RelativeToPageLink action="back">
        <ChevronLeft size={20} className="cursor-pointer" />
      </RelativeToPageLink>
      {t.pages.projects}
    </span>
  );
};
