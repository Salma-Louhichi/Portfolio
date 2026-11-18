import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

type Languages = "en" | "fr" | "de" | "ar";

const VALID_LANGS: readonly Languages[] = ["en", "fr", "de", "ar"] as const;

const getStoredLang = (): Languages | null => {
  if (typeof window === "undefined") return null;
  const v = Cookies.get("lang");
  return VALID_LANGS.includes(v as Languages) ? (v as Languages) : null;
};

const COUNTRY_LANG_MAP: Partial<Record<string, Languages>> = {
  // German
  DE: "de", AT: "de", LI: "de",
  // French
  FR: "fr", BE: "fr", LU: "fr", MC: "fr", SN: "fr", CI: "fr", ML: "fr", BF: "fr", NE: "fr", TD: "fr", CF: "fr", CM: "fr", GA: "fr", CG: "fr", CD: "fr", MG: "fr", RW: "fr", BI: "fr", DJ: "fr",
  MA: "fr", TN: "fr", DZ: "fr",
  // Arabic
  SA: "ar", EG: "ar", LY: "ar", IQ: "ar", JO: "ar", KW: "ar", OM: "ar", QA: "ar", YE: "ar", BH: "ar", LB: "ar", SY: "ar", SD: "ar",
};

export const detectLangFromCountry = (countryCode: string): Languages =>
  COUNTRY_LANG_MAP[countryCode?.toUpperCase()] ?? "en";

export type LangToast = { lang: Languages; country: string; countryCode: string };

const initialState: {
  language: Languages | null;
  showSettingsModal: boolean;
  country: object;
  langToast: LangToast | null;
  /** Work-experience modal: null = closed, "all" = full timeline, otherwise a company id */
  experienceModal: string | null;
} = {
  language: getStoredLang(),
  showSettingsModal: false,
  country: {},
  langToast: null,
  experienceModal: null,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setLanguage(state: typeof initialState, action: PayloadAction<Languages>) {
      state.language = action.payload;
    },
    toggleSettingsModal(state) {
      state.showSettingsModal = !state.showSettingsModal;
    },
    setCountry(state, action) {
      state.country = action.payload;
    },
    setLangToast(state, action: PayloadAction<LangToast | null>) {
      state.langToast = action.payload;
    },
    openExperience(state, action: PayloadAction<string>) {
      state.experienceModal = action.payload;
    },
    closeExperience(state) {
      state.experienceModal = null;
    },
  },
});

export const { setLanguage } = appSlice.actions;

export const appReducer = appSlice.reducer;
export const appActions = appSlice.actions;
