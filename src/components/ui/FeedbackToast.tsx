import { useEffect } from "react";
import styles from "./FeedbackToast.module.css";

export type FeedbackType = "success" | "retry" | "hint" | "discovery";

export type Feedback = { type: FeedbackType; message: string; id: number };

const icons: Record<FeedbackType, string> = {
  success: "✅",
  retry: "💡",
  hint: "👀",
  discovery: "🎉",
};

type Props = {
  feedback: Feedback | null;
  onDismiss: () => void;
};

export function FeedbackToast({ feedback, onDismiss }: Props) {
  useEffect(() => {
    if (!feedback) return;
    const timeout = feedback.type === "discovery" ? 3200 : 2200;
    const t = setTimeout(onDismiss, timeout);
    return () => clearTimeout(t);
  }, [feedback, onDismiss]);

  if (!feedback) return null;

  return (
    <div className={styles.layer} aria-live="polite">
      <div
        key={feedback.id}
        className={`${styles.toast} ${styles[feedback.type]}`}
      >
        <span className={styles.icon} aria-hidden>
          {icons[feedback.type]}
        </span>
        <span>{feedback.message}</span>
      </div>
    </div>
  );
}
