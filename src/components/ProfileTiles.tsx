"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowUpRight,
  Milestone,
  FileText,
  GraduationCap,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { useTranslation } from "@/hooks/useTranslation";
import { useAppDispatch } from "@/hooks/redux";
import { appActions } from "@/redux/reducers/app";
import { experience } from "@/utils/experience";
import { RESUMES } from "@/utils/resumes";
import { AI_TOOLS, AiToolIcon } from "./AiToolIcons";

const isCurrent = (c: (typeof experience)[number]) =>
  c.roles.some((r) => r.endYear === undefined);


// same footprint and hover behaviour as the certificate cards they sit beside;
// compact (half the avatar panel's height), so content is kept to a few lines
const tileClass =
  "group/tile relative col-span-1 min-h-0 overflow-hidden flex flex-col justify-between gap-2 p-4 rounded-2xl border text-start transition-all duration-200 md:group-hover/awards:opacity-40 md:hover:!opacity-100 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const iconBox = "flex items-center justify-center size-9 rounded-xl shrink-0";

const goCircle =
  "flex items-center justify-center size-8 rounded-full border shrink-0 transition-transform duration-200";

/** Resume tile: click reveals one download per language */
export const ResumeTile = () => {
  const { t } = useTranslation();
  const [picking, setPicking] = useState(false);

  return (
    <div
      className={cn(
        tileClass,
        "bg-card text-card-foreground border-border",
        !picking && "cursor-pointer",
      )}
      onClick={() => !picking && setPicking(true)}
    >
      <div className="flex items-start justify-between">
        <span className={cn(iconBox, "bg-muted")}>
          <FileText size={18} strokeWidth={1.8} />
        </span>
        {picking ? (
          <button
            type="button"
            aria-label={t.common.back}
            onClick={() => setPicking(false)}
            className={cn(goCircle, "border-border hover:bg-muted")}
          >
            <ArrowLeft size={14} className="rtl:-scale-x-100" />
          </button>
        ) : (
          <button
            type="button"
            aria-label={t.common.resume}
            aria-expanded={picking}
            onClick={(e) => {
              e.stopPropagation();
              setPicking(true);
            }}
            className={cn(
              goCircle,
              "border-border group-hover/tile:translate-y-0.5",
            )}
          >
            <ArrowDownToLine size={14} />
          </button>
        )}
      </div>
      <div className="flex flex-col gap-1 font-poppins">
        {!picking && (
          <span className="text-lg font-semibold tracking-tight leading-tight hover:text-pink-600 transition-colors w-fit">
            {t.common.resume}
          </span>
        )}
        {picking ? (
          <div className="flex flex-col gap-1.5">
            {RESUMES.map(({ lang, label, href }) => (
              <a
                key={lang}
                href={href}
                download
                hrefLang={lang}
                className="flex items-center justify-between gap-2 h-8 px-3.5 rounded-full bg-muted hover:bg-foreground hover:text-background text-xs font-semibold transition-colors"
              >
                {label}
                <ArrowDownToLine size={13} />
              </a>
            ))}
          </div>
        ) : (
          <>
            <span className="text-xs leading-snug text-zinc-600 dark:text-zinc-300 line-clamp-3">
              {t.contact.resumeTile}
            </span>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {[
                "PDF",
                RESUMES.map((r) => r.lang.toUpperCase()).join(" · "),
              ].map((chip) => (
                <span
                  key={chip}
                  className="px-2.5 py-1 rounded-full bg-muted text-[12px] font-medium"
                >
                  {chip}
                </span>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/** Experiences tile: themed card like Resume / AI; opens the experience timeline */
export const ExperiencesTile = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  return (
    <button
      type="button"
      onClick={() => dispatch(appActions.openExperience("all"))}
      className={cn(
        tileClass,
        "bg-card text-card-foreground border-border cursor-pointer",
      )}
    >
      <div className="flex items-start justify-between w-full">
        <span className={cn(iconBox, "bg-muted")}>
          <Milestone size={18} strokeWidth={1.8} />
        </span>
        <span
          className={cn(
            goCircle,
            "border-border group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5",
          )}
        >
          <ArrowUpRight size={14} className="rtl:-scale-x-100" />
        </span>
      </div>
      <div className="flex flex-col gap-1 w-full font-poppins">
        <span
          title={t.contact.experiencesTile}
          className="text-lg font-semibold tracking-tight leading-tight hover:text-pink-600 transition-colors w-fit"
        >
          {t.common.experiences}
        </span>
        {/* every internship, oldest first; the current one (if any) gets a green dot */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-1 mt-1 pt-2 border-t border-border">
          {[...experience].reverse().map((c) => (
            <span
              key={c.id}
              className={cn(
                "flex items-center gap-2 text-xs",
                isCurrent(c) ? "font-medium" : "text-zinc-600 dark:text-zinc-300",
              )}
            >
              <span
                className={cn(
                  "size-[7px] rounded-full shrink-0",
                  isCurrent(c) ? "bg-emerald-500" : "bg-pink-400/70",
                )}
              />
              {c.name}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
};

/** Education tile: current degree (shown in place of a certificate) */
export const EducationTile = ({ className }: { className?: string }) => {
  const { t } = useTranslation();

  return (
    <div
      className={cn(
        tileClass,
        "bg-card text-card-foreground border-border",
        className,
      )}
    >
      <div className="flex items-start justify-between w-full">
        <span className={cn(iconBox, "bg-muted")}>
          <GraduationCap size={18} strokeWidth={1.8} />
        </span>
        <span className="px-2 py-0.5 rounded-full bg-muted text-[11px] font-semibold">
          2024 – {t.common.present}
        </span>
      </div>
      <div className="flex flex-col gap-1 w-full font-poppins">
        <span className="text-lg font-semibold tracking-tight leading-tight">
          {t.contact.educationTitle}
        </span>
        <span className="text-xs leading-snug text-zinc-600 dark:text-zinc-300 line-clamp-3">
          {t.contact.educationDegree}
        </span>
        <span className="text-xs font-medium">
          {t.contact.educationSchool}
        </span>
      </div>
    </div>
  );
};

// split tiles (AI, certificate): logo area on top, text below a hairline; no outer padding
const splitTile = "p-0 gap-0 justify-start";
// logo area: same fixed share of the height in both split tiles, so their tops line up
const splitTop = "h-[35%] shrink-0 min-h-0";
const splitText =
  "flex-1 min-h-0 flex flex-col gap-1 w-full px-4 py-3 border-t border-border font-poppins";

/** AI tile: split vertically, the AI tool marks (same stack as mobile) on top, text below */
export const AiTile = () => {
  const { t } = useTranslation();

  return (
    <div
      className={cn(
        tileClass,
        splitTile,
        "bg-card text-card-foreground border-border",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          splitTop,
          "flex items-center justify-center gap-4 px-4 py-3",
        )}
      >
        {AI_TOOLS.map(({ name, path, tone }, i) => (
          // float on the wrapper (same staggered bob as the mobile badges), hover zoom on the mark
          <span
            key={name}
            className="flex h-full max-h-9 aspect-square animate-float motion-reduce:animate-none"
            style={{ animationDelay: `${i * 0.35}s` }}
          >
            <AiToolIcon
              path={path}
              className={cn(
                "size-full group-hover/tile:scale-110 transition-transform duration-300",
                tone,
              )}
            />
          </span>
        ))}
      </div>
      <div className={splitText}>
        <span className="text-lg font-semibold tracking-tight leading-tight">
          {t.contact.aiTileTitle}
        </span>
        <span className="text-xs leading-snug text-zinc-600 dark:text-zinc-300 line-clamp-3">
          {t.contact.aiTileDesc}
        </span>
      </div>
    </div>
  );
};

/** Certificate tile: split vertically; issuer logo on top (year + link in its corner), course + plain-language "who certified me" below */
export const CertificateTile = ({
  src,
  course,
  year,
  about,
  onOpen,
  className,
}: {
  src: string;
  course: string;
  year: number;
  /** non-technical line about the issuer */
  about?: string;
  onOpen?: () => void;
  className?: string;
}) => (
  <button
    type="button"
    onClick={onOpen}
    className={cn(
      tileClass,
      splitTile,
      "bg-card text-card-foreground border-border",
      onOpen ? "cursor-pointer" : "cursor-default",
      className,
    )}
  >
    <div className={cn(splitTop, "relative w-full overflow-hidden")}>
      {/* the PNG has wide transparent margins, so it is scaled up to let the mark fill the area */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 size-full object-contain p-1.5 scale-[1.45] group-hover/tile:scale-[1.52] transition-transform duration-300 pointer-events-none"
      />
      <span className="absolute top-2 end-2 flex items-center gap-1.5">
        <span className="px-2 py-0.5 rounded-full bg-muted text-[11px] font-semibold">
          {year}
        </span>
        <span
          className={cn(
            goCircle,
            "size-7 border-border bg-card group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5",
          )}
        >
          <ArrowUpRight size={13} className="rtl:-scale-x-100" />
        </span>
      </span>
    </div>
    <div className={splitText}>
      <span className="text-lg font-semibold tracking-tight leading-tight">
        {course}
      </span>
      {about && (
        <span className="text-xs leading-snug text-zinc-600 dark:text-zinc-300 line-clamp-3">
          {about}
        </span>
      )}
    </div>
  </button>
);

/** Projects tile: laid out like Internships (title, a hairline, then the description),
 *  with the floating AI marks on top */
export const ProjectsTile = () => {
  const { t } = useTranslation();

  // the whole tile is one link to the projects page
  return (
    <Link href="/projects" className={cn(tileClass, "relative bg-card text-card-foreground border-border cursor-pointer")}>
      <div className="flex items-start justify-between w-full">
        <span aria-hidden="true" className="flex items-center gap-2.5 h-9">
          {AI_TOOLS.map(({ name, path, tone }, i) => (
            <span
              key={name}
              className="flex size-7 animate-float motion-reduce:animate-none"
              style={{ animationDelay: `${i * 0.35}s` }}
            >
              <AiToolIcon
                path={path}
                className={cn("size-full group-hover/tile:scale-110 transition-transform duration-300", tone)}
              />
            </span>
          ))}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            goCircle,
            "border-border group-hover/tile:translate-x-0.5 group-hover/tile:-translate-y-0.5",
          )}
        >
          <ArrowUpRight size={14} className="rtl:-scale-x-100" />
        </span>
      </div>
      <div className="flex flex-col gap-1 w-full font-poppins">
        <span className="text-lg font-semibold tracking-tight leading-tight hover:text-pink-600 transition-colors w-fit">
          {t.pages.projects}
        </span>
        <span className="mt-1.5 pt-2 border-t border-border text-xs leading-snug text-zinc-600 dark:text-zinc-300">
          {t.contact.projectsTileDesc}
        </span>
      </div>
    </Link>
  );
};
