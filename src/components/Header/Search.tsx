"use client";
import { fuseData } from "@/app/api/search/fuse-data";
import { useAppDispatch } from "@/hooks/redux";
import { appActions } from "@/redux/reducers/app";
import { searchSuggestions } from "@/utils/projects";
import { FuseResultMatch } from "fuse.js";
import Link from "next/link";
import React, { useCallback, useState } from "react";
import {
  ChevronLeft,
  Search as SearchIcon,
  X,
  Tags,
  Loader2,
  FolderKanban,
  Milestone,
  FileText,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useDebounce } from "react-use";
import { useTranslation } from "@/hooks/useTranslation";

/** Distinct color + icon per result type, so a Project and an Experience about the same thing don't read as duplicates */
const typeStyles: Record<
  string,
  {
    key: "project" | "experience" | "page" | "skill";
    Icon: LucideIcon;
    className: string;
  }
> = {
  Project: {
    key: "project",
    Icon: FolderKanban,
    className:
      "bg-blue-500/10 text-blue-700 border-blue-500/30 dark:text-blue-300 dark:border-blue-400/30",
  },
  Experience: {
    key: "experience",
    Icon: Milestone,
    className:
      "bg-amber-500/10 text-amber-700 border-amber-500/30 dark:text-amber-300 dark:border-amber-400/30",
  },
  Skill: {
    key: "skill",
    Icon: Sparkles,
    className:
      "bg-emerald-500/10 text-emerald-700 border-emerald-500/30 dark:text-emerald-300 dark:border-emerald-400/30",
  },
  Page: {
    key: "page",
    Icon: FileText,
    className: "bg-muted text-muted-foreground border-border",
  },
};

const TypeBadge = ({ type }: { type: string }) => {
  const { t } = useTranslation();
  const style = typeStyles[type];
  const Icon = style?.Icon ?? Tags;
  return (
    <span
      className={`shrink-0 flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] uppercase tracking-wider font-semibold font-poppins ${
        style?.className ?? "bg-muted text-muted-foreground border-border"
      }`}
    >
      <Icon size={10} />
      {style ? t.search.types[style.key] : type}
    </span>
  );
};

type SearchItemType = { match?: FuseResultMatch } & {
  item: (typeof fuseData)[0];
};
const SearchItem = ({ item }: SearchItemType) => {
  const dispatch = useAppDispatch();
  const closeModal = () => dispatch(appActions.toggleSettingsModal());
  const breadcrumb = (
    <div className="flex gap-1 justify-start text-[12px] text-muted-foreground/80">
      {item.breadcrumb.map((e, i, self) => {
        const Component = e.href ? Link : "span";
        return (
          <React.Fragment key={i}>
            <Component
              className={`font-poppins ${
                e.href ? "hover:text-foreground transition-colors" : ""
              }`}
              href={e.href ?? ""}
              onClick={() => (e.href ? closeModal() : undefined)}
            >
              {e.name}
            </Component>
            {i === self.length - 1 ? null : <span>/</span>}
          </React.Fragment>
        );
      })}
    </div>
  );
  const titleHref = item.breadcrumb.at(-1)?.href ?? item.href ?? "";
  const companyId = "companyId" in item ? item.companyId : undefined;
  return (
    <div className="flex flex-col w-full rounded-lg px-3 py-2.5 gap-1 hover:bg-muted/60 transition-colors">
      <div className="flex items-center justify-between gap-3">
        {companyId ? (
          // Experience results open the work-experience modal on that company
          <button
            type="button"
            onClick={() => {
              closeModal();
              dispatch(appActions.openExperience(companyId));
            }}
            className="text-left text-sm font-semibold font-poppins text-foreground hover:underline underline-offset-2 truncate cursor-pointer"
          >
            {item.title}
          </button>
        ) : (
          <Link
            href={titleHref}
            onClick={() => {
              // Link already puts the hash in the URL (one history entry). Client-side
              // navigation doesn't fire "hashchange", so nudge listeners (card highlight)
              // without pushing a second entry — that extra entry broke the Back button.
              if (titleHref.includes("#"))
                setTimeout(
                  () => window.dispatchEvent(new HashChangeEvent("hashchange")),
                  100,
                );
              closeModal();
            }}
            className="text-sm font-semibold font-poppins text-foreground hover:underline underline-offset-2 truncate"
          >
            {item.title}
          </Link>
        )}
        <TypeBadge type={item.type} />
      </div>
      {breadcrumb}
      <span className="text-xs font-poppins text-muted-foreground !line-clamp-2 leading-relaxed">
        {item.content ?? item.description}
      </span>
    </div>
  );
};

export const Search = ({
  onFocus = () => undefined,
  onBlur = () => undefined,
}: {
  onFocus: () => void;
  onBlur: () => void;
}) => {
  const { t } = useTranslation();
  const [keyword, setkeyword] = useState("");
  const [results, setresults] = useState({
    data: [],
    loading: false,
    navIndex: 0,
  });
  const search = useCallback((kw: string) => {
    setresults((p) => ({ ...p, loading: !!kw }));
    setkeyword(kw);
  }, []);
  const [, cancel] = useDebounce(
    async () => {
      if (!keyword) return;
      const res = await (await fetch(`/api/search/?keyword=${keyword}`)).json();
      setresults((p) => ({ ...p, data: res, loading: false, navIndex: 0 }));
    },
    400,
    [keyword],
  );

  const pageCount = Math.ceil(results.data.length / 3);
  const chipClass =
    "text-xs px-2.5 py-1 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors font-poppins cursor-pointer";

  return (
    <div className="flex flex-col w-full min-h-0">
      {/* Input row */}
      <div className="flex w-full items-center gap-3 px-4 border-b border-border">
        <SearchIcon size={16} className="text-muted-foreground shrink-0" />
        <input
          autoFocus
          className="bg-transparent outline-none grow h-14 text-[16px] text-foreground placeholder:text-muted-foreground font-poppins"
          placeholder={t.search.placeholder}
          value={keyword}
          onFocus={onFocus}
          onBlur={() => {
            if (!keyword) onBlur();
          }}
          onChange={(e) => {
            search(e.target.value);
            cancel();
          }}
        />
        {results.loading ? (
          <Loader2
            size={15}
            className="animate-spin text-muted-foreground shrink-0"
          />
        ) : keyword ? (
          <button
            type="button"
            aria-label="Clear search"
            className="cursor-pointer text-muted-foreground hover:text-foreground transition-colors shrink-0"
            onClick={() => {
              setkeyword("");
              onBlur();
            }}
          >
            <X size={15} />
          </button>
        ) : (
          <kbd className="hidden md:inline-flex shrink-0 items-center rounded border border-border px-1.5 py-0.5 text-[11px] font-medium font-poppins text-muted-foreground">
            Esc
          </kbd>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col gap-3 p-3 overflow-y-auto min-h-0">
        {!keyword && (
          <div className="flex flex-col gap-2 px-1 py-1">
            <span className="text-[11px] uppercase tracking-widest font-semibold text-muted-foreground font-poppins">
              {t.search.suggestionsLabel}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {searchSuggestions.map((s) => (
                <button key={s} onClick={() => search(s)} className={chipClass}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {keyword && results.loading && (
          <div
            className="flex flex-col gap-1 w-full"
            aria-busy="true"
            aria-label="Loading results"
          >
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="flex flex-col gap-2 rounded-lg px-3 py-3 animate-pulse"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="h-3.5 w-2/5 rounded bg-muted" />
                  <div className="h-2.5 w-14 rounded bg-muted" />
                </div>
                <div className="h-2.5 w-1/4 rounded bg-muted/70" />
                <div className="h-2.5 w-full rounded bg-muted/70" />
                <div className="h-2.5 w-4/5 rounded bg-muted/70" />
              </div>
            ))}
          </div>
        )}

        {keyword && !results.loading && !results.data.length && (
          <div className="flex flex-col items-center gap-4 py-8">
            <span className="text-sm font-poppins text-muted-foreground">
              {t.search.nothingFound}{" "}
              <span className="text-foreground font-medium">
                &ldquo;{keyword}&rdquo;
              </span>
            </span>
            <div className="flex flex-wrap justify-center items-center gap-1.5">
              <span className="text-xs text-muted-foreground font-poppins mr-1">
                {t.search.tryLabel}
              </span>
              {searchSuggestions.map((e) => (
                <button key={e} onClick={() => search(e)} className={chipClass}>
                  {e}
                </button>
              ))}
            </div>
          </div>
        )}

        {keyword && !results.loading && !!results.data.length && (
          <div className="flex flex-col gap-1 w-full">
            <div className="flex items-center gap-2 px-1 pb-1">
              <button
                type="button"
                aria-label="Back to suggestions"
                onClick={() => {
                  setkeyword("");
                  onBlur();
                }}
                className="flex items-center justify-center size-7 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer shrink-0"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-sm font-medium font-poppins text-muted-foreground">
                {t.search.resultsFmt
                  .replace("{n}", String(results.data.length))
                  .replace("{s}", results.data.length !== 1 ? "s" : "")}{" "}
                <span className="text-foreground font-semibold">
                  &ldquo;{keyword}&rdquo;
                </span>
              </span>
            </div>
            {results.data
              .slice(results.navIndex * 3, results.navIndex * 3 + 3)
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              .map((e: any, index) => (
                <SearchItem key={index} item={e.item} />
              ))}
          </div>
        )}
      </div>

      {/* Pagination footer */}
      {keyword && !results.loading && pageCount > 1 && (
        <div className="flex gap-3 items-center justify-center border-t border-border py-2.5 text-muted-foreground font-poppins">
          <button
            type="button"
            aria-label="Previous results"
            disabled={results.navIndex === 0}
            onClick={() =>
              setresults((p) => ({
                ...p,
                navIndex: Math.max(0, p.navIndex - 1),
              }))
            }
            className="cursor-pointer hover:text-foreground transition-colors disabled:opacity-0 disabled:cursor-default"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-xs tabular-nums">
            {results.navIndex + 1} / {pageCount}
          </span>
          <button
            type="button"
            aria-label="Next results"
            disabled={results.navIndex + 1 >= pageCount}
            onClick={() =>
              setresults((p) => ({
                ...p,
                navIndex: Math.min(pageCount - 1, p.navIndex + 1),
              }))
            }
            className="cursor-pointer hover:text-foreground transition-colors disabled:opacity-0 disabled:cursor-default"
          >
            <ChevronLeft size={16} className="rotate-180" />
          </button>
        </div>
      )}
    </div>
  );
};
