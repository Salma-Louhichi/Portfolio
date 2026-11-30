"use client";

import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { appActions } from "@/redux/reducers/app";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Moon, SunMedium, Languages, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { Modal } from "@components/Modal";
import { useTranslation } from "@/hooks/useTranslation";

const LANG_META = {
  en: { label: "English", preview: "Welcome to my portfolio" },
  fr: { label: "Français", preview: "Bienvenue sur mon portfolio" },
  de: { label: "Deutsch", preview: "Willkommen in meinem Portfolio" },
  ar: { label: "العربية", preview: "أهلاً بك في ملفي الشخصي" },
} as const;

const ThemeAndSettings = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const currentLang = useAppSelector((s) => s.app.language);
  const { t } = useTranslation();
  const [showLangModal, setShowLangModal] = useState(false);
  // the language is only known in the browser: show the label after mount so it matches the server HTML
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [pendingLang, setPendingLang] = useState<"en" | "fr" | "de" | "ar">(currentLang ?? "en");

  const openModal = () => {
    setPendingLang(currentLang ?? "en");
    setShowLangModal(true);
  };
  const closeModal = () => {
    setShowLangModal(false);
    setPendingLang(currentLang ?? "en");
  };
  const handleSave = () => {
    dispatch(appActions.setLanguage(pendingLang));
    setShowLangModal(false);
    window.location.reload()
  };

  const openSearch = () => dispatch(appActions.toggleSettingsModal());

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        dispatch(appActions.toggleSettingsModal());
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [dispatch]);

  const { theme, setTheme } = useTheme();

  return (
    <>
      <div className="hidden md:flex items-center gap-2 z-0">
        {/* Search trigger */}
        <button
          aria-label="Search (Ctrl+K)"
          onClick={openSearch}
          className="group flex items-center gap-2.5 pl-3.5 pr-2 h-10 min-w-[230px] group-data-[compact=true]/header:min-w-0 group-data-[compact=true]/header:w-10 group-data-[compact=true]/header:px-0 group-data-[compact=true]/header:justify-center rounded-full relative border border-zinc-300 dark:border-zinc-700 bg-card shadow-sm hover:shadow-md transition-shadow cursor-pointer"
        >
          {/* Pink segment circling the border slowly, growing and shrinking */}
          <svg
            aria-hidden="true"
            className="absolute -inset-px w-[calc(100%+2px)] h-[calc(100%+2px)] overflow-visible pointer-events-none group-data-[compact=true]/header:hidden"
          >
            <rect
              x="0.75"
              y="0.75"
              rx="20.25"
              pathLength={100}
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="moving-border-pink"
              style={{ width: "calc(100% - 1.5px)", height: "calc(100% - 1.5px)" }}
            />
          </svg>
          <Search size={14} strokeWidth={2} className="text-foreground shrink-0" />
          <span className="text-[13px] text-foreground/70 group-hover:text-foreground font-poppins grow text-left transition-colors group-data-[compact=true]/header:hidden">
            {t.search.trigger}
          </span>
          <span className="flex items-center gap-0.5 group-data-[compact=true]/header:hidden">
            <kbd className="text-[10px] font-semibold font-poppins text-muted-foreground bg-muted border border-border rounded px-1.5 leading-[18px]">Ctrl</kbd>
            <kbd className="text-[10px] font-semibold font-poppins text-muted-foreground bg-muted border border-border rounded px-1.5 leading-[18px]">K</kbd>
          </span>
        </button>

        {/* Theme + language pill */}
        <div className="relative flex items-center rounded-full bg-gradient-to-r from-zinc-500/10 via-zinc-400/10 to-zinc-500/10 border border-zinc-400/30 dark:border-zinc-500/25 px-2 py-1 gap-1">
          {/* Theme toggle */}
          <button
            aria-label={mounted && theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="flex items-center justify-center overflow-hidden rounded-full hover:bg-white/10 transition-all size-8"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            <AnimatePresence mode="wait" initial={false}>
              {/* the theme is only known in the browser: show the moon until mounted, like the server */}
              {mounted && theme === "dark" ? (
                <motion.div key="sun" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: 0.18, ease: "easeInOut" }}>
                  <SunMedium size={14} strokeWidth={1.8} className="text-white" />
                </motion.div>
              ) : (
                <motion.div key="moon" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: 0.18, ease: "easeInOut" }}>
                  <Moon size={14} strokeWidth={1.8} className="text-zinc-600 dark:text-zinc-300" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          <span className="w-px h-3.5 bg-zinc-400/25 rounded-full" />

          {/* Language button */}
          <button
            aria-label="Choose language"
            onClick={openModal}
            className="flex items-center justify-center gap-1 px-2 h-8 rounded-full hover:bg-white/10 transition-all overflow-hidden cursor-pointer"
          >
            <Languages size={12} strokeWidth={1.8} className="text-zinc-600 dark:text-zinc-300 shrink-0" />
            <span className="text-[12px] font-semibold font-poppins text-muted-foreground uppercase tracking-wide">
              {mounted ? currentLang : null}
            </span>
          </button>

        </div>
      </div>

      {/* Language modal */}
      {showLangModal && (
        <Modal onClose={closeModal} className="md:!basis-[480px] !overflow-visible">
          <div className="relative rounded-2xl border border-zinc-400/30 dark:border-zinc-500/25 bg-background shadow-[0_8px_40px_rgba(138,113,128,0.14),0_2px_12px_rgba(0,0,0,0.18)] p-4 flex flex-col gap-3">
            {/* inset gradient border */}
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{
                padding: "1px",
                background: "linear-gradient(135deg,rgba(138,113,128,0.45) 0%,rgba(185,160,174,0.3) 50%,rgba(138,113,128,0.4) 100%)",
                WebkitMask: "linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            />

            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold font-poppins text-foreground px-1">{t.pages.chooseLanguage}</span>
              <button
                type="button"
                onClick={closeModal}
                aria-label={t.project.viewer.close}
                className="flex size-8 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <X size={16} strokeWidth={2} />
              </button>
            </div>

            {/* Language cards */}
            <div className="flex flex-col gap-3 mt-1">
            {(["en", "fr", "de", "ar"] as const).map((l) => {
              const meta = LANG_META[l];
              const isSelected = pendingLang === l;
              return (
                <button
                  key={l}
                  onClick={() => setPendingLang(l)}
                  className={cn(
                    "w-full text-left flex flex-col gap-2 px-4 py-5 rounded-xl border transition-all duration-150",
                    isSelected
                      ? "bg-zinc-500/12 border-zinc-400/45"
                      : "bg-muted/20 border-border/40 hover:border-zinc-400/25 hover:bg-zinc-500/5"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className={cn(
                      "text-sm font-semibold font-poppins",
                      isSelected ? "text-zinc-600 dark:text-zinc-300" : "text-foreground"
                    )}>
                      {meta.label}
                    </span>
                    <span className={cn(
                      "text-[11px] font-medium font-poppins px-2 py-0.5 rounded-full border",
                      isSelected
                        ? "bg-zinc-500/20 text-zinc-600 dark:text-zinc-300 border-zinc-400/40"
                        : "bg-muted/40 text-muted-foreground border-border/50"
                    )}>
                      {l.toUpperCase()}
                    </span>
                  </div>
                  <span className="text-[11px] text-muted-foreground font-poppins leading-snug">
                    {meta.preview}
                  </span>
                </button>
              );
            })}
            </div>

            {/* Save row */}
            <div className="flex justify-end pt-1">
              <button
                onClick={handleSave}
                disabled={pendingLang === currentLang}
                className={cn(
                  "px-5 py-1.5 rounded-full text-xs font-semibold font-poppins border transition-all",
                  pendingLang !== currentLang
                    ? "bg-zinc-500/20 text-zinc-600 dark:text-zinc-300 border-zinc-400/50 hover:bg-zinc-500/30"
                    : "bg-muted/20 text-muted-foreground border-border/40 cursor-not-allowed opacity-50"
                )}
              >
                Save
              </button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default ThemeAndSettings;
