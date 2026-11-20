"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/utils/cn";

const ScrollArrow = ({
  side,
  onClick,
}: {
  side: "left" | "right";
  onClick: () => void;
}) => {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={side === "left" ? "Scroll left" : "Scroll right"}
      onClick={onClick}
      data-no-carousel-cursor
      className={cn(
        "absolute top-1/2 -translate-y-1/2 z-10 flex items-center justify-center size-6 rounded-full",
        "border border-border/60 bg-background/90 backdrop-blur-sm text-muted-foreground",
        "hover:text-foreground transition-colors cursor-pointer",
        side === "left" ? "left-0" : "right-0",
      )}
    >
      <Icon size={12} />
    </button>
  );
};

/**
 * Single horizontally scrolling row. Arrows and edge fades appear only when
 * the content overflows on that side.
 */
export const HorizontalScroller = ({
  children,
  className,
  onOverflowChange,
  ...rest
}: {
  children: React.ReactNode;
  /** classes for the scrolling row (e.g. gap) */
  className?: string;
  /** called when the row starts or stops overflowing */
  onOverflowChange?: (overflowing: boolean) => void;
} & Omit<React.HTMLAttributes<HTMLDivElement>, "className" | "children">) => {
  const ref = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 1);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    onOverflowChange?.(el.scrollWidth > el.clientWidth + 1);
  }, [onOverflowChange]);

  useEffect(() => {
    update();
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    // children can change width without resizing the scroller itself
    Array.from(el.children).forEach((c) => ro.observe(c));
    return () => ro.disconnect();
  }, [update, children]);

  const scrollBy = (dir: 1 | -1) =>
    ref.current?.scrollBy({
      left: dir * ref.current.clientWidth * 0.7,
      behavior: "smooth",
    });

  const mask = `linear-gradient(to right, ${canLeft ? "transparent, black 40px" : "black"}, ${canRight ? "black calc(100% - 40px), transparent" : "black"})`;

  return (
    <div className="relative">
      <div
        ref={ref}
        onScroll={update}
        className={cn(
          "flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          className,
        )}
        style={{ maskImage: mask, WebkitMaskImage: mask }}
        {...rest}
      >
        {children}
      </div>
      {canLeft && <ScrollArrow side="left" onClick={() => scrollBy(-1)} />}
      {canRight && <ScrollArrow side="right" onClick={() => scrollBy(1)} />}
    </div>
  );
};
