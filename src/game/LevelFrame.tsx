import type { ReactNode } from "react";
import type { LevelConfig } from "./gameTypes";
import type { LevelEngine } from "./useLevelEngine";
import { concepts } from "../data/concepts";
import { IconButton } from "../components/ui/IconButton";
import { ProgressDots } from "../components/ui/ProgressDots";
import { PromptBubble } from "../components/ui/PromptBubble";
import { FeedbackToast } from "../components/ui/FeedbackToast";
import { useUiStore } from "../store/useUiStore";
import styles from "./LevelFrame.module.css";

type Props = {
  level: LevelConfig;
  engine: LevelEngine;
  prompt: string;
  speaker?: "pema" | "palden" | "grandfather" | "narrator";
  stepCount: number;
  currentStep: number;
  children: ReactNode;
  showHint?: boolean;
};

export function LevelFrame({
  level,
  engine,
  prompt,
  speaker = "grandfather",
  stepCount,
  currentStep,
  children,
  showHint = true,
}: Props) {
  const setPaused = useUiStore((s) => s.setPaused);
  const concept = concepts[level.conceptIds[0]];

  return (
    <div className={styles.frame}>
      <header className={styles.top}>
        <IconButton label="Pause" onClick={() => setPaused(true)}>
          ⏸️
        </IconButton>
        <ProgressDots total={stepCount} current={currentStep} />
        <div
          className={styles.concept}
          title={concept.label}
          aria-label={concept.label}
        >
          <span aria-hidden>{concept.icon}</span>
        </div>
      </header>

      <PromptBubble text={prompt} speaker={speaker} />

      <div className={styles.scene}>{children}</div>

      {showHint && (
        <div className={styles.hintRow}>
          <button className={styles.hintBtn} onClick={engine.requestHint}>
            💡 Need a hint?
          </button>
        </div>
      )}

      <FeedbackToast feedback={engine.feedback} onDismiss={engine.dismissFeedback} />
    </div>
  );
}
