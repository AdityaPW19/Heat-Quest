import { usePlayerStore } from "../store/usePlayerStore";

export function haptic(pattern: number | number[] = 12): void {
  const { settings } = usePlayerStore.getState();
  if (!settings.soundEnabled) return;
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(pattern);
    } catch {
      /* ignore */
    }
  }
}
