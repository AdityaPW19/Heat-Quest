import { useState } from "react";
import { usePlayerStore } from "../store/usePlayerStore";
import { playSound } from "../services/audioManager";
import { Button } from "../components/ui/Button";
import { CelebrationBurst } from "../components/ui/CelebrationBurst";
import styles from "./Onboarding.module.css";

export function Onboarding({ onDone }: { onDone: () => void }) {
  const setOnboardingSeen = usePlayerStore((s) => s.setOnboardingSeen);
  const [tapped, setTapped] = useState(false);

  const handleTap = () => {
    if (tapped) return;
    setTapped(true);
    playSound("success");
  };

  const finish = () => {
    setOnboardingSeen();
    onDone();
  };

  return (
    <div className={styles.wrap}>
      <span className={styles.pema} aria-hidden>
        👧
      </span>
      <h2 className={styles.title}>Hi! I'm Pema.</h2>
      <p className={styles.text}>
        {tapped ? "Nice tap! You're ready." : "Tap the glowing spark to begin."}
      </p>

      <div className={styles.stage}>
        {!tapped ? (
          <button
            className={styles.spark}
            onClick={handleTap}
            aria-label="Tap the spark"
          >
            ✨
            <span className={styles.hand} aria-hidden>
              👆
            </span>
          </button>
        ) : (
          <div className={styles.celebrate}>
            <CelebrationBurst />
            <span className={styles.big}>🎉</span>
          </div>
        )}
      </div>

      {tapped && (
        <Button full onClick={finish}>
          Let's explore!
        </Button>
      )}
    </div>
  );
}
