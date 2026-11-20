"use client";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { appActions } from "@/redux/reducers/app";

export const AppLoader = () => {
  const language = useAppSelector((s) => s.app.language);
  const dispatch = useAppDispatch();
  const [phase, setPhase] = useState<"visible" | "fading" | "gone">("visible");
  // the spinner depends on client-only state: render it after mount so the
  // server HTML and the first client render match (no hydration error)
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const waiting = mounted && language === null;

  // 1s fallback — cancelled automatically if language resolves earlier
  useEffect(() => {
    if (language !== null) return;
    const timeout = setTimeout(() => {
      dispatch(appActions.setLanguage("en"));
    }, 1000);
    return () => clearTimeout(timeout);
  }, [language, dispatch]);

  // When language resolves, hold 350ms then fade
  // Uses functional updater so Strict Mode double-invoke is safe
  useEffect(() => {
    if (language === null) return;
    const timer = setTimeout(
      () => setPhase((p) => (p === "visible" ? "fading" : p)),
      350,
    );
    return () => clearTimeout(timer);
  }, [language]);

  if (phase === "gone") return null;

  return (
    <div
      aria-hidden="true"
      onTransitionEnd={() => setPhase("gone")}
      className={`fixed inset-0 z-[9999] bg-background${waiting ? " flex items-center justify-center" : ""}`}
      style={{
        opacity: phase === "fading" ? 0 : 1,
        transition: phase === "fading" ? "opacity 250ms ease" : "none",
        pointerEvents: phase === "fading" ? "none" : "auto",
      }}
    >
      {waiting && (
        <div className="w-6 h-6 rounded-full border-2 border-border border-t-accent dark:border-t-white/60 animate-spin" />
      )}
    </div>
  );
};
