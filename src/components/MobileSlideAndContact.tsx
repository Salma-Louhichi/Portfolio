"use client";

import { useTheme } from "next-themes";
import { cn } from "@/utils/cn";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useWindowSize } from "react-use";
import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpen, Search, Languages, Reply, Sun, Moon } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { appActions } from "@/redux/reducers/app";
import { useTranslation } from "@/hooks/useTranslation";
import { Search as SearchComponent } from "@/components/Header/Search";

const LANG_META = {
  en: { label: "English", preview: "Welcome to my portfolio" },
  fr: { label: "Français", preview: "Bienvenue sur mon portfolio" },
  de: { label: "Deutsch", preview: "Willkommen in meinem Portfolio" },
  ar: { label: "العربية", preview: "أهلاً بك في ملفي الشخصي" },
} as const;

const contacts = [
  { name: "Email", url: "mailto:louhichi-salma@outlook.fr" },
  { name: "Github", url: "https://github.com/Salma-Louhichi" },
  { name: "Linkedin", url: "https://www.linkedin.com/in/salma-louhichi/" },
  { name: "Whatsapp", url: "https://wa.me/21651703123" },
];

type SummaryItem = {
  text: string;
  type: "Title" | "Subtitle";
  element: HTMLElement;
};

const DRAWER_CLS =
  "absolute left-0 right-0 mx-auto max-w-[500px] w-full z-[998] rounded-2xl overflow-hidden bg-card border border-border shadow-[0_-8px_32px_-12px_rgba(0,0,0,0.25)] dark:shadow-[0_-8px_32px_-12px_rgba(0,0,0,0.7)]";
const DRAWER_HEADER_CLS =
  "flex items-center justify-between px-4 py-2.5 border-b border-border";
const DRAWER_TITLE_CLS =
  "text-[11px] font-semibold uppercase tracking-[0.18em] font-poppins text-muted-foreground";
const DRAWER_CLOSE_CLS =
  "rounded-full p-1 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors";

type DrawerName = "contacts" | "search" | "lang" | "summary";

export const MobileSlideAndContact = ({}) => {
  const { width: windowWidth } = useWindowSize();
  const { theme, setTheme } = useTheme();
  const dispatch = useAppDispatch();
  const currentLang = useAppSelector((s) => s.app.language);
  const { t } = useTranslation();

  const isDark = theme === "dark";
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // ────────────────────────────────────────────────────────────────────────

  const iconBtnCls = (active = false) =>
    cn(
      "flex-1 flex items-center justify-center gap-1 h-full rounded-full transition-colors",
      active
        ? "bg-foreground text-background"
        : "text-foreground active:bg-muted",
    );

  // Theme toggle button
  const ThemeButton = (
    <button
      onClick={() => {
        setTheme(theme === "dark" ? "light" : "dark");
        setActiveDrawer(null);
      }}
      className={iconBtnCls()}
      aria-label="Toggle theme"
    >
      {isDark ? <Sun size={13} /> : <Moon size={13} />}
    </button>
  );

  const params = useParams();
  const isInProject = !!params.project;
  const [inProjectSection, setinProjectSection] = useState<
    "summary" | "initials"
  >("initials");

  // Watch body.modal-open — but NOT for our own drawers
  const [isModalOpen, setIsModalOpen] = useState(false);
  const prevModalOpen = useRef(false);
  const [pointerBlocked, setPointerBlocked] = useState(false);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const open = document.body.classList.contains("modal-open");
      setIsModalOpen(open);

      // modal just closed → block pointer events briefly to prevent click-through
      if (prevModalOpen.current && !open) {
        setPointerBlocked(true);
        setTimeout(() => setPointerBlocked(false), 350);
      }
      prevModalOpen.current = open;
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  // ── Project summary ──────────────────────────────────────────────────────
  const [summaryItems, setSummaryItems] = useState<SummaryItem[]>([]);
  const [activeSummaryIdx, setActiveSummaryIdx] = useState(0);

  const loadSummaryItems = useCallback(() => {
    const parentOfAll = document.querySelector("div.parent-of-all");
    if (!parentOfAll) return;
    const all = Array.from(
      parentOfAll.querySelectorAll(".section-title,.section-subtitle"),
    );
    const half = all.slice(0, Math.ceil(all.length / 2));
    if (half.length) {
      setSummaryItems(
        half.map((e) => ({
          text: e.textContent!.trim(),
          type: e.classList.contains("section-title") ? "Title" : "Subtitle",
          element: e as HTMLElement,
        })),
      );
    }
  }, []);

  useEffect(() => {
    if (!isInProject) return;
    loadSummaryItems();
    const timeout = setTimeout(loadSummaryItems, 800);
    return () => clearTimeout(timeout);
  }, [isInProject, loadSummaryItems]);

  useEffect(() => {
    if (!summaryItems.length) return;
    const handler = () => {
      const positions = summaryItems.map(
        (e) => e.element.getBoundingClientRect().top + window.scrollY,
      );
      for (let i = positions.length - 1; i >= 0; i--) {
        if (window.scrollY + 120 >= positions[i]) {
          setActiveSummaryIdx(i);
          return;
        }
      }
      setActiveSummaryIdx(0);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [summaryItems]);

  const navigateToSection = useCallback(
    (idx: number) => {
      const item = summaryItems[idx];
      if (!item) return;
      window.scrollTo({
        behavior: "smooth",
        top: item.element.getBoundingClientRect().top + window.scrollY - 110,
      });
      setActiveDrawer(null);
    },
    [summaryItems],
  );
  // ────────────────────────────────────────────────────────────────────────

  // ── Single drawer state (prevents superposition) ─────────────────────────
  const [activeDrawer, setActiveDrawer] = useState<DrawerName | null>(null);
  const [pendingLang, setPendingLang] = useState<"en" | "fr" | "de" | "ar">(
    currentLang ?? "en",
  );

  const toggleDrawer = (drawer: DrawerName) => {
    setActiveDrawer((v) => (v === drawer ? null : drawer));
  };

  const openLangDrawer = () => {
    setPendingLang(currentLang ?? "en");
    setActiveDrawer((v) => (v === "lang" ? null : "lang"));
  };

  const closeAllDrawers = () => setActiveDrawer(null);

  const saveLang = () => {
    dispatch(appActions.setLanguage(pendingLang));
    setActiveDrawer(null);
    window.location.reload();
  };

  // 2×2 contact icons as the "user" button face
  const ContactGridIcon = (active: boolean) => (
    <div className="grid grid-cols-2 gap-[3px]">
      {contacts.map((e) => (
        <Image
          key={e.name}
          alt={e.name}
          src={`/images/contact/${e.name.toLowerCase()}.svg`}
          width={8}
          height={8}
          className={active ? "invert-0 dark:invert" : "invert dark:invert-0"}
        />
      ))}
    </div>
  );

  // The 4-button section — each button is 1/4 width
  const ActionButtons = (
    <>
      {ThemeButton}
            <button
        onClick={() => toggleDrawer("contacts")}
        className={iconBtnCls(activeDrawer === "contacts")}
        aria-label="Contacts"
      >
        {ContactGridIcon(activeDrawer === "contacts")}
      </button>
            <button
        onClick={() => toggleDrawer("search")}
        className={iconBtnCls(activeDrawer === "search")}
        aria-label="Search"
      >
        <Search size={13} />
      </button>
            <button
        onClick={openLangDrawer}
        className={cn(iconBtnCls(activeDrawer === "lang"))}
        aria-label="Language"
      >
        <Languages size={12} />
        <span className="text-[10px] font-semibold font-poppins uppercase leading-none">
          {currentLang}
        </span>
      </button>
    </>
  );

  // Window size is unknown on the server: render only after mount to avoid a hydration mismatch
  if (!mounted || windowWidth >= 768 || isModalOpen) return null;

  return (
    <>
      {/* Bar */}
      <div
        className="!max-w-[500px] !left-0 !right-0 !mx-auto !z-[999] !flex !items-center !justify-center w-[calc(100%-20px)] md:!hidden fixed"
        id="mobile-fixed-bar"
        style={{
          pointerEvents: pointerBlocked ? "none" : "auto",
          bottom: "calc(env(safe-area-inset-bottom, 0px) + 1rem)",
        }}
      >
        <motion.div
          className="w-full"
          animate={{ y: [0, -4, 0] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        >
          <div className="overflow-hidden w-full flex items-center gap-1 h-14 p-1.5 rounded-full border border-border bg-background/85 backdrop-blur-xl backdrop-saturate-150 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.3)] dark:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)]">
            {isInProject && inProjectSection === "summary" ? (
              <button
                onClick={() => toggleDrawer("summary")}
                className={cn(
                  "flex items-center justify-center grow min-w-0 h-full gap-1.5 px-3 rounded-full font-poppins text-xs font-medium tracking-wide transition-colors",
                  activeDrawer === "summary"
                    ? "bg-foreground text-background"
                    : "text-foreground active:bg-muted",
                )}
              >
                {!(activeSummaryIdx > 0 && summaryItems[activeSummaryIdx]) && (
                  <BookOpen size={12} className="shrink-0" />
                )}
                <span className="whitespace-nowrap overflow-hidden max-w-full text-ellipsis text-xs">
                  {activeSummaryIdx > 0 && summaryItems[activeSummaryIdx]
                    ? summaryItems[activeSummaryIdx].text
                    : "Summary"}
                </span>
              </button>
            ) : (
              <div className="flex items-stretch gap-1 flex-1 overflow-hidden h-full">
                {ActionButtons}
              </div>
            )}
            {isInProject && (
              <>
                                <div
                  className={cn(
                    iconBtnCls(inProjectSection === "summary"),
                    "!flex-grow-0 !basis-1/5 cursor-pointer",
                  )}
                  onClick={() => {
                    setActiveDrawer(null);
                    setinProjectSection((p) =>
                      p === "initials" ? "summary" : "initials",
                    );
                  }}
                >
                  {inProjectSection === "initials" && (
                    <BookOpen
                      size={15}
                      className="animate-bounce"
                    />
                  )}
                  {inProjectSection === "summary" && (
                    <Reply size={15} />
                  )}
                </div>
              </>
            )}
          </div>
        </motion.div>

        {/* Summary drawer */}
        <AnimatePresence>
          {activeDrawer === "summary" && (
            <motion.div
              key="summary-drawer"
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className={DRAWER_CLS}
              style={{ bottom: "calc(100% + 8px)" }}
            >
              <div
                className={DRAWER_HEADER_CLS}
              >
                <span
                  className={DRAWER_TITLE_CLS}
                >
                  Summary
                </span>
                <button
                  onClick={closeAllDrawers}
                  className={DRAWER_CLOSE_CLS}
                >
                  <X size={13} />
                </button>
              </div>
              <div className="max-h-[45vh] overflow-y-auto overscroll-contain">
                {summaryItems.length === 0 ? (
                  <p
                    className="px-4 py-4 text-xs font-poppins text-muted-foreground"
                  >
                    No sections found.
                  </p>
                ) : (
                  summaryItems.map((item, i) => (
                    <button
                      key={i}
                      onClick={() => navigateToSection(i)}
                      className={cn(
                        "w-full text-left transition-all duration-150 font-poppins",
                        item.type === "Title"
                          ? "px-4 py-2.5 text-xs font-medium"
                          : "px-7 py-2 text-[12px] font-normal",
                        i === activeSummaryIdx
                          ? "bg-muted text-foreground font-semibold"
                          : "text-muted-foreground hover:bg-muted/60",
                      )}
                    >
                      <span className="flex items-center gap-2">
                        {item.type === "Subtitle" && (
                          <span
                            className={cn(
                              "w-px h-3 rounded-full shrink-0",
                              i === activeSummaryIdx
                                ? "bg-foreground"
                                : "bg-border",
                            )}
                          />
                        )}
                        {item.text}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contacts drawer */}
        <AnimatePresence>
          {activeDrawer === "contacts" && (
            <motion.div
              key="contacts-drawer"
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className={DRAWER_CLS}
              style={{ bottom: "calc(100% + 8px)" }}
            >
              <div
                className={DRAWER_HEADER_CLS}
              >
                <span
                  className={DRAWER_TITLE_CLS}
                >
                  Contact
                </span>
                <button
                  onClick={closeAllDrawers}
                  className={DRAWER_CLOSE_CLS}
                >
                  <X size={13} />
                </button>
              </div>
              <div className="flex items-center justify-around px-4 py-5 gap-2">
                {contacts.map((e, i) => (
                  <motion.a
                    key={i}
                    href={e.url}
                    onClick={closeAllDrawers}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 22,
                      delay: i * 0.06,
                    }}
                    whileTap={{ scale: 0.85 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <div
                      className="rounded-full flex items-center justify-center border border-border bg-muted size-11"
                    >
                      <Image
                        alt={e.name}
                        src={`/images/contact/${e.name.toLowerCase()}.svg`}
                        width={18}
                        height={18}
                        className="invert dark:invert-0"
                      />
                    </div>
                    <span
                      className="text-[10px] font-semibold tracking-wider uppercase font-poppins text-muted-foreground"
                    >
                      {e.name}
                    </span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Search drawer */}
        <AnimatePresence>
          {activeDrawer === "search" && (
            <motion.div
              key="search-drawer"
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className={DRAWER_CLS}
              style={{ bottom: "calc(100% + 8px)" }}
            >
              <div
                className={DRAWER_HEADER_CLS}
              >
                <span
                  className={DRAWER_TITLE_CLS}
                >
                  {t.search.placeholder}
                </span>
                <button
                  onClick={closeAllDrawers}
                  className={DRAWER_CLOSE_CLS}
                >
                  <X size={13} />
                </button>
              </div>
              <div className="p-3 flex flex-col gap-2 max-h-[60vh] overflow-y-auto overscroll-contain">
                <SearchComponent
                  onFocus={() => undefined}
                  onBlur={() => undefined}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Language drawer */}
        <AnimatePresence>
          {activeDrawer === "lang" && (
            <motion.div
              key="lang-drawer"
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className={DRAWER_CLS}
              style={{ bottom: "calc(100% + 8px)" }}
            >
              <div
                className={DRAWER_HEADER_CLS}
              >
                <span
                  className={DRAWER_TITLE_CLS}
                >
                  {t.pages.chooseLanguage}
                </span>
                <button
                  onClick={closeAllDrawers}
                  className={DRAWER_CLOSE_CLS}
                >
                  <X size={13} />
                </button>
              </div>
              <div className="p-3 flex flex-col gap-2">
                {(["en", "fr", "de", "ar"] as const).map((l) => {
                  const meta = LANG_META[l];
                  const isSelected = pendingLang === l;
                  return (
                    <button
                      key={l}
                      onClick={() => setPendingLang(l)}
                      className={cn(
                        "w-full text-left flex items-center justify-between px-4 py-3 rounded-xl border transition-all duration-150",
                        isSelected
                          ? "bg-muted border-foreground"
                          : "bg-card border-border",
                      )}
                    >
                      <div className="flex flex-col gap-0.5 text-left">
                        <span
                          className={cn(
                            "text-sm font-semibold font-poppins",
                            "text-foreground",
                          )}
                        >
                          {meta.label}
                        </span>
                        <span className="text-[11px] text-muted-foreground font-poppins">
                          {meta.preview}
                        </span>
                      </div>
                      <span
                        className={cn(
                          "text-[11px] font-medium font-poppins px-2 py-0.5 rounded-full border shrink-0",
                          isSelected
                            ? "bg-foreground text-background border-foreground"
                            : "bg-muted text-muted-foreground border-border",
                        )}
                      >
                        {l.toUpperCase()}
                      </span>
                    </button>
                  );
                })}
                <button
                  onClick={saveLang}
                  disabled={pendingLang === currentLang}
                  className={cn(
                    "mt-1 w-full py-2.5 rounded-full text-xs font-semibold font-poppins border transition-all",
                    pendingLang !== currentLang
                      ? "bg-foreground text-background border-foreground active:opacity-80"
                      : "bg-muted text-muted-foreground border-border cursor-not-allowed opacity-50",
                  )}
                >
                  Save
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
