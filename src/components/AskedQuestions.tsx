"use client";

import { FAQs, getLocalizedFAQs } from "@/utils/FAQs";
import {
  Briefcase,
  GitMerge,
  Activity,
  TrendingUp,
  ShieldCheck,
  Cloud,
  GitBranch,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { CompanyLogo } from "./CompanyLogo";
import { useTranslation } from "@/hooks/useTranslation";
import { SectionLabel } from "@components/SectionLabel";

const ICONS: LucideIcon[] = [
  Briefcase,
  GitMerge,
  Activity,
  TrendingUp,
  ShieldCheck,
  Cloud,
  GitBranch,
  Sparkles,
];

export const AskedQuestions = () => {
  const { t, lang } = useTranslation();
  const topFAQs = getLocalizedFAQs(lang).slice(0, 4);

  return (
    <div className="flex flex-col gap-5 px-4 md:px-0 w-full">
      <div className="flex items-center gap-2.5">
        <SectionLabel>Q&amp;A</SectionLabel>
      </div>

      <div className="flex flex-col divide-y divide-border/40">
        {topFAQs.map((faq, i) => {
          const Icon = ICONS[i];
          return (
            <div key={i} className="flex gap-3 py-3 first:pt-0 last:pb-0">
              {/* Icon badge */}
              <div className="shrink-0 mt-0.5 size-6 rounded-md flex items-center justify-center bg-zinc-500/10 border border-zinc-500/20">
                <Icon size={12} className="text-zinc-600 dark:text-zinc-300" />
              </div>
              {/* Content */}
              <div className="flex flex-col gap-1 min-w-0">
                <p className="text-[13px] font-semibold leading-snug text-foreground font-poppins">
                  {faq.question}
                </p>
                <p className="text-[12.5px] leading-relaxed text-muted-foreground font-poppins">
                  {faq.answer}
                </p>
                {faq.tags && faq.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-0.5">
                    {faq.tags.map((tag) => (
                      <span key={tag} className="inline-flex items-center gap-1 text-[10.5px] font-medium font-poppins px-1.5 py-0.5 rounded-full bg-zinc-500/10 border border-zinc-500/20 text-zinc-600 dark:text-zinc-300">
                        <CompanyLogo
                          name={tag}
                          className="border-zinc-500/40 dark:border-zinc-300/40"
                        />
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <Link
        href="/question-answer"
        className="group flex items-center justify-between px-3 py-2 rounded-lg border border-border/40 hover:border-zinc-400/40 hover:bg-zinc-500/5 transition-colors"
      >
        <span className="text-[12px] font-medium text-muted-foreground font-poppins">
          {t.pages.qaCountFmt.replace("{n}", String(FAQs.length))}
        </span>
        <span className="flex items-center gap-1 text-[12px] font-semibold text-zinc-600 dark:text-zinc-300 font-poppins">
          {t.pages.viewAll}
          <ChevronRight size={12} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </Link>
    </div>
  );
};
