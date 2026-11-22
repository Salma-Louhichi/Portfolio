"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronRight, Globe, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { useTranslation } from "@/hooks/useTranslation";

export type ProjectWebsite = {
  url: string;
  /** Show an "only accessible within the EU" dialog before opening */
  euOnly?: boolean;
};

const pillClass =
  "flex items-center gap-1 px-2.5 rounded-full text-[11px] font-medium font-poppins border border-border/60 text-foreground whitespace-nowrap cursor-pointer";

/** Same layout as the NVIDIA certificate warning in GetInTouch, in ink colors */
export const EuOnlyDialog = ({
  url,
  onClose,
}: {
  url: string;
  onClose: () => void;
}) => {
  const { t } = useTranslation();
  const host = new URL(url).hostname.replace(/^www\./, "");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Portal: the carousel clips overflow and uses transforms, which would trap a fixed overlay
  return createPortal(
    <div
      data-no-carousel-cursor
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="eu-only-title"
        className="relative z-10 w-full max-w-sm rounded-2xl border border-border/60 bg-background shadow-2xl p-5 flex flex-col gap-4"
        onClick={(ev) => ev.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center justify-center size-8 rounded-xl shrink-0 bg-primary text-primary-foreground">
              <Globe size={14} />
            </span>
            <span
              id="eu-only-title"
              className="text-sm font-semibold text-foreground font-poppins"
            >
              {t.featured.euOnlyTitle}
            </span>
          </div>
          <button
            type="button"
            aria-label={t.featured.closeNotice}
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors mt-0.5 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
        <p className="text-[14px] text-muted-foreground font-poppins leading-relaxed">
          {t.featured.euOnlyDescription.replace("{host}", host)}
        </p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-[14px] font-semibold font-poppins bg-primary text-primary-foreground transition-opacity hover:opacity-90"
        >
          {t.featured.openSite}
          <ChevronRight size={14} />
        </a>
      </div>
    </div>,
    document.body,
  );
};

/**
 * Link to a project's live website. Geo-restricted sites open a dialog
 * explaining the restriction before linking out.
 */
export const ProjectWebsiteLink = ({
  website,
  className,
}: {
  website: ProjectWebsite;
  className?: string;
}) => {
  const { t } = useTranslation();
  const [dialogOpen, setDialogOpen] = useState(false);

  const content = (
    <>
      <Globe size={9} />
      {t.featured.website}
      <ArrowUpRight size={9} />
    </>
  );

  if (!website.euOnly) {
    return (
      <a
        href={website.url}
        target="_blank"
        rel="noopener noreferrer"
        data-no-carousel-cursor
        className={cn(pillClass, className)}
      >
        {content}
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setDialogOpen(true)}
        data-no-carousel-cursor
        className={cn(pillClass, className)}
      >
        {content}
      </button>
      {dialogOpen && (
        <EuOnlyDialog
          url={website.url}
          onClose={() => setDialogOpen(false)}
        />
      )}
    </>
  );
};
