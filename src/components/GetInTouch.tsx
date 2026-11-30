"use client";
// import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Award, Trophy, ChevronRight, X, Info } from "lucide-react";
import Image from "next/image";
import { cn } from "@/utils/cn";
import { useTranslation } from "@/hooks/useTranslation";
import {
  ProjectsTile,
  ResumeTile,
  EducationTile,
  ExperiencesTile,
  CertificateTile,
} from "./ProfileTiles";
import { awardsAndCertifs } from "@/utils/awardsAndCertifs";
import { SectionLabel } from "@components/SectionLabel";

type CertifAwards = {
  src: string;
  title: string;
  year: number;
  host?: string;
  rank?: string;
  description?: string;
  issuer?: string;
  course?: string;
  program?: string;
  href?: string;
  className?: string;
  label?: "Certificate" | "Hackathon";
  imgClassName?: string;
  slowLoadWarning?: boolean;
  forceHint?: boolean;
};

/** Warning before opening a certificate page that loads slowly (NVIDIA); open when `href` is set */
export const SlowLoadWarning = ({
  href,
  onClose,
}: {
  href: string | null;
  onClose: () => void;
}) => {
  const { t } = useTranslation();
  if (!href) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={() => onClose()}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className="relative z-10 w-full max-w-sm rounded-2xl border border-border/60 bg-background shadow-2xl p-5 flex flex-col gap-4"
        onClick={(ev) => ev.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span
              className="flex items-center justify-center size-8 rounded-xl shrink-0"
              style={{
                background: "linear-gradient(135deg,#76b900,#4a7a00)",
              }}
            >
              <Award size={14} color="white" />
            </span>
            <span className="text-sm font-semibold text-foreground font-poppins">
              {t.contact.nvidiaWarning.title}
            </span>
          </div>
          <button
            onClick={() => onClose()}
            className="text-muted-foreground hover:text-foreground transition-colors mt-0.5"
          >
            <X size={16} />
          </button>
        </div>
        <p className="text-[14px] text-muted-foreground font-poppins leading-relaxed">
          {t.contact.nvidiaWarning.description}
        </p>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onClose()}
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-[14px] font-semibold font-poppins text-white transition-opacity hover:opacity-90"
          style={{ background: "linear-gradient(135deg,#76b900,#4a7a00)" }}
        >
          {t.contact.nvidiaWarning.cta}
          <ChevronRight size={14} />
        </a>
      </div>
    </div>
  );
};

export const WithImages = ({
  title,
  hint,
  images,
  trailing,
  bento,
}: {
  /** section header; omit to render the cards only */
  title?: string;
  hint?: string;
  images: Array<CertifAwards>;
  /** extra tiles rendered inside the same grid, after the cards */
  trailing?: ReactNode;
  /** desktop: 2×2 grid filled column by column (cards first, then `trailing`); place it in a sized box, it adds no height of its own */
  bento?: boolean;
}) => {
  const [slowWarningHref, setSlowWarningHref] = useState<string | null>(null);
  const { t } = useTranslation();
  const [forcedHint, setForcedHint] = useState<boolean>(false);
  const [forcedHintTimeout, setForcedHintTimeout] = useState<ReturnType<
    typeof setTimeout
  > | null>(null);
  const labelIcons = {
    Certificate: <Award size={10} />,
    Hackathon: <Trophy size={10} />,
  };
  const labelColors = {
    // one ink style for every badge; the card image carries the colour
    Certificate: "bg-zinc-950/85 text-white border-white/15",
    Hackathon: "bg-zinc-950/85 text-white border-white/15",
  };
  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Section header (optional) */}
      {title && (
        <div className="flex items-center gap-2.5">
          <SectionLabel>{title.replace(/^[^\w]*/, "")}</SectionLabel>
          {hint && (
            <div className="relative group/hint flex items-center">
              <Info
                size={11}
                className="text-muted-foreground/50 hover:text-muted-foreground cursor-default transition-colors"
              />
              <div
                className={`absolute bottom-full right-0 mb-2 w-56 max-w-[calc(100vw-2rem)] pointer-events-none ${forcedHint ? "opacity-100" : "opacity-0"} group-hover/hint:opacity-100 transition-opacity duration-150 z-50`}
              >
                <div className="bg-background border border-border/60 rounded-lg px-3 py-2 text-[12px] text-muted-foreground font-poppins font-normal normal-case tracking-normal leading-relaxed shadow-lg">
                  {hint}
                </div>
                <div className="w-2 h-2 bg-background border-r border-b border-border/60 rotate-45 absolute -bottom-1 right-0.5" />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mobile: first item full-width, rest 2-col. Desktop: 9-col grid */}
      <div
        className={cn(
          "group/awards grid grid-cols-2 md:grid-cols-12 gap-3 md:grow",
          bento && "md:grid-cols-4 md:auto-rows-[11.5rem]",
        )}
      >
        {images.map((e, i) => {
          // mobile: first card full width. Desktop: certificates share one size (row of 3),
          // events (hackathons) are compact horizontal cards (row of 2)
          const isFeatured = i === 0;
          const isCompact = e.label === "Hackathon";
          const isSquare = !!bento && !isCompact;
          const cardClassName = cn(
            "group relative flex flex-col rounded-2xl border transition-all duration-200",
            // mobile: image fills the tile, metadata overlaid at the bottom
            "max-md:overflow-hidden",
            isFeatured ? "max-md:h-48" : "max-md:h-44",
            isCompact && "md:flex-row md:items-stretch",
            "bg-gradient-to-br from-zinc-500/8 via-zinc-400/8 to-zinc-500/8",
            "border-zinc-400/30 dark:border-zinc-500/25 hover:border-zinc-400/40",
            "md:group-hover/awards:opacity-40 md:hover:!opacity-100",
            isFeatured ? "col-span-2" : "col-span-1",
            isSquare
              ? "md:col-span-1 md:min-h-0"
              : isCompact
                ? "md:col-span-6"
                : "md:col-span-4",
            e.href ? "cursor-pointer" : "cursor-default",
            e.className ?? "",
          );
          const cardContent = (
            <>
              {/* Image */}
              <div
                className={cn(
                  "relative w-full overflow-hidden rounded-t-2xl",
                  "max-md:absolute max-md:inset-0 max-md:h-full max-md:rounded-2xl",
                  isCompact &&
                    "md:w-28 md:shrink-0 md:rounded-tr-none md:rounded-l-2xl",
                  // square certificates: logo area grows to fill the square above the text
                  isSquare && "md:grow md:min-h-24",
                )}
              >
                <Image
                  src={e.src}
                  alt={e.title}
                  width={400}
                  height={240}
                  className={cn(
                    "w-full object-cover group-hover:scale-[1.02] transition-[transform,filter] duration-300",
                    // desktop: tone down the colourful logos, full colour on hover
                    "md:grayscale-[0.3] md:group-hover:grayscale-0",
                    "h-full",
                    isCompact
                      ? "md:h-full md:min-h-20"
                      : isSquare
                        ? "md:absolute md:inset-0 md:h-full md:object-contain md:p-4"
                        : "md:h-36",
                    e.imgClassName,
                  )}
                  loading="lazy"
                />
                {/* Label badge */}
                {e.label && (
                  <div
                    className={cn(
                      "absolute top-2 left-2 rounded-full px-2 py-0.5 text-[11px] font-medium border backdrop-blur-sm flex items-center gap-1 font-poppins",
                      // compact cards: the label moves into the text column
                      isCompact && "md:hidden",
                      labelColors[e.label],
                    )}
                  >
                    {labelIcons[e.label]} {e.label}
                  </div>
                )}
                {/* Year badge */}
                <div className="absolute top-2 right-2 rounded-full px-2 py-0.5 text-[11px] font-semibold bg-black/80 backdrop-blur-sm text-white font-poppins shadow-[0_2px_6px_rgba(0,0,0,0.5)]">
                  {e.year}
                </div>
                {/* Link hover overlay */}
                {e.href && (
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/50 backdrop-blur-sm rounded-full p-1.5">
                      <ChevronRight size={12} className="text-white" />
                    </div>
                  </div>
                )}
              </div>
              {/* Info */}
              <div
                className={cn(
                  "flex flex-col gap-1 p-3",
                  isCompact && "md:justify-center md:grow md:min-w-0",
                  "max-md:absolute max-md:inset-x-0 max-md:bottom-0 max-md:pt-10 max-md:pointer-events-none",
                  "max-md:bg-gradient-to-t max-md:from-black/70 max-md:via-black/35 max-md:to-transparent",
                  // desktop certificates: hairline between the logo and the text
                  !isCompact &&
                    "md:border-t md:border-zinc-400/30 dark:md:border-zinc-500/25",
                )}
              >
                {isCompact && e.label && (
                  <span className="hidden md:flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground font-poppins">
                    {labelIcons[e.label]} {e.label}
                  </span>
                )}
                <span
                  className={cn(
                    "font-semibold text-foreground font-poppins leading-tight max-md:text-white",
                    isFeatured ? "text-sm" : "text-xs md:text-sm",
                    isCompact && "md:text-xs",
                  )}
                >
                  {e.title}
                </span>
                {e.description && (
                  <span className="text-[12px] text-muted-foreground font-poppins leading-snug max-md:text-white/75">
                    {e.description}
                  </span>
                )}
                {e.host && e.rank && (
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-[12px] text-muted-foreground font-poppins max-md:text-white/75">
                      {e.host}
                    </span>
                    <span className="text-[12px] font-semibold text-zinc-600 dark:text-zinc-300 font-poppins max-md:text-white">
                      {e.rank}
                    </span>
                  </div>
                )}
              </div>
            </>
          );
          // 2×2 grid: certificates use the same tile layout as Experiences, logo as background
          if (isSquare) {
            return (
              <CertificateTile
                key={i}
                // top-left square; Resume fills below it, AI + Experiences the right column
                className="md:row-start-1 md:col-start-1"
                src={e.src}
                course={e.course ?? e.description ?? e.title}
                year={e.year}
                // plain-language line about the issuer (only NVIDIA is featured as a tile)
                about={
                  e.issuer === "NVIDIA" ? t.contact.nvidiaTileDesc : undefined
                }
                onOpen={
                  e.href
                    ? e.slowLoadWarning
                      ? () => setSlowWarningHref(e.href!)
                      : () =>
                          window.open(e.href, "_blank", "noopener,noreferrer")
                    : undefined
                }
              />
            );
          }
          if (e.href && !e.slowLoadWarning) {
            return (
              <Link
                key={i}
                href={e.href}
                target="_blank"
                className={cardClassName}
              >
                {cardContent}
              </Link>
            );
          }
          return (
            <div
              key={i}
              onClick={
                e.slowLoadWarning && e.href
                  ? () => setSlowWarningHref(e.href!)
                  : e.forceHint
                    ? () => {
                        if (forcedHintTimeout) clearTimeout(forcedHintTimeout);
                        setForcedHint(true);
                        setForcedHintTimeout(
                          setTimeout(() => setForcedHint(false), 3000),
                        );
                      }
                    : undefined
              }
              className={cardClassName}
            >
              {cardContent}
            </div>
          );
        })}
        {trailing}
      </div>

      {/* Slow-load warning modal for NVIDIA certificate */}
      <SlowLoadWarning
        href={slowWarningHref}
        onClose={() => setSlowWarningHref(null)}
      />
    </div>
  );
};

export const GetInTouch = () => {
  return (
    <div className="hidden md:flex flex-col items-center gap-5 self-stretch">
      {/* Bento: Education, Resume, AI and Internships in one row */}
      <div className="w-full">
        <WithImages
          images={awardsAndCertifs as any}
          bento
          trailing={
            <>
              {awardsAndCertifs.length === 0 && (
                <EducationTile className="md:row-start-1 md:col-start-1" />
              )}
              <ResumeTile />
              <ExperiencesTile />
              <ProjectsTile />
            </>
          }
        />
      </div>
    </div>
  );
};
