"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useAppSelector } from "@/hooks/redux";
import { pageTitles } from "@/utils/titleTranslations";

type Lang = keyof typeof pageTitles.home;

const getTitle = (pathname: string, lang: Lang): string | null => {
  if (pathname === "/" || pathname === "") {
    return `Salma Louhichi | ${pageTitles.home[lang]}`;
  }
  if (pathname === "/projects") {
    return `${pageTitles.projects[lang]} | Salma Louhichi`;
  }
  if (pathname.startsWith("/question-answer")) {
    return `${pageTitles.qa[lang]} | Salma Louhichi`;
  }
  // project detail pages: title comes from WP data, leave it alone
  return null;
};

export const TitleSync = () => {
  const lang = (useAppSelector((s) => s.app.language) ?? "en") as Lang;
  const pathname = usePathname();

  useEffect(() => {
    const title = getTitle(pathname, lang);
    if (title) document.title = title;
  }, [lang, pathname]);

  return null;
};
