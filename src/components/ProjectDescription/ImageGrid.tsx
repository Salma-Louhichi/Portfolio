import { getProjectImageComments } from "@/utils/projectImagesComments";
import { GlassmorphismBoxLayover } from "@components/GlassmorphismBoxLayover";
import Loading from "@components/Loading";
import { Modal } from "@components/Modal";
import React, { JSX, Suspense, useState } from "react";
import { cn } from "@/utils/cn";
import { ZoomIn, MessageSquare } from "lucide-react";
import { useTranslation } from "@/hooks/useTranslation";

const ImageViewer = React.lazy(() => import("@components/ImageViewer"));

const PREVIEW_COUNT = 5;

// Preview bento layout (5 images, 3-col grid):
// Row 0: [0:1c,2r][1:1c,1r][2:1c,1r]
// Row 1: [0:cont ][3:1c,1r][+N:1c,1r]
const previewSpan = (idx: number): string => {
  switch (idx) {
    case 0:
      return "col-span-1 row-span-2";
    case 1:
      return "col-span-1 row-span-1";
    case 2:
      return "col-span-1 row-span-1";
    case 3:
      return "col-span-1 row-span-1";
    case 4:
      return "col-span-1 row-span-1"; // "+N more"
    default:
      return "col-span-1 row-span-1";
  }
};

// Full gallery repeating pattern (groups of 7, 4-col grid):
// Row n+0: [A:2c,2r][A:cont][B:1c,1r][C:1c,1r]
// Row n+1: [A:cont ][A:cont][D:1c,2r][E:1c,1r]
// Row n+2: [F:2c,1r][F:cont][D:cont ][G:1c,1r]
const fullSpan = (idx: number): string => {
  const pos = idx % 7;
  switch (pos) {
    case 0:
      return "col-span-2 row-span-2";
    case 1:
      return "col-span-1 row-span-1";
    case 2:
      return "col-span-1 row-span-1";
    case 3:
      return "col-span-1 row-span-2";
    case 4:
      return "col-span-1 row-span-1";
    case 5:
      return "col-span-2 row-span-1";
    case 6:
      return "col-span-1 row-span-1";
    default:
      return "col-span-1 row-span-1";
  }
};

const ImageGrid = ({
  images,
  preview = true,
  onImageClick = () => undefined,
  metadata,
}: {
  images: Array<string>;
  preview?: boolean;
  onImageClick?: () => void;
  metadata?: Record<string, string>;
}) => {
  const { t, lang } = useTranslation();
  const [modalContent, setmodalContent] = useState<JSX.Element | null>(null);

  const visibleImages = preview ? images.slice(0, PREVIEW_COUNT) : images;
  const remainingCount = images.length - PREVIEW_COUNT;

  const imageHasComment = (index: number) => {
    const name = images.at(index)?.split("/").at(-1);
    return !!getProjectImageComments(metadata?.projectId ?? "", name ?? "");
  };

  return (
    <>
      <div
        // images have their own click/hover; hide the carousel's custom cursor + right-click hint here
        data-no-carousel-cursor
        className={cn(
          "grid gap-2",
          preview
            ? "grid-cols-3 auto-rows-[100px] md:auto-rows-[140px]"
            : "grid-cols-2 md:grid-cols-4 auto-rows-[100px] md:auto-rows-[140px] [grid-auto-flow:row_dense]",
        )}
      >
        {visibleImages.map((img, idx) => {
          const span = preview ? previewSpan(idx) : fullSpan(idx);
          const isLastPreview = preview && idx === PREVIEW_COUNT - 1;
          const showMoreBadge = isLastPreview && remainingCount > 0;

          return (
            <div
              key={img}
              className={cn(
                "group relative cursor-pointer rounded-xl overflow-hidden bg-muted ring-1 ring-border focus-within:ring-foreground",
                span,
              )}
              onClick={() => {
                setmodalContent(
                  <ImageViewer
                    closeViewer={() => setmodalContent(null)}
                    images={images}
                    initialIndex={idx}
                    comment={(index: number) => {
                      const name = images.at(index)?.split("/").at(-1);
                      return getProjectImageComments(
                        metadata?.projectId ?? "",
                        name ?? "",
                        lang,
                      );
                    }}
                  />,
                );
                if (onImageClick) onImageClick();
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                unselectable="on"
                src={img}
                alt={`Photo ${idx + 1}`}
                // screenshots: anchor to the top so headers stay visible
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                loading="lazy"
              />

              {/* "+N more" overlay on last preview image */}
              {showMoreBadge ? (
                <div className="absolute inset-0 z-20 bg-black/60 group-hover:bg-black/70 transition-colors flex flex-col items-center justify-center gap-0.5 pointer-events-none">
                  <span className="text-white text-2xl font-semibold font-poppins tracking-tight tabular-nums">
                    +{remainingCount}
                  </span>
                  <span className="text-white/70 text-[12px] font-medium font-poppins">
                    {t.project.morePhotos}
                  </span>
                </div>
              ) : (
                /* Hover: small "View" chip instead of a full overlay */
                <div className="absolute bottom-2 right-2 z-10 flex items-center gap-1 px-2 py-1 rounded-full bg-black/70 text-white text-[12px] font-medium font-poppins opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 pointer-events-none">
                  <ZoomIn size={12} />
                  {t.project.view}
                </div>
              )}

              {/* Comment indicator */}
              {imageHasComment(idx) && (
                <div className="absolute top-2 left-2 z-10 flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/70 text-white pointer-events-none">
                  <MessageSquare size={10} />
                  <span className="text-[11px] font-medium font-poppins leading-4">
                    {t.project.note}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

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
    </>
  );
};

export default ImageGrid;
