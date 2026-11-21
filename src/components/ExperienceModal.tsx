"use client";
import { useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Milestone, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { appActions } from "@/redux/reducers/app";
import { useTranslation } from "@/hooks/useTranslation";
import { ExperienceTimeline } from "./ExperienceTimeline";
import { Modal } from "./Modal";

/**
 * Global work-experience modal (bottom sheet on mobile, dialog on desktop).
 * Open from anywhere with dispatch(appActions.openExperience("all" | companyId)).
 */
export const ExperienceModal = () => {
  const dispatch = useAppDispatch();
  const value = useAppSelector((s) => s.app.experienceModal);
  const close = useCallback(
    () => dispatch(appActions.closeExperience()),
    [dispatch],
  );
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { t } = useTranslation();

  const open = value !== null;
  const only = !value || value === "all" ? [] : [value];

  return (
    <>
      {open &&
        createPortal(
          <AnimatePresence>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-[998] bg-black/50 backdrop-blur-[2px] md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => close()}
            />
            {/* Bottom sheet */}
            <motion.div
              key="sheet"
              className="fixed z-[999] bottom-0 left-0 right-0 rounded-t-2xl overflow-hidden flex flex-col md:hidden"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 340, damping: 34 }}
              style={{
                background: isDark ? "#120c10" : "#ffffff",
                borderTop: isDark
                  ? "1px solid rgba(138,113,128,0.2)"
                  : "1px solid rgba(0,0,0,0.07)",
                boxShadow: isDark
                  ? "0 -8px 48px rgba(79,63,74,0.2), 0 -2px 12px rgba(0,0,0,0.6)"
                  : "0 -4px 32px rgba(0,0,0,0.1)",
                maxHeight: "82vh",
              }}
            >
              {/* Drag handle */}
              <div className="flex justify-center pt-3 pb-1 shrink-0">
                <div
                  className="w-10 h-1 rounded-full"
                  style={{
                    background: isDark
                      ? "rgba(138,113,128,0.3)"
                      : "rgba(0,0,0,0.12)",
                  }}
                />
              </div>
              {/* Header */}
              <div
                className="shrink-0 flex items-center justify-between px-5 py-3 border-b"
                style={{
                  borderColor: isDark
                    ? "rgba(138,113,128,0.15)"
                    : "rgba(0,0,0,0.06)",
                }}
              >
                <div className="flex items-center gap-2">
                  <Milestone size={14} className="text-foreground" />
                  <span className="font-semibold text-sm font-poppins text-foreground">
                    {t.common.workExperience}
                  </span>
                </div>
                <button
                  onClick={() => close()}
                  className="size-7 rounded-full flex items-center justify-center transition-colors"
                  style={{
                    background: isDark
                      ? "rgba(138,113,128,0.12)"
                      : "rgba(0,0,0,0.06)",
                    color: isDark ? "rgba(227,200,214,0.7)" : "#666",
                  }}
                >
                  <X size={14} />
                </button>
              </div>
              {/* Scrollable content */}
              <div className="overflow-y-auto flex-1 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
                <div className="px-4 py-5">
                  <ExperienceTimeline
                    only={only}
                    stickyTopPx={0}
                    stickyBgClass={isDark ? "bg-[#120c10]" : "bg-white"}
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>,
          document.body,
        )}
      {/* Desktop experience modal */}
      {open && (
        <Modal
          onClose={() => close()}
          className="hidden md:block !max-h-[85vh] !overflow-y-auto md:!basis-[600px] md:!max-h-[85vh] [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
        >
          <div className="bg-background rounded-xl">
            <div className="sticky top-0 z-30 flex items-center justify-between px-5 py-4 border-b border-border/40 bg-background/95 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Milestone size={14} className="text-foreground" />
                <span className="font-semibold text-sm font-poppins text-foreground">
                  {t.common.workExperience}
                </span>
              </div>
              <button
                onClick={() => close()}
                className="p-1 rounded-full hover:bg-muted/60 transition-colors"
              >
                <X size={15} className="text-muted-foreground" />
              </button>
            </div>
            <div className="px-4 py-5">
              <ExperienceTimeline only={only} stickyTopPx={53} />
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};
