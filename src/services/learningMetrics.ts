import type { ConceptId } from "../game/gameTypes";

export type LearningEvent = {
  eventName:
    | "level_started"
    | "prediction_made"
    | "interaction_success"
    | "interaction_retry"
    | "hint_used"
    | "level_completed"
    | "sticker_collected";
  levelId: string;
  conceptId?: ConceptId;
  value?: string | number | boolean;
  timestamp: number;
};

const STORAGE_KEY = "heat-quest-metrics";
const MAX_EVENTS = 500;

export function logEvent(event: Omit<LearningEvent, "timestamp">): void {
  const full: LearningEvent = { ...event, timestamp: Date.now() };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list: LearningEvent[] = raw ? JSON.parse(raw) : [];
    list.push(full);
    if (list.length > MAX_EVENTS) list.splice(0, list.length - MAX_EVENTS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    /* ignore storage errors */
  }
}

export function getEvents(): LearningEvent[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
