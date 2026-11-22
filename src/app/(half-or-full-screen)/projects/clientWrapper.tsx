/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";

import { useTheme } from "next-themes";
import { useState, useMemo, useEffect } from "react";
import { Lock, Loader2, ChevronRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { useTranslation } from "@/hooks/useTranslation";
import { projectCover } from "@/utils/projects";
import { RepoBadge } from "@/components/RepoBadge";

export const ProjectsClientWrapper = ({ item }: { item: any }) => {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const { t, lang } = useTranslation();
  const [clicked, setClicked] = useState(false);
  const [hash, setHash] = useState("");
  useEffect(() => {
    // browsers percent-encode non-ASCII hashes ("é" → "%C3%A9"); decode before comparing to titles
    const update = () => {
      try {
        setHash(decodeURIComponent(window.location.hash));
      } catch {
        setHash(window.location.hash);
      }
    };
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const isHighlighted = useMemo(
    () => hash.replace("#", "") === item.title.replace(/ /g, "-").toLowerCase(),
    [hash, item.title],
  );

  const isReady = !!item.ready;
  const customLogo = typeof item.logo !== "string";
  const cover = projectCover(item.href.split("/").pop());

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-xl overflow-hidden font-poppins transition-all duration-300 cursor-pointer p-5 sm:p-6 group h-full",
        "hover:shadow-lg dark:hover:shadow-zinc-500/20",
        isHighlighted && "ring-2 ring-zinc-500/50",
      )}
      style={{
        backgroundColor: isDark
          ? "rgba(18,12,16,0.6)"
          : "rgba(255,255,255,0.8)",
        border: `1px solid ${isDark ? "rgba(138,113,128,0.25)" : "rgba(138,113,128,0.1)"}`,
        boxShadow: isDark
          ? "0 4px 20px rgba(79,63,74,0.1)"
          : "0 2px 12px rgba(0,0,0,0.05)",
        color: isDark ? "rgba(237,237,237,0.95)" : "#111118",
        filter: !isReady ? "grayscale(1) opacity(0.6)" : "grayscale(0)",
        transition: "filter 300ms ease, opacity 300ms ease",
      }}
      onClick={() => {
        if (!isReady || clicked) return;
        setClicked(true);
      }}
    >
      {/* Loading overlay */}
      {clicked && isReady && (
        <div
          className="absolute inset-0 z-50 flex items-center justify-center rounded-xl"
          style={{
            background: isDark ? "rgba(18,12,16,0.9)" : "rgba(255,255,255,0.9)",
            backdropFilter: "blur(6px)",
          }}
        >
          <Loader2
            size={32}
            className="animate-spin"
            style={{ color: isDark ? "rgba(227,200,214,0.9)" : "#8a7180" }}
          />
        </div>
      )}

      {/* Logo area */}
      <div
        className={cn(
          "flex items-center justify-center shrink-0 w-full h-40 overflow-hidden border border-zinc-500/10 transition-transform duration-300 mb-4",
          !customLogo && "rounded-lg",
        )}
        style={{
          backgroundColor: customLogo
            ? undefined
            : isDark
              ? "rgba(138,113,128,0.08)"
              : "rgba(138,113,128,0.06)",
        }}
      >
        {cover && typeof item.logo === "string" ? (
          // screenshot cover, project logo pinned in the corner
          <div className="relative w-full h-full">
            <img
              src={cover}
              alt={item.title}
              loading="lazy"
              className="w-full h-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <img
              src={item.logo}
              alt=""
              aria-hidden
              className="absolute bottom-2 left-2 size-9 rounded-lg shadow-md"
            />
          </div>
        ) : typeof item.logo === "string" ? (
          <img
            src={item.logo}
            alt={item.title}
            className="max-h-16 max-w-16 object-contain"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            {item.logo}
          </div>
        )}
      </div>

      {/* Main content wrapper */}
      <div className="flex-1 flex flex-col gap-2 min-w-0">
        {/* Title + code visibility */}
        <div className="flex items-center justify-between gap-2 min-w-0">
          <h2
            className={cn(
              "text-sm font-semibold leading-tight truncate transition-colors",
              isReady &&
                "group-hover:text-zinc-400 dark:group-hover:text-zinc-300",
            )}
          >
            {item.title}
          </h2>
          <RepoBadge id={item.href.split("/").pop()} />
        </div>

        {/* Description */}
        <p
          className="text-xs leading-relaxed"
          style={{ color: isDark ? "rgba(237,237,237,0.5)" : "#888" }}
        >
          {item.description[lang]}
        </p>

        {/* Status badge for unavailable - at bottom */}
        {/* {!isReady && (
          <span
            className="text-[12px] sm:text-[11px] font-semibold px-3 py-1 rounded-full whitespace-nowrap uppercase tracking-wide w-fit mt-1"
            style={{
              backgroundColor: isDark
                ? "rgba(107,114,128,0.2)"
                : "rgba(107,114,128,0.1)",
              color: isDark ? "rgba(209,213,219,0.7)" : "#666",
            }}
          >
            {t.projects.noDetails}
          </span>
        )} */}
      </div>
    </div>
  );
};
