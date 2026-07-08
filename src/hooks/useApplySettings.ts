import { useEffect } from "react";
import { usePlayerStore } from "../store/usePlayerStore";

/** Syncs player settings to the <html> element so CSS tokens react. */
export function useApplySettings(): void {
  const settings = usePlayerStore((s) => s.settings);
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.textsize = settings.textSize === "large" ? "large" : "normal";
    root.dataset.contrast = settings.highContrast ? "high" : "normal";
    root.dataset.motion = settings.reducedMotion ? "reduced" : "full";
  }, [settings]);
}
