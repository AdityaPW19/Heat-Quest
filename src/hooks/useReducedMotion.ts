import { usePlayerStore } from "../store/usePlayerStore";

export function useReducedMotion(): boolean {
  return usePlayerStore((s) => s.settings.reducedMotion);
}
