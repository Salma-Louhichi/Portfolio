"use client";
import { useEffect } from "react";
import { useAppSelector } from "@/hooks/redux";

const RTL_LANGS = new Set(["ar"]);

export const DirManager = () => {
  const lang = useAppSelector((s) => s.app.language);

  useEffect(() => {
    if (!lang) return;
    const dir = RTL_LANGS.has(lang) ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [lang]);

  return null;
};
