import { useEffect } from "react";

export type FeedbackType = "success" | "retry" | "hint" | "discovery";

export type Feedback = { type: FeedbackType; message: string; id: number };

type Props = {
  feedback: Feedback | null;
  onDismiss: () => void;
};

export function FeedbackToast({ feedback, onDismiss }: Props) {
  useEffect(() => {
    if (!feedback) return;
    // retry stays until the user acts (no auto-dismiss)
    if (feedback.type === "retry") return;
    const timeout = feedback.type === "discovery" ? 3200 : 2200;
    const t = setTimeout(onDismiss, timeout);
    return () => clearTimeout(t);
  }, [feedback, onDismiss]);

  // Toast is now hidden — bubble handles display. This component only drives the timer.
  return null;
}
