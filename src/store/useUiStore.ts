import { create } from "zustand";
import type { Screen } from "../game/gameTypes";

type UiState = {
  screen: Screen;
  activeLevelId: string | null;
  lastCompletedLevelId: string | null;
  isPaused: boolean;

  goHome: () => void;
  goToMap: () => void;
  goToStickerBook: () => void;
  goToSettings: () => void;
  goToCredits: () => void;
  startLevel: (levelId: string) => void;
  finishLevel: (levelId: string) => void;
  setPaused: (paused: boolean) => void;
};

export const useUiStore = create<UiState>((set) => ({
  screen: "home",
  activeLevelId: null,
  lastCompletedLevelId: null,
  isPaused: false,

  goHome: () => set({ screen: "home", activeLevelId: null, isPaused: false }),
  goToMap: () => set({ screen: "world-map", activeLevelId: null, isPaused: false }),
  goToStickerBook: () => set({ screen: "sticker-book" }),
  goToSettings: () => set({ screen: "settings" }),
  goToCredits: () => set({ screen: "credits" }),
  startLevel: (levelId) =>
    set({ screen: "level", activeLevelId: levelId, isPaused: false }),
  finishLevel: (levelId) =>
    set({
      screen: "level-complete",
      lastCompletedLevelId: levelId,
      isPaused: false,
    }),
  setPaused: (paused) => set({ isPaused: paused }),
}));
