"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { cn } from "@/utils/cn";
import { useTranslation } from "@/hooks/useTranslation";

export const CONTACT_EMAIL = "louhichi-salma@outlook.fr";

/** mailto link with a subject and body pre-filled in the current language */
export const useMailtoHref = () => {
  const { t } = useTranslation();
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    t.about.mailSubject,
  )}&body=${encodeURIComponent(t.about.mailBody)}`;
};

/** "Let's talk" primary CTA (desktop) */
export const LetsTalkButton = ({ className }: { className?: string }) => {
  const { t } = useTranslation();
  const href = useMailtoHref();

  return (
    <a
      href={href}
      className={cn(
        "group/cta inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-foreground text-background text-xs font-semibold font-poppins shadow-sm hover:bg-pink-500 hover:text-white active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      <Mail size={13} />
      {t.about.letsTalk}
      <ArrowUpRight
        size={13}
        className="transition-transform group-hover/cta:-translate-y-px group-hover/cta:translate-x-px rtl:-scale-x-100"
      />
    </a>
  );
};
