import { useReducedMotion } from "../../hooks/useReducedMotion";
import styles from "./CelebrationBurst.module.css";

const EMOJIS = ["✨", "⭐", "🎉", "💫", "🌟"];

export function CelebrationBurst({ count = 14 }: { count?: number }) {
  const reduced = useReducedMotion();
  if (reduced) return null;
  return (
    <div className={styles.burst} aria-hidden>
      {Array.from({ length: count }).map((_, i) => {
        const angle = (i / count) * Math.PI * 2;
        const dist = 90 + (i % 3) * 26;
        const style = {
          "--dx": `${Math.cos(angle) * dist}px`,
          "--dy": `${Math.sin(angle) * dist}px`,
          "--delay": `${(i % 5) * 40}ms`,
        } as React.CSSProperties;
        return (
          <span key={i} className={styles.piece} style={style}>
            {EMOJIS[i % EMOJIS.length]}
          </span>
        );
      })}
    </div>
  );
}
