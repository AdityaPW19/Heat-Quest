import { useEffect } from "react";
import { usePlayerStore } from "../store/usePlayerStore";

/** Syncs player settings to the <html> element so CSS tokens react. */
export function useApplySettings(): void {
  const settings = usePlayerStore((s) => s.settings);
  useEffect(() => {
    const root = document.documentElement;
    // Large text is always on — set once and never changed.
    root.dataset.textsize = "large";
    root.dataset.motion = settings.reducedMotion ? "reduced" : "full";
  }, [settings]);
}
