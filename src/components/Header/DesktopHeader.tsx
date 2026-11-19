"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import ThemeAndSettings from "./ThemeAndSettings";
import HeaderButtonGroups from "./HeaderButtonsGroup";

/**
 * Desktop header. At the top of the page it is the open bar; once the user scrolls
 * down it turns into a compact floating pill pinned to the top (fade + slide + unblur),
 * and turns back into the bar near the top.
 */
export const DesktopHeader = () => {
  const [compact, setCompact] = useState(false);
  // only animate the way back once the pill has been shown (not on first load)
  const wasCompact = useRef(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        // hysteresis so it doesn't flicker around one value
        setCompact((c) => (c ? y > 24 : y > 80));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (compact) wasCompact.current = true;
  }, [compact]);

  return (
    // fixed height placeholder: the page doesn't jump when the header leaves the flow
    <div className="hidden md:flex h-[80px] items-center justify-center">
      <div
        id="portfolio-header"
        data-compact={compact}
        className={cn(
          "group/header flex items-center",
          compact
            ? "fixed left-1/2 top-3 z-50 -translate-x-1/2 gap-5 rounded-full border border-zinc-500/20 bg-background/75 py-1.5 pe-1.5 ps-1.5 shadow-[0_12px_40px_-12px_rgba(236,72,153,0.35)] backdrop-blur-xl backdrop-saturate-150 animate-[header-pill-in_.55s_cubic-bezier(.2,.8,.2,1)_both]"
            : cn(
                // default bar: same layout as before
                "relative w-full md:!w-[840px] lg:!w-5/12 lg:!min-w-[840px] py-5 !justify-between",
                wasCompact.current && "animate-[header-bar-in_.45s_ease-out_both]",
              ),
        )}
      >
        <div className="flex items-center gap-3">
          <HeaderButtonGroups />
        </div>
        <ThemeAndSettings />
      </div>
    </div>
  );
};
