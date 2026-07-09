import type { FeedbackType } from "./FeedbackToast";
import pemaImg from "../../assets/characters/pema-half.png";
import paldenImg from "../../assets/characters/palden-half.png";
import grandfatherImg from "../../assets/characters/grandfather-half.png";
import styles from "./PromptBubble.module.css";

type Props = {
  text: string;
  speaker?: "pema" | "palden" | "grandfather" | "narrator";
  feedbackType?: FeedbackType | null;
};

const avatars: Record<NonNullable<Props["speaker"]>, string | null> = {
  pema:        pemaImg,
  palden:      paldenImg,
  grandfather: grandfatherImg,
  narrator:    null,
};

export function PromptBubble({ text, speaker = "narrator", feedbackType }: Props) {
  const avatar = avatars[speaker];

  return (
    <div
      className={styles.wrap}
      data-feedback={feedbackType ?? "none"}
      role="status"
      aria-live="polite"
    >
      <div className={styles.avatarSlot} aria-hidden>
        {avatar && (
          <img key={text} src={avatar} alt="" className={styles.avatar} />
        )}
      </div>
      <p key={text} className={styles.text}>{text}</p>
    </div>
  );
}
