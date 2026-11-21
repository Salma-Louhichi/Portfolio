"use client";

import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "@/utils/cn";
import { MapPin, ChevronDown } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";
import {
  experience,
  type Company,
  type RoleType,
  type BilingualStr,
} from "@/utils/experience";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const typeColors: Record<RoleType, string> = {
  "Full-time": "bg-emerald-500/15 text-emerald-400 border-emerald-400/30",
  "Part-time": "bg-blue-500/15 text-blue-400 border-blue-400/30",
  Freelance: "bg-zinc-500/15 text-zinc-600 dark:text-zinc-300 border-zinc-400/30",
  Internship: "bg-amber-500/15 text-amber-400 border-amber-400/30",
  Contract: "bg-zinc-500/15 text-zinc-600 dark:text-zinc-300 border-zinc-400/30",
};

function companyYears(company: Company, presentText: string, lang: string) {
  const sorted = [...company.roles].sort(
    (a, b) => a.startYear - b.startYear || 0,
  );
  const earliest = sorted[0];
  const isCurrent = company.roles.some((r) => !r.endYear);
  const latest = isCurrent
    ? null
    : [...company.roles].sort((a, b) => (b.endYear ?? 0) - (a.endYear ?? 0))[0];
  const startLabel = `${localizeMonth(earliest.startMonth, lang)} ${earliest.startYear}`;
  const endLabel = isCurrent
    ? presentText
    : `${localizeMonth(latest!.endMonth!, lang)} ${latest!.endYear}`;
  return { startLabel, endLabel, isCurrent };
}

const MONTH_INDEX: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

function localizeMonth(monthAbbr: string, lang: string): string {
  const idx = MONTH_INDEX[monthAbbr];
  if (idx === undefined) return monthAbbr;
  return new Date(2000, idx, 1).toLocaleString(lang, { month: "short" });
}

function companyDurationStr(
  company: Company,
  yAbbr: string,
  mAbbr: string,
): string {
  const sorted = [...company.roles].sort(
    (a, b) =>
      a.startYear - b.startYear ||
      MONTH_INDEX[a.startMonth] - MONTH_INDEX[b.startMonth],
  );
  const earliest = sorted[0];
  const isActive = company.roles.some((r) => !r.endYear);
  const start = new Date(earliest.startYear, MONTH_INDEX[earliest.startMonth]);
  const end = isActive
    ? new Date()
    : (() => {
        const l = [...company.roles].sort(
          (a, b) => (b.endYear ?? 0) - (a.endYear ?? 0),
        )[0];
        return new Date(l.endYear!, MONTH_INDEX[l.endMonth!]);
      })();
  // inclusive: June → August counts June, July and August (3 months)
  let months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth()) +
    1;
  if (months < 0) months = 0;
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (m >= 9) return `~${y + 1}${yAbbr}`;
  if (y === 0) return `${m}${mAbbr}`;
  if (m === 0) return `${y}${yAbbr}`;
  return `${y}${yAbbr} ${m}${mAbbr}`;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

// Layout geometry (from outer container's left edge):
//   pl-16  → content starts at 64 px
//   left-8 → spine center at 32 px
//   logo   → 32 px wide circle: left-[16px]  (32 − 16 = 16)
//   dot    → 12 px circle: left-[26px] abs,  rel to role div = 26−64 = −38 px
//
// Sticky header is full-bleed on mobile (−mx-4 px-4), shifting logo by 16 px:
//   logo from header left = (32+16) − 16 = 32 px → left-8  (md: left-4)

const allTypes = [...new Set(experience.map((c) => c.type))];

const typeFilterColors: Record<string, { active: string; inactive: string }> = {
  Freelance: {
    active: "bg-teal-500/20 text-teal-400 border-teal-400/50",
    inactive:
      "bg-transparent text-muted-foreground border-border/50 hover:border-border",
  },
  Professional: {
    active: "bg-zinc-500/20 text-zinc-600 dark:text-zinc-300 border-zinc-400/50",
    inactive:
      "bg-transparent text-muted-foreground border-border/50 hover:border-border",
  },
};

// ---------------------------------------------------------------------------
// CompanySection — memoized so scroll-driven belowFold state never re-renders it
// ---------------------------------------------------------------------------

type CompanySectionProps = {
  company: Company;
  dimmed: boolean;
  lang: string;
  t: ReturnType<typeof useTranslation>["t"];
  headerStickyTop: number;
  stickyBgClass: string;
  isSingle?: boolean;
};

const CompanySection = memo(function CompanySection({
  company,
  dimmed,
  lang,
  t,
  headerStickyTop,
  stickyBgClass,
  isSingle = false,
}: CompanySectionProps) {
  const { startLabel, endLabel, isCurrent } = useMemo(
    () => companyYears(company, t.common.present, lang),
    [company, t.common.present, lang],
  );
  const durationStr = useMemo(
    () => companyDurationStr(company, t.common.yearAbbr, t.common.monthAbbr),
    [company, t.common.yearAbbr, t.common.monthAbbr],
  );

  return (
    <section
      id={`company-${company.id}`}
      className={cn("transition-all duration-300", dimmed && "opacity-30")}
    >
      {/* ── Sticky company header ── */}
      <div
        className={cn(
          "sticky z-20 md:ml-0 pl-4 md:pl-0 pr-0 py-3 backdrop-blur-md",
          isSingle
            ? "border border-border/40 rounded-2xl px-4"
            : "border-b border-border/40 -ml-4",
          stickyBgClass,
        )}
        style={{ top: headerStickyTop }}
      >
        {/* Logo circle sits on the spine */}
        <div
          className="absolute top-1/2 -translate-y-1/2 left-8 md:left-4 w-8 h-8 rounded-full flex items-center justify-center text-white text-[12px] font-bold font-poppins shadow-lg ring-2 ring-background z-10 overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${company.gradientColors[0]}, ${company.gradientColors[1]})`,
          }}
        >
          {company.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={company.logo}
              alt={company.name}
              className="w-full h-full object-contain p-1"
            />
          ) : (
            company.initials
          )}
        </div>

        <div className="pl-14 flex flex-col md:flex-row md:items-center md:justify-between gap-0.5 md:gap-2">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm text-foreground font-poppins leading-tight">
                {company.name}
              </span>
              <span
                className={cn(
                  "text-[10px] font-semibold font-poppins px-1.5 py-0.5 rounded-full border",
                  company.type === "Freelance"
                    ? "bg-teal-500/15 text-teal-400 border-teal-400/30"
                    : "bg-zinc-500/15 text-zinc-600 dark:text-zinc-300 border-zinc-400/30",
                )}
              >
                {t.timeline.companyTypes[company.type] ?? company.type}
              </span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <MapPin size={10} />
              <span className="text-[12px] font-poppins">
                {company.location[lang as keyof BilingualStr] ??
                  company.location.en}
              </span>
            </div>
            {/* Mobile: date + active under location */}
            <div className="flex items-center gap-2 md:hidden">
              <span className="text-[12px] font-semibold font-poppins text-zinc-600 dark:text-zinc-300 tabular-nums">
                {startLabel} — {endLabel}
              </span>
              {isCurrent ? (
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] text-emerald-400 font-poppins font-medium">
                    {t.common.active}
                  </span>
                  <span className="text-[11px] text-muted-foreground font-poppins">
                    {durationStr}
                  </span>
                </div>
              ) : (
                <span className="text-[11px] text-muted-foreground font-poppins font-medium">
                  {durationStr}
                </span>
              )}
            </div>
          </div>

          {/* Desktop: date on the right */}
          <div className="hidden md:flex flex-col items-end gap-0.5 shrink-0">
            <span className="text-xs font-semibold font-poppins text-zinc-600 dark:text-zinc-300 tabular-nums">
              {startLabel} — {endLabel}
            </span>
            {isCurrent ? (
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] text-emerald-400 font-poppins font-medium">
                  {t.common.active}
                </span>
                <span className="text-[11px] text-muted-foreground font-poppins">
                  {durationStr}
                </span>
              </div>
            ) : (
              <span className="text-[11px] text-muted-foreground font-poppins font-medium">
                {durationStr}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ── Role cards (hidden when dimmed) ── */}
      {!dimmed && (
        <div
          className={cn(
            "flex flex-col gap-5",
            isSingle ? "py-3" : "pt-6 pb-10",
          )}
        >
          {company.roles.map((role, rIdx) => (
            <div key={rIdx} className="group/card relative">
              {/* Dot on spine */}
              {!isSingle && (
                <div
                  className={cn(
                    "absolute top-4 left-[-38px] w-3 h-3 rounded-full ring-2 z-10",
                    !role.endYear
                      ? "bg-emerald-400 ring-emerald-400/40"
                      : "bg-zinc-400 ring-zinc-400/30",
                  )}
                />
              )}

              {/* Card */}
              <div className="rounded-2xl border border-zinc-400/30 dark:border-zinc-500/25 bg-gradient-to-br from-zinc-500/5 via-zinc-400/5 to-zinc-500/5 p-4 flex flex-col gap-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-semibold text-sm text-foreground font-poppins leading-snug">
                      {role.title[lang as keyof BilingualStr] ?? role.title.en}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "text-[11px] font-medium font-poppins px-2 py-0.5 rounded-full border shrink-0 mt-0.5",
                      typeColors[role.type],
                    )}
                  >
                    {t.timeline.roleTypes[role.type] ?? role.type}
                  </span>
                </div>

                {role.description.length > 0 && (
                  <ul className="flex flex-col gap-1.5">
                    {role.description.map((line, dIdx) => (
                      <li
                        key={dIdx}
                        className="flex gap-2 text-xs text-muted-foreground font-poppins leading-relaxed"
                      >
                        <span className="text-zinc-600 dark:text-zinc-300 mt-0.5 shrink-0">
                          ▸
                        </span>
                        {line[lang as keyof BilingualStr] ?? line.en}
                      </li>
                    ))}
                  </ul>
                )}

                {role.stack && role.stack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {role.stack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-medium font-poppins px-2 py-0.5 rounded-full bg-zinc-500/10 text-zinc-600 dark:text-zinc-300 border border-zinc-400/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Hover CTA – disabled for now */}
            </div>
          ))}
        </div>
      )}

      {/* Minimal spacer when dimmed so the header has some breathing room */}
      {dimmed && <div className="pb-4" />}
    </section>
  );
});

// ---------------------------------------------------------------------------
// ExperienceTimeline
// ---------------------------------------------------------------------------

export const ExperienceTimeline = ({
  stickyTopPx = 56,
  stickyBgClass = "bg-background/95",
  only = [],
}: {
  only?: Array<string>;
  stickyTopPx?: number;
  /** Tailwind bg class for sticky filter bar and company headers. Override to match a custom sheet bg. */
  stickyBgClass?: string;
}) => {
  const { t, lang } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const filterBarRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [belowFold, setBelowFold] = useState<Company[]>([]);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [filterBarHeight, setFilterBarHeight] = useState(0);

  useEffect(() => {
    const el = filterBarRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setFilterBarHeight(el.offsetHeight));
    ro.observe(el);
    setFilterBarHeight(el.offsetHeight);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Walk up to find the nearest scrollable ancestor
    let scrollEl: HTMLElement | null = el.parentElement;
    while (scrollEl && scrollEl !== document.body) {
      const oy = getComputedStyle(scrollEl).overflowY;
      if (oy === "auto" || oy === "scroll") break;
      scrollEl = scrollEl.parentElement;
    }
    if (!scrollEl || scrollEl === document.body) return;

    const update = () => {
      const rootBottom = scrollEl!.getBoundingClientRect().bottom;
      setBelowFold(
        experience.filter((company) => {
          const section = document.getElementById(`company-${company.id}`);
          if (!section) return false;
          return section.getBoundingClientRect().top > rootBottom - 72;
        }),
      );
    };

    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        update();
        rafRef.current = null;
      });
    };

    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      scrollEl!.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const belowByType = useMemo(
    () =>
      belowFold
        .filter((c) => activeFilter === null || c.type === activeFilter)
        .reduce<Record<string, number>>((acc, c) => {
          acc[c.type] = (acc[c.type] ?? 0) + 1;
          return acc;
        }, {}),
    [belowFold, activeFilter],
  );

  const headerStickyTop = useMemo(
    () => stickyTopPx + filterBarHeight,
    [stickyTopPx, filterBarHeight],
  );

  const handleFilterClick = useCallback(
    (type: string) => setActiveFilter((prev) => (prev === type ? null : type)),
    [],
  );

  const isNotSingleExperience = !only.length || only.length > 1;

  return (
    <div className="relative">
      {/* ── Sticky type filters ── hidden for now: every experience is an internship of the same type, so there is nothing to filter yet.
      
      {isNotSingleExperience && (
        <div
          ref={filterBarRef}
          className={cn(
            "sticky z-30 -mx-4 px-4 pb-2.5 backdrop-blur-md border-b border-border/40 flex flex-col gap-1.5",
            stickyBgClass,
          )}
          style={{ top: stickyTopPx }}
        >
          <span className="text-[11px] text-muted-foreground/60 font-poppins">
            {t.timeline.filterByType}
          </span>
          <div className="flex gap-2 flex-wrap">
            {allTypes.map((type) => {
              const isActive = activeFilter === type;
              const colors = typeFilterColors[type] ?? {
                active: "bg-muted text-foreground border-border",
                inactive:
                  "bg-transparent text-muted-foreground border-border/50",
              };
              return (
                <button
                  key={type}
                  onClick={() => handleFilterClick(type)}
                  className={cn(
                    "text-[12px] font-semibold font-poppins px-3 py-1 rounded-full border transition-all duration-200",
                    isActive ? colors.active : colors.inactive,
                  )}
                >
                  {t.timeline.companyTypes[type] ?? type}
                </button>
              );
            })}
          </div>
        </div>
      )}

      */}

      {/* ── Timeline ── */}
      <div
        ref={containerRef}
        className={cn(
          "relative",
          isNotSingleExperience ? "pl-16 pr-0 pt-5" : "",
        )}
      >
        {/* Continuous vertical spine */}
        {isNotSingleExperience && (
          <div className="absolute left-8 top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-zinc-400/70 via-zinc-300/50 to-zinc-400/70 dark:from-zinc-500/70 dark:via-zinc-700/50 dark:to-zinc-500/70" />
        )}

        {(only.length
          ? experience.filter(({ id }) => only.includes(id))
          : experience
        ).map((company) => (
          <CompanySection
            key={company.id}
            company={company}
            dimmed={activeFilter !== null && company.type !== activeFilter}
            lang={lang}
            t={t}
            headerStickyTop={headerStickyTop}
            stickyBgClass={stickyBgClass}
            isSingle={!isNotSingleExperience}
          />
        ))}
      </div>

      {/* ── Below-fold indicator ── */}
      {isNotSingleExperience && Object.keys(belowByType).length > 0 && (
        <div className="sticky bottom-0 z-30 flex justify-center py-3 pointer-events-none w-full">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/90 backdrop-blur-sm border border-border/50 shadow-[0_2px_12px_rgba(0,0,0,0.15)]">
            <ChevronDown
              size={11}
              className="text-muted-foreground animate-bounce"
            />
            <span className="text-[11px] text-muted-foreground font-poppins">
              {t.timeline.moreBelow} —
            </span>
            {Object.entries(belowByType).map(([type, count]) => (
              <span
                key={type}
                className={cn(
                  "text-[11px] font-semibold font-poppins px-2 py-0.5 rounded-full border",
                  type === "Freelance"
                    ? "bg-teal-500/15 text-teal-400 border-teal-400/30"
                    : "bg-zinc-500/15 text-zinc-600 dark:text-zinc-300 border-zinc-400/30",
                )}
              >
                {count} {t.timeline.companyTypes[type] ?? type}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
