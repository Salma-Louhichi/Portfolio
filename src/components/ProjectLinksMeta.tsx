"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, FileText, Globe } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import { EuOnlyDialog, type ProjectWebsite } from "./ProjectWebsiteLink";

const rowClass =
  "flex items-center gap-3 w-full px-3 py-2.5 text-start active:bg-muted transition-colors cursor-pointer";
const tileClass =
  "flex items-center justify-center size-8 shrink-0 rounded-lg bg-muted text-foreground";

/**
 * Mobile project metadata: the live website (domain, EU-only badge) and the
 * case-study page, one row each. Renders nothing when neither exists.
 */
export const ProjectLinksMeta = ({
  website,
  link,
}: {
  website?: ProjectWebsite;
  link?: string | null;
}) => {
  const { t } = useTranslation();
  const [euDialogOpen, setEuDialogOpen] = useState(false);
  if (!website && !link) return null;

  const host = website && new URL(website.url).hostname.replace(/^www\./, "");

  const websiteRow = website && (
    <>
      <span className={tileClass}>
        <Globe size={14} />
      </span>
      <span className="flex flex-col min-w-0 grow">
        <span className="text-[14px] font-semibold text-foreground truncate">
          {host}
        </span>
        <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
          {t.featured.liveWebsite}
          {website.euOnly && (
            <span className="px-1.5 rounded-full bg-foreground text-background text-[10px] font-semibold uppercase tracking-wider leading-4">
              {t.featured.euOnlyBadge}
            </span>
          )}
        </span>
      </span>
      <ArrowUpRight size={15} className="shrink-0 text-muted-foreground" />
    </>
  );

  return (
    <div className="flex flex-col gap-2.5 pt-5 px-4 font-poppins">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
        {t.featured.links}
      </p>
      <div className="flex flex-col rounded-xl border border-border bg-card divide-y divide-border overflow-hidden">
        {website &&
          (website.euOnly ? (
            <button
              type="button"
              onClick={() => setEuDialogOpen(true)}
              className={rowClass}
            >
              {websiteRow}
            </button>
          ) : (
            <a
              href={website.url}
              target="_blank"
              rel="noopener noreferrer"
              className={rowClass}
            >
              {websiteRow}
            </a>
          ))}
        {link && (
          <Link href={link} className={rowClass}>
            <span className={tileClass}>
              <FileText size={14} />
            </span>
            <span className="flex flex-col min-w-0 grow">
              <span className="text-[14px] font-semibold text-foreground truncate">
                {t.featured.caseStudy}
              </span>
              <span className="text-[12px] text-muted-foreground">
                {t.featured.fullCaseStudy}
              </span>
            </span>
            <ChevronRight size={15} className="shrink-0 text-muted-foreground" />
          </Link>
        )}
      </div>
      {euDialogOpen && website && (
        <EuOnlyDialog
          url={website.url}
          onClose={() => setEuDialogOpen(false)}
        />
      )}
    </div>
  );
};
