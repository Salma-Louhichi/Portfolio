"use client";
import React, { useEffect, useMemo, useState } from "react";
import { cn } from "@/utils/cn";
import { useTheme } from "next-themes";
import { SectionLabel } from "@components/SectionLabel";
import { useTranslation } from "@/hooks/useTranslation";

type SummaryItem = {
  text: string;
  type: "Title" | "Subtitle";
  element: HTMLHeadingElement | HTMLParagraphElement;
};

export const Summary = ({ content }: { content: string }) => {
  const { theme } = useTheme();
  const { t } = useTranslation();
  const isDark = theme === "dark";

  const [items, setItems] = useState<SummaryItem[]>([]);
  const [selected, setSelected] = useState(0);

  // collect the headings again whenever the article changes (e.g. another language)
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const parentOfAll = document.querySelector("div.parent-of-all");
      if (!parentOfAll) return;
      const stuff = Array.from(
        parentOfAll.querySelectorAll(".section-title,.section-subtitle")
      );
      setItems(
        stuff.slice(0, stuff.length / 2).map((e) => ({
          text: e.textContent!.trim(),
          type: e.classList.contains("section-title") ? "Title" : "Subtitle",
          element: e as HTMLHeadingElement | HTMLParagraphElement,
        }))
      );
    });
    return () => cancelAnimationFrame(id);
  }, [content]);

  useEffect(() => {
    const getVisibleIndex = () => {
      // at the very bottom the last sections can't reach the top of the screen: select the last one
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && items.length) return items.length - 1;
      // positions are read live: images and diagrams change the layout after load
      for (let i = items.length - 1; i >= 0; i--) {
        const top = items[i].element.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY + 120 >= top) return i;
      }
      return 0;
    };
    const handler = () => {
      const idx = getVisibleIndex();
      setSelected((s) => (s === idx ? s : idx));
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [items]);

  const scrollTo = (i: number) => {
    setSelected(i);
    window.scrollTo({
      behavior: "smooth",
      top: (items[i]?.element.getBoundingClientRect().top ?? 0) + window.scrollY - 110,
    });
  };

  // Index of the Title that owns the currently active item
  const activeParentIdx = useMemo(() => {
    for (let i = selected; i >= 0; i--) {
      if (items[i]?.type === "Title") return i;
    }
    return -1;
  }, [selected, items]);

  const titleCount = items.filter((e) => e.type === "Title").length;

  return (
    <>
      <div className="hidden" dangerouslySetInnerHTML={{ __html: content }} />
      <div
        className={cn(
          "flex flex-col gap-3 py-3 w-full transition-opacity duration-300",
          items.length ? "opacity-100" : "opacity-0"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <SectionLabel>{t.project.tocTitle}</SectionLabel>
          </div>
          <span
            className="text-[10px] font-medium px-1.5 py-0.5 rounded-full font-poppins shrink-0"
            style={{
              background: isDark ? "rgba(138,113,128,0.12)" : "rgba(0,0,0,0.05)",
              color: isDark ? "rgba(227,200,214,0.7)" : "#888",
            }}
          >
            {t.project.tocCountFmt.replace("{n}", String(titleCount))}
          </span>
        </div>

        {/* List */}
        <div
          className="flex flex-col rounded-xl overflow-hidden"
          style={{
            border: isDark
              ? "1px solid rgba(138,113,128,0.15)"
              : "1px solid rgba(0,0,0,0.07)",
            background: isDark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.01)",
          }}
        >
          {items.map((e, i) => {
            const isActive = i === selected;
            const isParentOfActive =
              e.type === "Title" && i === activeParentIdx && !isActive;
            return (
              <div
                key={i}
                onClick={() => scrollTo(i)}
                className={cn(
                  "relative cursor-pointer transition-all duration-150 font-poppins select-none",
                  e.type === "Title"
                    ? "px-3 py-2.5 text-xs font-medium"
                    : "pl-6 pr-3 py-2 text-[12px] font-normal",
                  isActive
                    ? isDark
                      ? "bg-zinc-500/10 text-zinc-600 dark:text-zinc-300"
                      : "bg-zinc-50 text-zinc-700"
                    : isParentOfActive
                      ? isDark
                        ? "text-zinc-200"
                        : "text-zinc-700"
                      : isDark
                        ? "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200"
                        : "text-zinc-500 hover:bg-black/[0.03] hover:text-zinc-700"
                )}
              >
                {/* Active left accent stripe */}
                {isActive && (
                  <span className="absolute left-0 top-0 bottom-0 w-[3px] rounded-r-full bg-pink-500" />
                )}
                {/* Subtitle indent dot */}
                {e.type === "Subtitle" && (
                  <span
                    className={cn(
                      "absolute left-3 top-1/2 -translate-y-1/2 size-[4px] rounded-full transition-colors duration-150",
                      isActive
                        ? "bg-zinc-400"
                        : isDark
                          ? "bg-zinc-600"
                          : "bg-zinc-300"
                    )}
                  />
                )}
                {e.text}
              </div>
            );
          })}
        </div>

        <p className="text-[10px] text-muted-foreground/40 font-poppins text-center tracking-wide">
          {t.project.tocHint}
        </p>
      </div>
    </>
  );
};
