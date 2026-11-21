"use client";

import {
  Briefcase,
  GitMerge,
  Activity,
  TrendingUp,
  ShieldCheck,
  Cloud,
  GitBranch,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CompanyLogo } from "./CompanyLogo";
import { getLocalizedFAQs } from "@/utils/FAQs";
import { useTranslation } from "@/hooks/useTranslation";

const ICONS: LucideIcon[] = [
  Briefcase,   // current role
  GitMerge,    // legacy migrations
  Activity,    // incident & performance
  TrendingUp,  // measurable impact
  ShieldCheck, // cybersecurity
  Cloud,       // cloud platforms
  GitBranch,   // open source
  Sparkles,    // AI integration
];

export default function FAQBentoGrid() {
  const { lang } = useTranslation();
  const faqs = getLocalizedFAQs(lang);

  return (
    <div className="flex flex-col divide-y divide-border/40">
      {faqs.map((faq, i) => {
        const Icon = ICONS[i];
        return (
          <div key={i} className="flex gap-4 py-5 first:pt-0 last:pb-0">
            <div className="shrink-0 mt-0.5 size-7 rounded-md flex items-center justify-center bg-zinc-500/10 border border-zinc-500/20">
              <Icon size={14} className="text-zinc-600 dark:text-zinc-300" />
            </div>
            <div className="flex flex-col gap-1.5 min-w-0">
              <p className="text-sm font-semibold leading-snug text-foreground font-poppins">
                {faq.question}
              </p>
              <p className="text-[14px] leading-relaxed text-muted-foreground font-poppins">
                {faq.answer}
              </p>
              {faq.tags && faq.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-0.5">
                  {faq.tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1 text-[11px] font-medium font-poppins px-2 py-0.5 rounded-full bg-zinc-500/10 border border-zinc-500/20 text-zinc-600 dark:text-zinc-300">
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
  );
}
