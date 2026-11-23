"use client";
import React, {
  useRef,
  useState,
  useEffect,
  useCallback,
  Suspense,
  JSX,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Modal } from "@components/Modal";
import { GlassmorphismBoxLayover } from "@components/GlassmorphismBoxLayover";
import Loading from "@components/Loading";

const ImageViewer = React.lazy(() => import("@components/ImageViewer"));

type ImageItem = { src: string; alt: string };

export function ImageSwiper({ images }: { images: ImageItem[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const figureRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [trackHeight, setTrackHeight] = useState<number | undefined>(undefined);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [modalContent, setModalContent] = useState<JSX.Element | null>(null);

  const updateHeight = useCallback((index: number) => {
    const fig = figureRefs.current[index];
    if (fig) setTrackHeight(fig.offsetHeight);
  }, []);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 1);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
    const slideWidth = el.clientWidth;
    if (slideWidth > 0) {
      const idx = Math.round(el.scrollLeft / slideWidth);
      setActiveIndex(idx);
      updateHeight(idx);
    }
  }, [updateHeight]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const imgs = el.querySelectorAll("img");
    const onLoad = () => {
      checkScroll();
      updateHeight(activeIndex);
    };
    imgs.forEach((img) => img.addEventListener("load", onLoad));
    checkScroll();

    const ro = new ResizeObserver(() => updateHeight(activeIndex));
    figureRefs.current.forEach((f) => f && ro.observe(f));

    window.addEventListener("resize", checkScroll);
    return () => {
      window.removeEventListener("resize", checkScroll);
      ro.disconnect();
      imgs.forEach((img) => img.removeEventListener("load", onLoad));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkScroll]);

  const scrollTo = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
  };

  const scroll = (dir: "left" | "right") =>
    scrollTo(activeIndex + (dir === "left" ? -1 : 1));

  const isSingle = images.length === 1;

  return (
    <div className="relative w-full flex flex-col items-center gap-3">
      {/* track */}
      <div
        className="relative w-full overflow-hidden transition-[height] duration-300 rounded-xl bg-muted"
        style={{ height: trackHeight }}
      >
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex snap-x snap-mandatory overflow-x-scroll"
          style={{ scrollbarWidth: "none" }}
        >
          {images.map((img, i) => (
            <figure
              key={i}
              ref={(el) => {
                figureRefs.current[i] = el;
              }}
              className="flex-shrink-0 snap-center w-full m-0 flex justify-center"
              style={{ minWidth: "100%" }}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="max-w-full h-auto rounded-xl object-contain mx-auto cursor-pointer"
                loading="lazy"
                onClick={() => {
                  const srcs = images.map((im) => im.src);
                  setModalContent(
                    <ImageViewer
                      closeViewer={() => setModalContent(null)}
                      images={srcs}
                      initialIndex={i}
                    />,
                  );
                }}
              />
            </figure>
          ))}
        </div>

        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            aria-label="Previous"
            className="absolute left-2 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-8 h-8 rounded-full bg-card/80 border border-border text-foreground shadow-md backdrop-blur-sm hover:bg-card transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
        )}

        {canScrollRight && (
          <button
            onClick={() => scroll("right")}
            aria-label="Next"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-8 h-8 rounded-full bg-card/80 border border-border text-foreground shadow-md backdrop-blur-sm hover:bg-card transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        )}
      </div>

      {/* dot indicators */}
      {!isSingle && (
        <div className="flex items-center gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`transition-all duration-300 rounded-full h-1.5 ${
                i === activeIndex
                  ? "bg-accent w-5"
                  : "bg-muted-foreground/40 w-1.5"
              }`}
            />
          ))}
        </div>
      )}

      {modalContent && (
        <Modal className="z-50 !basis-full !w-full !min-w-0 !max-w-full !h-full !max-h-full !rounded-none !pl-0">
          <Suspense fallback={<Loading />}>
            <GlassmorphismBoxLayover
              containerClassName="!rounded-none"
              className="h-full !flex !text-white !p-0 !bg-zinc-950 overflow-hidden"
            >
              {modalContent}
            </GlassmorphismBoxLayover>
          </Suspense>
        </Modal>
      )}
    </div>
  );
}
