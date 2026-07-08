import styles from "./ProgressDots.module.css";

type Props = {
  total: number;
  current: number;
};

export function ProgressDots({ total, current }: Props) {
  return (
    <div className={styles.dots} aria-label={`Step ${current + 1} of ${total}`}>
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`${styles.dot} ${
            i < current ? styles.done : i === current ? styles.active : ""
          }`}
        />
      ))}
    </div>
  );
}
