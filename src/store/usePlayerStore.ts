import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ConceptId, MasteryScore } from "../game/gameTypes";
import { mainLevels, levelById } from "../data/levels";

export type PlayerSettings = {
  soundEnabled: boolean;
  musicEnabled: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  textSize: "normal" | "large";
};

type PlayerState = {
  completedLevelIds: string[];
  stickers: string[];
  conceptMastery: Partial<Record<ConceptId, MasteryScore>>;
  settings: PlayerSettings;
  bonusUnlocked: boolean;
  hasSeenOnboarding: boolean;

  completeLevel: (
    levelId: string,
    stickerId: string,
    conceptIds: ConceptId[],
    mastery: MasteryScore
  ) => void;
  isLevelUnlocked: (levelId: string) => boolean;
  isLevelCompleted: (levelId: string) => boolean;
  updateSettings: (patch: Partial<PlayerSettings>) => void;
  setOnboardingSeen: () => void;
  resetProgress: () => void;
};

const defaultSettings: PlayerSettings = {
  soundEnabled: true,
  musicEnabled: true,
  reducedMotion: false,
  highContrast: false,
  textSize: "normal",
};

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set, get) => ({
      completedLevelIds: [],
      stickers: [],
      conceptMastery: {},
      settings: defaultSettings,
      bonusUnlocked: false,
      hasSeenOnboarding: false,

      completeLevel: (levelId, stickerId, conceptIds, mastery) =>
        set((state) => {
          const completedLevelIds = state.completedLevelIds.includes(levelId)
            ? state.completedLevelIds
            : [...state.completedLevelIds, levelId];
          const stickers = state.stickers.includes(stickerId)
            ? state.stickers
            : [...state.stickers, stickerId];
          const conceptMastery = { ...state.conceptMastery };
          for (const c of conceptIds) {
            conceptMastery[c] = Math.max(
              conceptMastery[c] ?? 0,
              mastery
            ) as MasteryScore;
          }
          const allMainDone = mainLevels.every((l) =>
            completedLevelIds.includes(l.id)
          );
          return {
            completedLevelIds,
            stickers,
            conceptMastery,
            bonusUnlocked: state.bonusUnlocked || allMainDone,
          };
        }),

      isLevelCompleted: (levelId) => get().completedLevelIds.includes(levelId),

      isLevelUnlocked: (levelId) => {
        const level = levelById(levelId);
        if (!level) return false;
        if (level.bonus) return get().bonusUnlocked;
        if (level.order === 0) return true;
        // A main level unlocks when the previous main level is complete.
        const prev = mainLevels.find((l) => l.order === level.order - 1);
        if (!prev) return true;
        return get().completedLevelIds.includes(prev.id);
      },

      updateSettings: (patch) =>
        set((state) => ({ settings: { ...state.settings, ...patch } })),

      setOnboardingSeen: () => set({ hasSeenOnboarding: true }),

      resetProgress: () =>
        set({
          completedLevelIds: [],
          stickers: [],
          conceptMastery: {},
          bonusUnlocked: false,
        }),
    }),
    {
      name: "heat-quest-player",
      version: 1,
    }
  )
);
