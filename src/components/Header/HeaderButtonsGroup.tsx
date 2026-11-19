"use client";

import { useAppDispatch } from "@/hooks/redux";
import { appActions, detectLangFromCountry } from "@/redux/reducers/app";
import Cookies from "js-cookie";
import { cn } from "@/utils/cn";
import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/hooks/useTranslation";

// Maps app lang codes → restcountries translations keys (ISO 639-3)
const LANG_TO_ISO3: Partial<Record<string, string>> = {
  fr: "fra",
  de: "deu",
  ar: "ara",
};

const getCountryNameInLang = async (countryCode: string, lang: string, fallback: string): Promise<string> => {
  const iso3 = LANG_TO_ISO3[lang];
  if (!iso3) return fallback;
  try {
    const res = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}?fields=translations`);
    const data = await res.json();
    return data?.translations?.[iso3]?.common ?? fallback;
  } catch {
    return fallback;
  }
};

const HeaderButtonGroups = () => {
  const pathname = usePathname() ?? "";
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const NAV_ITEMS = [
    { text: t.pages.home, href: "/", match: (p: string) => !p || p === "/" },
    { text: t.pages.projects, href: "/projects", match: (p: string) => p?.startsWith("/project") },
    { text: t.pages.qa, href: "/question-answer", match: (p: string) => p?.startsWith("/question-answer") },
  ];

  useEffect(() => {
    fetch("/api/ip-info").then((res) =>
      res.json().then(async (ipInfo) => {
        dispatch(appActions.setCountry(ipInfo));
        if (!Cookies.get("lang") && ipInfo.countryCode) {
          const detected = detectLangFromCountry(ipInfo.countryCode);
          dispatch(appActions.setLanguage(detected));
          if (detected !== "en") {
            const fallback = ipInfo.country || ipInfo.countryCode;
            const countryName = await getCountryNameInLang(ipInfo.countryCode, detected, fallback);
            dispatch(appActions.setLangToast({ lang: detected, country: countryName, countryCode: ipInfo.countryCode }));
          }
        }
      })
    );
  }, [dispatch]);

  return (
    <nav className="flex items-center gap-1">
      {NAV_ITEMS.map(({ text, href, match }) => {
        const isActive = match(pathname);
        return (
          <Link
            key={href}
            href={href}
            prefetch={false}
            className={cn(
              "relative px-4 py-2 text-sm font-medium rounded-full font-poppins transition-colors duration-200",
              // solid ink pill = "active", same as the other active states on the site
              isActive
                ? "bg-pink-500 text-white shadow-[0_6px_18px_-6px_rgba(236,72,153,0.8)]"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            )}
          >
            {text}
          </Link>
        );
      })}
    </nav>
  );
};

export default HeaderButtonGroups;
