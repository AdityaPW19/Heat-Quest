import styles from "./PromptBubble.module.css";

type Props = {
  text: string;
  speaker?: "pema" | "palden" | "grandfather" | "narrator";
};

const faces: Record<NonNullable<Props["speaker"]>, string> = {
  pema: "👧",
  palden: "👦",
  grandfather: "👴",
  narrator: "🧭",
};

export function PromptBubble({ text, speaker = "narrator" }: Props) {
  return (
    <div className={styles.wrap} role="status" aria-live="polite">
      <span className={styles.face} aria-hidden>
        {faces[speaker]}
      </span>
      <p className={styles.text}>{text}</p>
    </div>
  );
}
