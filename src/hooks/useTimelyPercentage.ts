import { useState, useEffect, useRef, useCallback } from "react";

/**
 * Progress from 0 to 100 over `totalTimeInSeconds`, advanced once per animation frame
 * from the real elapsed time (smooth, and not dependent on timer accuracy).
 */
export default function useTimelyPercentage(
  totalTimeInSeconds: number = 20,
  launchOnStart = false,
) {
  const [progress, setProgress] = useState(0);
  const [isRunning, setIsRunning] = useState(launchOnStart);
  const progressRef = useRef(0);

  useEffect(() => {
    if (!isRunning) return;
    const duration = totalTimeInSeconds * 1000;
    // resume from the current progress
    let last = performance.now();
    let raf = 0;
    // keeps running while started: after a reset (to 0) it simply continues from there
    const tick = (now: number) => {
      const prev = progressRef.current;
      const next = Math.min(100, prev + ((now - last) / duration) * 100);
      last = now;
      if (next !== prev) {
        progressRef.current = next;
        setProgress(next);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isRunning, totalTimeInSeconds]);

  const start = useCallback(() => setIsRunning(true), []);
  const stop = useCallback(() => setIsRunning(false), []);
  const reset = useCallback(() => {
    progressRef.current = 0;
    setProgress(0);
  }, []);

  return { progress, start, stop, reset, isRunning };
}
