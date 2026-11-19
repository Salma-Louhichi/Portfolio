"use client";
import { useEffect, useState } from "react";
import { useAppSelector } from "./redux";
import en from "@/utils/i18n/en";
import type { Lang, Translations } from "@/utils/translations";

const loaders: Record<Lang, () => Promise<{ default: Translations }>> = {
  en: () => import("@/utils/i18n/en"),
  fr: () => import("@/utils/i18n/fr"),
  de: () => import("@/utils/i18n/de"),
  ar: () => import("@/utils/i18n/ar"),
};

const cache: Partial<Record<Lang, Translations>> = { en };

export const useTranslation = () => {
  const stored = useAppSelector((s) => s.app.language) as Lang | null;
  // text and language switch together, after mount: the server renders English,
  // so the first client render must too (otherwise hydration fails)
  const [state, setState] = useState<{ t: Translations; lang: Lang }>({ t: en, lang: "en" });

  useEffect(() => {
    if (!stored) return;
    if (cache[stored]) {
      setState({ t: cache[stored]!, lang: stored });
      return;
    }
    loaders[stored]().then((m) => {
      cache[stored] = m.default;
      setState({ t: m.default, lang: stored });
    });
  }, [stored]);

  return { t: state.t, lang: state.lang };
};
