/** Translated text for one diagram; anything missing falls back to English */
export type GraphOverlay = {
  groups?: Record<string, string>;
  nodes?: Record<string, { about?: string; points?: string[]; talksTo?: string[] }>;
  steps?: Record<string, string>;
  edges?: Record<string, string>;
};
export type GraphOverlays = Record<string, GraphOverlay>;
