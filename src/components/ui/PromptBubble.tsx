import pemaImg from "../../assets/characters/pema-half.png";
import paldenImg from "../../assets/characters/palden-half.png";
import grandfatherImg from "../../assets/characters/grandfather-half.png";
import styles from "./PromptBubble.module.css";

type Props = {
  text: string;
  speaker?: "pema" | "palden" | "grandfather" | "narrator";
};

const avatars: Record<NonNullable<Props["speaker"]>, string | null> = {
  pema:        pemaImg,
  palden:      paldenImg,
  grandfather: grandfatherImg,
  narrator:    null,
};

export function PromptBubble({ text, speaker = "narrator" }: Props) {
  const avatar = avatars[speaker];

  return (
    <div className={styles.wrap} role="status" aria-live="polite">
      <div className={styles.avatarSlot} aria-hidden>
        {avatar && (
          <img
            src={avatar}
            alt=""
            className={styles.avatar}
          />
        )}
      </div>
      <p className={styles.text}>{text}</p>
    </div>
  );
}
