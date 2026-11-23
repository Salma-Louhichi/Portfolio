"use client";

import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/utils/cn";
import { RelativeToPageLink } from "@components/RelativeToPageLink";
import { useTranslation } from "@/hooks/useTranslation";

/** Back arrow pinned in the top corner once the page is scrolled; the label slides out on hover */
export const FloatingBack = () => {
  const { t } = useTranslation();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 160);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <RelativeToPageLink
      action="back"
      aria-label={t.project.comeBack}
      tabIndex={shown ? 0 : -1}
      className={cn(
        "group fixed start-5 top-4 z-50 hidden md:flex h-11 items-center rounded-full border border-zinc-500/20 bg-background/80 ps-3 pe-3 font-poppins text-foreground shadow-[0_10px_30px_-12px_rgba(236,72,153,0.35)] backdrop-blur-md",
        "transition-all duration-300 hover:border-pink-500/40 hover:text-pink-600 dark:hover:text-pink-400",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0",
      )}
    >
      <ArrowLeft size={19} strokeWidth={2.2} className="shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5 rtl:rotate-180" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[14px] font-semibold opacity-0 transition-all duration-300 group-hover:ms-2 group-hover:max-w-[120px] group-hover:opacity-100">
        {t.project.comeBack}
      </span>
    </RelativeToPageLink>
  );
};
