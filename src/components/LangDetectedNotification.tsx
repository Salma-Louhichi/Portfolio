"use client";

import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { appActions } from "@/redux/reducers/app";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const LANG_NAMES: Record<string, string> = {
  fr: "Français",
  de: "Deutsch",
  ar: "العربية",
};

const MESSAGES: Record<string, (country: string, langName: string) => { detected: string; hint: string; close: string }> = {
  fr: (country, langName) => ({
    detected: `Il semblerait que vous soyez de ${country}. Votre langue a été définie sur ${langName}.`,
    hint: "Vous pouvez la modifier à tout moment dans les paramètres.",
    close: "Compris",
  }),
  de: (country, langName) => ({
    detected: `Es scheint, dass Sie aus ${country} kommen. Ihre Sprache wurde auf ${langName} eingestellt.`,
    hint: "Sie können es jederzeit in den Einstellungen ändern.",
    close: "Verstanden",
  }),
  ar: (country, langName) => ({
    detected: `يبدو أنك من ${country}. تم ضبط لغتك على ${langName}.`,
    hint: "يمكنك تغييرها في أي وقت من الإعدادات.",
    close: "حسناً",
  }),
};

const gradientBorder = {
  position: "absolute" as const,
  inset: 0,
  borderRadius: "inherit",
  pointerEvents: "none" as const,
  padding: "1px",
  background: "linear-gradient(135deg,rgba(138,113,128,0.45) 0%,rgba(185,160,174,0.3) 50%,rgba(138,113,128,0.4) 100%)",
  WebkitMask: "linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0)",
  WebkitMaskComposite: "xor" as const,
  maskComposite: "exclude" as const,
};

export const LangDetectedNotification = () => {
  const dispatch = useAppDispatch();
  const langToast = useAppSelector((s) => s.app.langToast);
  const dismiss = () => dispatch(appActions.setLangToast(null));

  const msgs = langToast
    ? MESSAGES[langToast.lang]?.(langToast.country, LANG_NAMES[langToast.lang] ?? langToast.lang)
    : null;
  const isRtl = langToast?.lang === "ar";

  const cardContent = msgs && langToast && (
    <>
      <div style={gradientBorder} />
      {/* Header row: flag + country + dismiss */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://flagcdn.com/24x18/${langToast.countryCode.toLowerCase()}.png`}
            width={24}
            height={18}
            alt={langToast.country}
            className="rounded-sm object-cover shrink-0"
          />
          <span className="text-[11px] font-semibold font-poppins text-muted-foreground uppercase tracking-wide">
            {langToast.country}
          </span>
        </div>
        <button
          onClick={dismiss}
          aria-label="Dismiss"
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <X size={13} />
        </button>
      </div>
      <p className="text-xs font-medium font-poppins text-foreground leading-relaxed">
        {msgs.detected}
      </p>
      <p className="text-[11px] text-muted-foreground font-poppins leading-relaxed mt-1">
        {msgs.hint}
      </p>
    </>
  );

  return (
    <>
      {/* Desktop: bottom-right floating card */}
      <AnimatePresence>
        {langToast && msgs && (
          <motion.div
            key="lang-toast-desktop"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            dir={isRtl ? "rtl" : "ltr"}
            className="hidden md:flex fixed bottom-6 right-6 z-[9998] w-72 flex-col"
          >
            <div className="relative rounded-2xl border border-zinc-400/30 dark:border-zinc-500/25 bg-background shadow-[0_8px_40px_rgba(138,113,128,0.14),0_2px_12px_rgba(0,0,0,0.18)] p-4 flex flex-col gap-0">
              {cardContent}
              <div className="flex justify-end pt-2.5">
                <button
                  onClick={dismiss}
                  className="px-3 py-1 rounded-full text-[11px] font-semibold font-poppins bg-zinc-500/15 text-zinc-600 dark:text-zinc-300 border border-zinc-400/40 hover:bg-zinc-500/25 transition-all"
                >
                  {msgs.close}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile: bottom sheet */}
      <AnimatePresence>
        {langToast && msgs && (
          <motion.div
            key="lang-toast-mobile"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
            dir={isRtl ? "rtl" : "ltr"}
            className="md:hidden fixed bottom-0 left-0 right-0 z-[9998] p-3 pb-6"
          >
            <div className="relative rounded-2xl border border-zinc-400/30 dark:border-zinc-500/25 bg-background shadow-[0_-4px_32px_rgba(138,113,128,0.12)] p-4 flex flex-col gap-0">
              {cardContent}
              <button
                onClick={dismiss}
                className="mt-3 w-full py-2.5 rounded-xl text-xs font-semibold font-poppins bg-zinc-500/15 text-zinc-600 dark:text-zinc-300 border border-zinc-400/40 hover:bg-zinc-500/25 transition-all"
              >
                {msgs.close}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
