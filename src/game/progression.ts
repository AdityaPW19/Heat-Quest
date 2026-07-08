import type { LevelResult, MasteryScore } from "./gameTypes";

/** Turns hint/retry usage into a hidden mastery score. */
export function computeMastery(result: LevelResult): MasteryScore {
  if (result.hintsUsed >= 2) return 1;
  if (result.retries > 0 || result.hintsUsed === 1) return 2;
  return 3;
}

export const masteryPhrase: Record<MasteryScore, string> = {
  0: "Still exploring",
  1: "Getting warmer",
  2: "Discovery made",
  3: "Lab expert",
};
