import type { ReactNode } from "react";
import type { LevelConfig } from "./gameTypes";
import type { LevelEngine } from "./useLevelEngine";
import { IconButton } from "../components/ui/IconButton";
import { ProgressDots } from "../components/ui/ProgressDots";
import { PromptBubble } from "../components/ui/PromptBubble";
import { FeedbackToast } from "../components/ui/FeedbackToast";
import { useUiStore } from "../store/useUiStore";
import woodBg from "../assets/images/wood-texture-bg.jpg";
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
  cta?: ReactNode;
};

export function LevelFrame({
  level: _level,
  engine,
  prompt,
  speaker = "grandfather",
  stepCount,
  currentStep,
  children,
  showHint = true,
  cta,
}: Props) {
  const setPaused = useUiStore((s) => s.setPaused);

  return (
    <div className={styles.frame} style={{ backgroundImage: `url(${woodBg})` }}>
      <header className={styles.top}>
        <IconButton label="Pause" onClick={() => setPaused(true)}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            display="block"
          >
            <rect x="5" y="3" width="4" height="18" rx="1.5" />
            <rect x="15" y="3" width="4" height="18" rx="1.5" />
          </svg>
        </IconButton>

        <ProgressDots total={stepCount} current={currentStep} />

        {showHint ? (
          <IconButton label="Hint" onClick={engine.requestHint}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              display="block"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </IconButton>
        ) : (
          <div style={{ width: 40 }} aria-hidden />
        )}
      </header>

      <PromptBubble
        text={engine.feedback ? engine.feedback.message : prompt}
        speaker={speaker}
        feedbackType={engine.feedback?.type ?? null}
      />

      <div className={styles.scene}>{children}</div>

      {/* Bottom strip — toasts + level CTAs always rendered here, never inside the scene */}
      <div className={styles.bottomArea}>
        {cta && <div className={styles.ctaRow}>{cta}</div>}
        <FeedbackToast feedback={engine.feedback} onDismiss={engine.dismissFeedback} />
      </div>
    </div>
  );
}
