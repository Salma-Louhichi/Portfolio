"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useState, useEffect, useMemo, useRef } from "react";
import { useKey } from "react-use";
import { X, MessageSquare, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { useTranslation } from "@/hooks/useTranslation";

/** Ghost button used across the viewer chrome (always on a dark backdrop) */
const ghostButton =
  "flex items-center justify-center gap-1.5 rounded-full text-white/80 hover:text-white bg-white/10 hover:bg-white/20 transition-colors cursor-pointer";

/**
 * Full-screen image lightbox: neutral dark backdrop, counter + note/close bar,
 * side arrows, keyboard/swipe navigation, thumbnail strip and an optional note per image.
 */
export default function ImageViewer({
  images,
  initialIndex = 0,
  closeViewer = () => undefined,
  comment,
}: {
  images: Array<string>;
  initialIndex?: number;
  closeViewer: () => void;
  comment?: ((v: number) => string | null) | string | null;
}) {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [desktopNoteVisible, setDesktopNoteVisible] = useState(true);
  const [mobileNoteOpen, setMobileNoteOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);

  const currentComment = useMemo(() => {
    if (!comment) return null;
    if (typeof comment === "function") return comment(currentIndex);
    return comment;
  }, [comment, currentIndex]);

  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < images.length - 1;
  const goPrev = () => canGoPrev && setCurrentIndex((p) => p - 1);
  const goNext = () => canGoNext && setCurrentIndex((p) => p + 1);

  useKey("Escape", closeViewer, {}, [closeViewer]);
  useKey("ArrowLeft", goPrev, {}, [currentIndex]);
  useKey("ArrowRight", goNext, {}, [currentIndex]);

  useEffect(() => {
    if (initialIndex >= 0 && initialIndex < images.length)
      setCurrentIndex(initialIndex);
  }, [initialIndex, images.length]);

  useEffect(() => {
    setMobileNoteOpen(false);
    // keep the active thumbnail in view
    thumbsRef.current
      ?.querySelector<HTMLElement>(`[data-thumb="${currentIndex}"]`)
      ?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
  }, [currentIndex]);

  const toggleNote = () =>
    window.innerWidth >= 768
      ? setDesktopNoteVisible((v) => !v)
      : setMobileNoteOpen(true);
  const noteShown = !!currentComment && desktopNoteVisible;

  return (
    <div
      // opened from inside the carousel: opt out of its custom cursor / right-click pause
      data-no-carousel-cursor
      className="relative h-full w-full flex overflow-hidden bg-zinc-950 text-white font-poppins"
    >
      {/* Desktop note panel (left) */}
      {currentComment && (
        <aside
          className={cn(
            "hidden md:flex flex-col shrink-0 overflow-hidden border-r border-white/10 bg-zinc-900 transition-[width] duration-200",
            desktopNoteVisible ? "w-80" : "w-0 border-r-0",
          )}
        >
          <div className="w-80 flex flex-col h-full">
            <div className="flex items-center gap-2 px-5 pt-5 pb-3">
              <MessageSquare size={14} className="text-white/60" />
              <span className="text-sm font-semibold">
                {t.project.viewer.aboutImage}
              </span>
            </div>
            <p className="flex-1 overflow-y-auto px-5 pb-5 text-[14px] leading-relaxed text-white/75">
              {currentComment}
            </p>
          </div>
        </aside>
      )}

      {/* Main column */}
      <div className="flex-1 min-w-0 min-h-0 flex flex-col">
        {/* Top bar */}
        <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-3">
          <span className="text-xs font-medium text-white/60 tabular-nums">
            {currentIndex + 1} / {images.length}
          </span>
          <div className="flex items-center gap-2">
            {currentComment && (
              <button
                type="button"
                onClick={toggleNote}
                aria-pressed={noteShown}
                className={cn(
                  ghostButton,
                  "h-9 px-3.5 text-xs font-medium",
                  noteShown &&
                    "md:bg-white md:text-zinc-950 md:hover:bg-white/90",
                )}
              >
                <MessageSquare size={14} />
                {t.project.note}
              </button>
            )}
            <button
              type="button"
              onClick={closeViewer}
              aria-label={t.project.viewer.close}
              className={cn(ghostButton, "size-9")}
            >
              <X size={17} />
            </button>
          </div>
        </div>

        {/* Image stage */}
        <div
          className="relative flex-1 min-h-0 flex items-center justify-center px-4 md:px-20 select-none"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const delta = touchStartX.current - e.changedTouches[0].clientX;
            if (Math.abs(delta) > 40) (delta > 0 ? goNext : goPrev)();
            touchStartX.current = null;
          }}
        >
          <img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`Image ${currentIndex + 1}`}
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl shadow-black/50 animate-fade-in"
          />

          <button
            type="button"
            onClick={goPrev}
            disabled={!canGoPrev}
            aria-label={t.project.viewer.prev}
            className={cn(
              ghostButton,
              "absolute left-2 md:left-5 top-1/2 -translate-y-1/2 size-11 disabled:opacity-0 disabled:pointer-events-none",
            )}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            onClick={goNext}
            disabled={!canGoNext}
            aria-label={t.project.viewer.next}
            className={cn(
              ghostButton,
              "absolute right-2 md:right-5 top-1/2 -translate-y-1/2 size-11 disabled:opacity-0 disabled:pointer-events-none",
            )}
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Thumbnails + hint */}
        <div className="shrink-0 flex flex-col items-center gap-2 px-4 pt-3 pb-4">
          <div
            ref={thumbsRef}
            className="flex max-w-full items-center gap-2 overflow-x-auto px-1 py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {images.map((src, idx) => (
              <button
                key={idx}
                type="button"
                data-thumb={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`${idx + 1} / ${images.length}`}
                aria-current={idx === currentIndex}
                className={cn(
                  "shrink-0 w-16 h-10 rounded-md overflow-hidden transition-all cursor-pointer",
                  idx === currentIndex
                    ? "ring-2 ring-white opacity-100"
                    : "opacity-40 hover:opacity-80",
                )}
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
          <span className="hidden md:block text-[12px] text-white/40">
            {t.project.viewer.hint}
          </span>
        </div>
      </div>

      {/* Mobile note sheet */}
      {mobileNoteOpen && currentComment && (
        <div className="md:hidden absolute inset-x-0 bottom-0 z-40 rounded-t-2xl bg-zinc-900 border-t border-white/10 animate-fade-in">
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <div className="flex items-center gap-2">
              <MessageSquare size={14} className="text-white/60" />
              <span className="font-semibold text-sm">
                {t.project.viewer.aboutImage}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileNoteOpen(false)}
              aria-label={t.project.viewer.close}
              className={cn(ghostButton, "size-8")}
            >
              <X size={14} />
            </button>
          </div>
          <p className="px-4 pb-6 text-sm leading-relaxed max-h-[40vh] overflow-y-auto text-white/80">
            {currentComment}
          </p>
        </div>
      )}
    </div>
  );
}
