import { useCallback, useEffect, useRef, useState } from "react";
import type { LevelConfig, LevelResult } from "./gameTypes";
import type { Feedback, FeedbackType } from "../components/ui/FeedbackToast";
import { playSound } from "../services/audioManager";
import { haptic } from "../services/haptics";
import { logEvent } from "../services/learningMetrics";

export type LevelEngine = {
  feedback: Feedback | null;
  dismissFeedback: () => void;
  say: (type: FeedbackType, message: string) => void;
  hintsUsed: number;
  requestHint: () => void;
  retries: number;
  addRetry: () => void;
  finish: () => void;
};

export function useLevelEngine(
  level: LevelConfig,
  onComplete: (result: LevelResult) => void
): LevelEngine {
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [retries, setRetries] = useState(0);
  const feedbackId = useRef(0);
  const finished = useRef(false);

  useEffect(() => {
    logEvent({ eventName: "level_started", levelId: level.id });
  }, [level.id]);

  const say = useCallback((type: FeedbackType, message: string) => {
    feedbackId.current += 1;
    setFeedback({ type, message, id: feedbackId.current });
    if (type === "success" || type === "discovery") {
      playSound("success");
      haptic(type === "discovery" ? [10, 40, 10] : 12);
    } else if (type === "retry") {
      playSound("retry");
      haptic(20);
    }
  }, []);

  const dismissFeedback = useCallback(() => setFeedback(null), []);

  const requestHint = useCallback(() => {
    setHintsUsed((n) => {
      const idx = Math.min(n, level.hintPrompts.length - 1);
      const message = level.hintPrompts[idx] ?? "Keep exploring!";
      feedbackId.current += 1;
      setFeedback({ type: "hint", message, id: feedbackId.current });
      logEvent({ eventName: "hint_used", levelId: level.id });
      return n + 1;
    });
  }, [level.hintPrompts, level.id]);

  const addRetry = useCallback(() => {
    setRetries((n) => n + 1);
    logEvent({ eventName: "interaction_retry", levelId: level.id });
  }, [level.id]);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    logEvent({ eventName: "level_completed", levelId: level.id });
    onComplete({ hintsUsed, retries });
  }, [hintsUsed, retries, level.id, onComplete]);

  return {
    feedback,
    dismissFeedback,
    say,
    hintsUsed,
    requestHint,
    retries,
    addRetry,
    finish,
  };
}
