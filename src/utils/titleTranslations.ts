type Lang = "en" | "fr" | "de" | "ar";

const VALID_LANGS: readonly Lang[] = ["en", "fr", "de", "ar"];

export function validateLang(v: string | undefined): Lang {
  return VALID_LANGS.includes(v as Lang) ? (v as Lang) : "en";
}

export const pageTitles = {
  home: {
    en: "Full-Stack Software Engineer",
    fr: "Ingénieure Logiciel Full-Stack",
    de: "Full-Stack-Softwareentwicklerin",
    ar: "مهندسة برمجيات Full-Stack",
  },
  projects: {
    en: "Projects",
    fr: "Projets",
    de: "Projekte",
    ar: "المشاريع",
  },
  qa: {
    en: "Q&A",
    fr: "FAQ",
    de: "FAQ",
    ar: "أسئلة وأجوبة",
  },
} as const;
