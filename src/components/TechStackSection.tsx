"use client";
import {
  marqueeTextsExpanded,
  skillId,
  type StackItem,
} from "@/utils/marqueeTexts";
import {
  categoryOf,
  categoryOrder,
  type Category,
} from "@/utils/stackCategories";
import { SectionLabel } from "./SectionLabel";
import { HorizontalScroller } from "./HorizontalScroller";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/utils/cn";
import React, { useEffect, useRef, useState } from "react";
import { Link2, RotateCcw } from "lucide-react";
import { getSkillUsage } from "@/utils/skillUsage";
import { SkillUsageModal } from "./SkillUsageModal";

/** Mastery sets a tile's relative width (see tileWeight) and height; the difference between levels is kept small on purpose */
const levels: Record<
  StackItem["level"],
  {
    key: "expert" | "highlyAdvanced" | "advanced" | "intermediate";
    weight: number;
    tile: string;
  }
> = {
  Expert: { key: "expert", weight: 1.2, tile: "min-h-[92px]" },
  "Highly advanced": {
    key: "highlyAdvanced",
    weight: 1.1,
    tile: "min-h-[84px]",
  },
  Advanced: { key: "advanced", weight: 1, tile: "min-h-[76px]" },
  Intermediate: { key: "intermediate", weight: 1, tile: "min-h-[76px]" },
};

const GAP_PX = 8; // matches gap-2

/**
 * Width weight of a tile: mastery sets the base, and the longest line on the tile
 * (the name or the translated level label, e.g. "HIGHLY ADVANCED") gets extra room
 * so every line fits on one line, in every language.
 */
const tileWeight = (e: StackItem, label: string) =>
  // proportional (not additive) boost, so long tiles get room without squeezing their row neighbours
  levels[e.level].weight *
  Math.max(1, Math.max(e.text.length, label.length) / 11);

/** Splits n items into rows of `perRow`, leftovers going to the last rows, so no row has fewer than `perRow` */
const rowSizes = (n: number, perRow: number) => {
  const rows = Math.max(1, Math.floor(n / perRow));
  const sizes = Array(rows).fill(perRow);
  for (let i = 0; i < n - rows * perRow; i++) sizes[rows - 1 - (i % rows)]++;
  return sizes as number[];
};

/**
 * Exact width per tile so every row holds its planned items and ends flush:
 * a tile's share of the row (minus gaps) is its mastery weight / the row's total weight.
 */
const tileWidths = (
  items: StackItem[],
  perRow: number,
  labelOf: (e: StackItem) => string,
) => {
  const widths: string[] = [];
  let start = 0;
  for (const size of rowSizes(items.length, perRow)) {
    const row = items.slice(start, start + size);
    const total = row.reduce((sum, e) => sum + tileWeight(e, labelOf(e)), 0);
    for (const e of row) {
      const share = tileWeight(e, labelOf(e)) / total;
      // -0.1px guards against sub-pixel rounding pushing the last tile to the next line
      widths.push(
        `calc((100% - ${(size - 1) * GAP_PX}px) * ${share.toFixed(5)} - 0.1px)`,
      );
    }
    start += size;
  }
  return widths;
};

/** Mobile packing: assumed row width (a 360px phone minus gutters, so it holds on most phones) */
const MOBILE_ROW_PX = 330;

/** Estimated minimum tile width on mobile: longest line (11px name or 9px uppercase level) + padding */
const mobileMinPx = (e: StackItem, label: string) =>
  Math.ceil(Math.max(e.text.length * 6.8, label.length * 6.4) + 22);

/**
 * Mobile widths: rows of 3 when the three tiles' minimum widths fit, else 2 (long names / labels).
 * Each tile gets its minimum width plus a mastery-weighted share of the row's leftover space,
 * so rows end flush and no line gets clipped.
 */
const mobileTileWidths = (
  items: StackItem[],
  labelOf: (e: StackItem) => string,
) => {
  const minOf = (e: StackItem) => mobileMinPx(e, labelOf(e));
  const fits = (row: StackItem[]) =>
    row.reduce((sum, e) => sum + minOf(e), 0) + (row.length - 1) * GAP_PX <=
    MOBILE_ROW_PX;

  // fewest rows using rows of 3 (when they fit) or 2; a lone tile (full row) is a heavily
  // penalised last resort, e.g. an odd count where no 3 fit. cost[i] = cost of packing items[i..]
  const n = items.length;
  const LONE_TILE_PENALTY = 100;
  const cost: number[] = Array(n + 1).fill(Infinity);
  const pick: number[] = Array(n + 1).fill(1);
  cost[n] = 0;
  for (let i = n - 1; i >= 0; i--) {
    for (const size of [3, 2, 1]) {
      if (i + size > n) continue;
      if (size === 3 && !fits(items.slice(i, i + 3))) continue;
      const c = cost[i + size] + 1 + (size === 1 ? LONE_TILE_PENALTY : 0);
      if (c < cost[i]) {
        cost[i] = c;
        pick[i] = size;
      }
    }
  }
  const sizes: number[] = [];
  for (let i = 0; i < n; i += pick[i]) sizes.push(pick[i]);

  const widths: string[] = [];
  let start = 0;
  for (const size of sizes) {
    const row = items.slice(start, start + size);
    const fixed = row.reduce((sum, e) => sum + minOf(e), 0) + (size - 1) * GAP_PX;
    const weights = row.reduce((sum, e) => sum + levels[e.level].weight, 0);
    for (const e of row) {
      const share = levels[e.level].weight / weights;
      widths.push(
        `calc(${minOf(e)}px + (100% - ${fixed}px) * ${share.toFixed(5)} - 0.1px)`,
      );
    }
    start += size;
  }
  return widths;
};

/** Fixed display order by stack item name (rows of 5+ on desktop, 4+ on phones) */
const displayOrder = [
  "TypeScript",
  "Redis",
  "Postman",
  "Kubernetes",
  "Kafka",
  "Spring Boot",
  "PostgreSQL",
  "MySQL",
  "Jira",
  "Angular",
  "Docker",
  "Claude API",
  "MongoDB",
  "React.js",
  "Node.js",
  "Figma",
  "LLM agents",
  "Java",
  "FastAPI",
  "Express",
  "Grafana",
  "Next.js",
  "NestJS",
  "GitHub Actions",
  "Jenkins",
  "Python",
  "Tailwind",
  "Flutter",
  "Dart",
  "JavaScript",
  "Symfony",
  "RabbitMQ",
  "scikit-learn",
  "Pandas",
  "Ansible",
  "Swagger",
  "Playwright",
  "Three.js",
  "Azure",
  "MCP",
  "Socket.IO",
  "Terraform",
  "Vite",
  "pytest",
  "TensorFlow.js",
  "Keycloak",
  "SQLite",
  "Redux Toolkit",
  "Nginx",
  "Vitest",
  "MediaPipe",
  "Spring Cloud",
  "WebRTC",
  "Prisma",
  "Azure OpenAI",
  "Jest",
  "TanStack Query",
  "SQLAlchemy",
  "MinIO",
  "HTMX",
];

const orderedStack = displayOrder
  .map((name) => marqueeTextsExpanded.find((e) => e.text === name))
  .filter((e): e is StackItem => !!e)
  // any item added to the stack later but not placed above goes at the end
  .concat(marqueeTextsExpanded.filter((e) => !displayOrder.includes(e.text)));

type Filter =
  | { kind: "level"; value: StackItem["level"] }
  | { kind: "category"; value: Category }
  /** a single skill, set from the URL (/#skill-<id>, e.g. from search) */
  | { kind: "skill"; value: string };

const SKILL_HASH_PREFIX = "#skill-";

/** Where each skill was used (projects + experiences), computed once */
const usageByName = Object.fromEntries(
  orderedStack.map((e) => [e.text, getSkillUsage(e.text)]),
);
const usageCount = (name: string) =>
  usageByName[name].projects.length + usageByName[name].experiences.length;

/** Removes a /#skill-… hash from the URL without adding a history entry */
const clearSkillHash = () => {
  if (window.location.hash.startsWith(SKILL_HASH_PREFIX))
    history.replaceState(
      history.state,
      "",
      window.location.pathname + window.location.search,
    );
};

const levelOrder: StackItem["level"][] = [
  "Expert",
  "Highly advanced",
  "Advanced",
  "Intermediate",
];

/** "My Stack" section: bento of the full stack in a fixed mixed order */
export const TechStackSection = () => {
  const { t } = useTranslation();
  // One filter at a time: a mastery level, a category, or a single skill from the URL (null = show all)
  const [filter, setFilterState] = useState<Filter | null>(null);
  const [usageFor, setUsageFor] = useState<StackItem | null>(null);
  const [expanded, setExpanded] = useState(false);
  // collapsed by default to about half the grid (all breakpoints);
  // an active filter or skill link must never point at hidden tiles
  const showAll = expanded || filter !== null;
  /** Any manual filter change drops a /#skill-… hash, so URL and UI stay in sync */
  const setFilter = (f: Filter | null) => {
    if (f?.kind !== "skill") clearSkillHash();
    setFilterState(f);
  };
  const isActive = (f: Filter) =>
    filter?.kind === f.kind && filter.value === f.value;
  const toggle = (f: Filter) => setFilter(isActive(f) ? null : f);
  const matches = (e: StackItem) =>
    !filter ||
    (filter.kind === "level"
      ? e.level === filter.value
      : filter.kind === "category"
        ? categoryOf[e.text] === filter.value
        : skillId(e.text) === filter.value);

  // URL → UI: /#skill-<id> highlights that tile and scrolls to it; leaving the hash (Back, reset) clears it.
  // Next.js client navigation uses history.pushState, which fires neither "hashchange" nor "popstate",
  // so history updates are observed too (e.g. clicking a Skill search result while already on "/").
  useEffect(() => {
    let lastId: string | null = null;
    const sync = () => {
      const { hash } = window.location;
      const id = hash.startsWith(SKILL_HASH_PREFIX)
        ? decodeURIComponent(hash.slice(SKILL_HASH_PREFIX.length))
        : null;
      if (id === lastId) return; // Next also calls replaceState for its own state; ignore no-op updates
      lastId = id;
      if (id) {
        setFilterState({ kind: "skill", value: id });
        setTimeout(
          () =>
            document
              .getElementById(`skill-${id}`)
              ?.scrollIntoView({ behavior: "smooth", block: "center" }),
          50,
        );
      } else {
        setFilterState((cur) => (cur?.kind === "skill" ? null : cur));
      }
    };

    const { pushState, replaceState } = history;
    history.pushState = function (...args) {
      pushState.apply(this, args);
      queueMicrotask(sync);
    };
    history.replaceState = function (...args) {
      replaceState.apply(this, args);
      queueMicrotask(sync);
    };

    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      history.pushState = pushState;
      history.replaceState = replaceState;
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const chipClass = (active: boolean) =>
    cn(
      "shrink-0 whitespace-nowrap flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium font-poppins transition-colors cursor-pointer",
      active
        ? "bg-foreground text-background border-foreground"
        : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/40",
    );

  // Both layouts are computed every render and switched by a CSS breakpoint (no window checks → no hydration mismatch)
  const labelOf = (e: StackItem) => t.stack.levels[levels[e.level].key];
  // Mobile: a level / category filter removes non-matching tiles (desktop dims them),
  // so mobile rows are packed from the visible tiles only
  const hidesOnMobile = (e: StackItem) =>
    filter !== null && filter.kind !== "skill" && !matches(e);
  const mobileVisible = orderedStack.filter((e) => !hidesOnMobile(e));
  // "Highly advanced" filter: a plain 2-column grid (equal halves, a lone last tile stays half width)
  const twoPerRow = filter?.kind === "level" && filter.value === "Highly advanced";
  const mobileWidthByName = Object.fromEntries(
    (twoPerRow
      ? mobileVisible.map(() => `calc((100% - ${GAP_PX}px) / 2 - 0.1px)`)
      : mobileTileWidths(mobileVisible, labelOf)
    ).map((w, i) => [
      mobileVisible[i].text,
      w,
    ]),
  );
  const desktopWidths = tileWidths(orderedStack, 5, labelOf);

  // Collapse, then bring the section's top back into view so the reader keeps their place
  const sectionRef = useRef<HTMLElement>(null);
  const collapse = () => {
    setExpanded(false);
    requestAnimationFrame(() =>
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  return (
    <section ref={sectionRef} className="w-full flex flex-col gap-5 scroll-mt-20">
      <div className="px-4 md:px-0">
        <SectionLabel>{t.stack.title}</SectionLabel>
      </div>
      {/* Single filter row: mastery levels, then categories; matching tiles stay highlighted, the rest grey out */}
      <div className="px-4 md:px-0">
        <HorizontalScroller
          role="group"
          aria-label={t.stack.filterLabel}
          className="items-center gap-1.5"
        >
          {filter?.kind === "skill" && (
            <button
              type="button"
              onClick={() => setFilter(null)}
              className="shrink-0 whitespace-nowrap flex items-center gap-1.5 px-3 py-1 rounded-full border border-foreground bg-foreground text-background text-xs font-semibold font-poppins cursor-pointer hover:opacity-90 transition-opacity"
            >
              <RotateCcw size={12} />
              {t.stack.reset}
            </button>
          )}
          <button
            type="button"
            aria-pressed={filter === null}
            onClick={() => setFilter(null)}
            className={chipClass(filter === null)}
          >
            {t.stack.allLevels}
            <span className="tabular-nums opacity-60">
              {orderedStack.length}
            </span>
          </button>
          {levelOrder.map((lvl) => {
            const f: Filter = { kind: "level", value: lvl };
            return (
              <button
                key={lvl}
                type="button"
                aria-pressed={isActive(f)}
                onClick={() => toggle(f)}
                className={chipClass(isActive(f))}
              >
                {t.stack.levels[levels[lvl].key]}
                <span className="tabular-nums opacity-60">
                  {orderedStack.filter((e) => e.level === lvl).length}
                </span>
              </button>
            );
          })}
          <span
            aria-hidden="true"
            className="shrink-0 mx-1 h-4 w-px bg-border"
          />
          {categoryOrder.map((cat) => {
            const f: Filter = { kind: "category", value: cat };
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isActive(f)}
                onClick={() => toggle(f)}
                className={chipClass(isActive(f))}
              >
                {t.stack.categories[cat]}
                <span className="tabular-nums opacity-60">
                  {
                    orderedStack.filter((e) => categoryOf[e.text] === cat)
                      .length
                  }
                </span>
              </button>
            );
          })}
        </HorizontalScroller>
      </div>
      <div className="relative">
        <div
          className={cn(
            "flex flex-wrap gap-2 px-4 md:px-0",
            // collapsed: show about half the grid
            !showAll && "max-h-[17rem] overflow-hidden",
          )}
        >
          {orderedStack.map((e, i) => {
            const level = levels[e.level];
            const dimmed = !matches(e);
            return (
              <div
                key={e.text}
                id={`skill-${skillId(e.text)}`}
                style={
                  {
                    "--tile-w-mobile": mobileWidthByName[e.text],
                    "--tile-w": desktopWidths[i],
                  } as React.CSSProperties
                }
                className={cn(
                  "relative shrink-0 w-[var(--tile-w-mobile)] sm:w-[var(--tile-w)] min-w-0 flex flex-col justify-between gap-3 p-2.5 sm:p-3 md:p-4 rounded-xl bg-zinc-200/70 dark:bg-muted/50 transition-[opacity,filter] duration-300",
                  level.tile,
                  "scroll-mt-24",
                  dimmed && "opacity-30 grayscale",
                  hidesOnMobile(e) && "max-sm:hidden",
                  filter?.kind === "skill" &&
                    !dimmed &&
                    "ring-2 ring-foreground ring-offset-2 ring-offset-background",
                )}
              >
                <span className="absolute top-2 right-2 flex items-center gap-1">
                  {usageCount(e.text) > 0 && (
                    <button
                      type="button"
                      onClick={() => setUsageFor(e)}
                      aria-label={t.stack.usedInFmt.replace(
                        "{n}",
                        String(usageCount(e.text)),
                      )}
                      title={t.stack.usedInFmt.replace(
                        "{n}",
                        String(usageCount(e.text)),
                      )}
                      className="flex items-center gap-1 h-6 px-1.5 rounded-full border border-border bg-background/70 text-[11px] font-semibold font-poppins tabular-nums text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-colors cursor-pointer"
                    >
                      <Link2 size={11} />
                      {usageCount(e.text)}
                    </button>
                  )}
                  {filter?.kind === "skill" && !dimmed && (
                    <button
                      type="button"
                      onClick={() => setFilter(null)}
                      aria-label={t.stack.reset}
                      title={t.stack.reset}
                      className="flex items-center justify-center size-6 rounded-full bg-foreground text-background hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <RotateCcw size={12} />
                    </button>
                  )}
                </span>
                <span className="flex items-center">
                  {e.CustomIcon(22, 22)}
                </span>
                <span className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-poppins font-semibold text-[12px] sm:text-[14px] text-foreground leading-tight whitespace-nowrap">
                    {e.text}
                  </span>
                  <span className="font-poppins text-[10px] sm:text-[11px] uppercase tracking-wider text-muted-foreground leading-tight whitespace-nowrap">
                    {t.stack.levels[level.key]}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
        {/* Collapsed: transparent fade over the lower half + View more */}
        {!showAll && (
          <div className="flex absolute inset-x-0 bottom-0 h-32 items-end justify-center pb-3 bg-gradient-to-b from-transparent via-background/80 to-background pointer-events-none">
            <button
              type="button"
              aria-expanded={false}
              onClick={() => setExpanded(true)}
              className="pointer-events-auto h-10 px-5 rounded-full border border-border bg-background/90 backdrop-blur-sm text-xs font-semibold font-poppins text-foreground shadow-sm hover:bg-muted transition-colors cursor-pointer"
            >
              {t.stack.viewMore}
            </button>
          </div>
        )}
      </div>
      {/* Expanded: collapse again */}
      {expanded && filter === null && (
        // Mobile: sticks ~5px above the floating bottom bar (bottom offset + 56px bar + 5px)
        <div className="flex justify-center z-30 max-md:sticky max-md:bottom-[calc(env(safe-area-inset-bottom,0px)+1rem+56px+5px)]">
          <button
            type="button"
            aria-expanded
            onClick={collapse}
            className="h-10 px-5 rounded-full border border-border text-xs font-semibold font-poppins text-foreground hover:bg-muted transition-colors cursor-pointer max-md:bg-background/85 max-md:backdrop-blur-xl max-md:shadow-[0_8px_24px_-10px_rgba(0,0,0,0.35)]"
          >
            {t.stack.showLess}
          </button>
        </div>
      )}
      {usageFor && (
        <SkillUsageModal
          skill={usageFor}
          usage={usageByName[usageFor.text]}
          onClose={() => setUsageFor(null)}
        />
      )}
    </section>
  );
};
