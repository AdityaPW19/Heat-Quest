import { useUiStore } from "../store/useUiStore";
import { ScreenHeader } from "../components/ui/ScreenHeader";
import styles from "./CreditsScreen.module.css";

export function CreditsScreen() {
  const goHome = useUiStore((s) => s.goHome);
  return (
    <div className={styles.wrap}>
      <ScreenHeader title="About & Safety" onBack={goHome} />
      <div className={styles.body}>
        <div className={styles.safety}>
          <span className={styles.icon} aria-hidden>
            🧪
          </span>
          <p>
            <strong>Virtual lab only.</strong> Real experiments with candles,
            heat and water need a grown-up to help.
          </p>
        </div>

        <p className={styles.text}>
          <strong>Heat Quest: Pema &amp; Palden's Nature Lab</strong> is a
          playful science adventure based on the Class 7 chapter{" "}
          <em>“Heat Transfer in Nature.”</em>
        </p>
        <p className={styles.text}>
          Explore how heat moves through conduction, convection and radiation,
          then follow water through the water cycle, into the ground, and into
          Ladakh's ice stupas.
        </p>
        <p className={styles.text}>
          Learn by doing: tap, drag, trace and watch. Every experiment reveals a
          discovery. No lives, no punishment — just curiosity. 🌟
        </p>
      </div>
    </div>
  );
}
