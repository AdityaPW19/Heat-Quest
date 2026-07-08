import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { Button } from "../../components/ui/Button";
import styles from "./bonus.module.css";

export function ThermometerTiltBonus({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [done, setDone] = useState(false);

  const choose = (below: boolean) => {
    if (below) {
      setDone(true);
      engine.say("discovery", "Heating from below sets up a current that warms all the water!");
    } else {
      engine.addRetry();
      engine.say("retry", "Heat at the top stays at the top. Try heating from below.");
    }
  };

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={done ? "All the water warmed up!" : "Where should you heat the tube?"}
      speaker="palden"
      stepCount={1}
      currentStep={0}
      showHint={!done}
    >
      <div className={styles.scene}>
        <span className={styles.big} aria-hidden>
          {done ? "🌡️🔥" : "🧪"}
        </span>
        {!done ? (
          <div className={styles.choices}>
            <button className={styles.choice} onClick={() => choose(false)}>
              <span className={styles.choiceEmoji} aria-hidden>🔥⬆️</span>
              <span>Heat near the top</span>
            </button>
            <button className={styles.choice} onClick={() => choose(true)}>
              <span className={styles.choiceEmoji} aria-hidden>🔥⬇️</span>
              <span>Heat from below</span>
            </button>
          </div>
        ) : (
          <Button onClick={engine.finish}>Collect sticker 🎖️</Button>
        )}
      </div>
    </LevelFrame>
  );
}
