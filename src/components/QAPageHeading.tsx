"use client";
import { RelativeToPageLink } from "@components/RelativeToPageLink";
import { ChevronLeft } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

export const QAPageHeading = () => {
  const { t } = useTranslation();
  return (
    <span className="text-2xl font-semibold font-poppins tracking-wide flex items-center gap-2">
      <RelativeToPageLink action="back">
        <ChevronLeft size={20} className="cursor-pointer" />
      </RelativeToPageLink>
      {t.pages.qa}
    </span>
  );
};
