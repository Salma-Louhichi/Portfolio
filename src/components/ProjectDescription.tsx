"use client";

import React, { ReactNode, useEffect, useState } from "react";
import { TechStackList } from "./TechStackList";
import ImageGrid from "./ProjectDescription/ImageGrid";
import { ImageOff } from "lucide-react";
import { Suspense } from "react";
import { useTranslation } from "@/hooks/useTranslation";
import type { ProjectRole } from "@/utils/translations";

const ProjectDescription = React.forwardRef(
  (
    {
      id,
      isCurrent = false,
      description = "",
      stack = [],
      className = "",
      gallery = {},
      galleryPlayground,
      showEmptyGallery = true,
      onGalleryOpened = () => undefined,
      headerActions,
    }: {
      isCurrent?: boolean;
      id: string;
      link?: string | null;
      description: ReactNode;
      /** Shown in the carousel header, not in the content */
      role?: ProjectRole;
      hint?: { text: string; className?: string };
      locked?: boolean;
      stack?: Array<string>;
      className?: string;
      gallery?: {
        images?: Array<string>;
      };
      galleryPlayground?: ReactNode;
      /** When false, the gallery section is hidden entirely if there are no images or playground */
      showEmptyGallery?: boolean;
      onGalleryOpened?: () => void;
      headerActions?: ReactNode;
    },
    ref: React.ForwardedRef<HTMLSpanElement | null>,
  ) => {
    const { t } = useTranslation();
    const [viewGallery, setviewGallery] = useState(false);
    const [stackOverflowing, setStackOverflowing] = useState(false);
    const hasGallery = !!gallery?.images || !!galleryPlayground;

    useEffect(() => {
      if (onGalleryOpened && viewGallery && isCurrent) onGalleryOpened();
    }, [viewGallery, onGalleryOpened, isCurrent]);

    useEffect(() => {
      if (!isCurrent) setviewGallery(false);
    }, [isCurrent]);

    return (
      <span ref={ref} className={`pb-6 flex flex-col gap-0 ${className ?? ""}`}>
        {headerActions}
        {!stack.length ? null : (
          <div className="flex flex-col gap-2.5 pt-5 px-4">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {t.project.techKeywords}
              {stackOverflowing && (
                <span className="normal-case tracking-normal font-normal text-muted-foreground/80">
                  •{" "}
                  {t.project.techCountFmt.replace("{n}", String(stack.length))}
                </span>
              )}
            </p>
            <TechStackList
              list={stack}
              scrollable
              onOverflowChange={setStackOverflowing}
            />
          </div>
        )}
        {!description ? null : (
          <div className="flex flex-col px-4 gap-3 text-sm text-foreground pt-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {t.project.overview}
            </p>
            <div
              className={[
                "flex flex-col gap-2 whitespace-normal",
                // ul reset
                "[&_ul]:list-none [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2.5",
                // each li: plain line with a small accent dot
                "[&_li]:relative [&_li]:pl-4 [&_li]:leading-relaxed [&_li]:text-muted-foreground",
                "[&_li:before]:content-[''] [&_li:before]:absolute [&_li:before]:left-0 [&_li:before]:top-[0.6em]",
                "[&_li:before]:size-1.5 [&_li:before]:rounded-full",
                "[&_li:before]:bg-foreground",
                // bold styling
                "[&_b]:text-foreground [&_b]:font-medium",
                "[&_span.italic]:text-muted-foreground",
              ].join(" ")}
            >
              {description}
            </div>
            {(hasGallery || showEmptyGallery) && (
              <div className="flex flex-col gap-3 pt-5 pb-2">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  {t.project.gallery}
                  {!!gallery?.images?.length && (
                    <span className="normal-case tracking-normal font-normal text-muted-foreground/80">
                      •{" "}
                      {t.project.photosCountFmt.replace(
                        "{n}",
                        String(gallery.images.length),
                      )}
                    </span>
                  )}
                </p>
                {gallery?.images ? (
                  <div className="flex flex-col gap-3">
                    <ImageGrid
                      onImageClick={onGalleryOpened}
                      images={gallery.images}
                      preview={!viewGallery}
                      metadata={{ projectId: id }}
                    />
                  </div>
                ) : galleryPlayground ? (
                  <Suspense
                    fallback={
                      <div className="h-[208px] flex items-center justify-center text-muted-foreground/30 text-sm font-poppins">
                        Loading…
                      </div>
                    }
                  >
                    {galleryPlayground}
                  </Suspense>
                ) : (
                  <div className="h-[208px] md:h-[288px] flex flex-col items-center justify-center gap-3 text-muted-foreground/40">
                    <ImageOff size={36} strokeWidth={1.2} />
                    <span className="text-sm font-medium font-poppins">
                      {t.project.noScreenshots}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </span>
    );
  },
);

ProjectDescription.displayName = "Project description";

export { ProjectDescription };
