"use client";

import { useAppDispatch } from "@/hooks/redux";
import { appActions, detectLangFromCountry } from "@/redux/reducers/app";
import Cookies from "js-cookie";
import { cn } from "@/utils/cn";
import Link from "next/link";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/hooks/useTranslation";

/** Country name in the visitor's language, translated by the browser (no network call) */
const getCountryNameInLang = async (countryCode: string, lang: string, fallback: string): Promise<string> => {
  try {
    return new Intl.DisplayNames([lang], { type: "region" }).of(countryCode.toUpperCase()) ?? fallback;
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
        // `?country=XX` in the URL simulates a visit from that country, even if a language was already chosen
        const testing = new URLSearchParams(window.location.search).has("country");
        if ((testing || !Cookies.get("lang")) && ipInfo.countryCode) {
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
