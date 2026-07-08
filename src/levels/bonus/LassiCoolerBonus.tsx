import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { Button } from "../../components/ui/Button";
import styles from "./bonus.module.css";

export function LassiCoolerBonus({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [done, setDone] = useState(false);

  const choose = (nested: boolean) => {
    if (nested) {
      setDone(true);
      engine.say("discovery", "Trapped air between the tumblers slows heat. Cool lassi!");
    } else {
      engine.addRetry();
      engine.say("retry", "A single tumbler warms up fast. Try trapping some air.");
    }
  };

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={done ? "The lassi stays cool!" : "How do you keep the lassi cool?"}
      speaker="palden"
      stepCount={1}
      currentStep={0}
      showHint={!done}
    >
      <div className={styles.scene}>
        <span className={styles.big} aria-hidden>
          {done ? "🥛❄️" : "🥛"}
        </span>
        {!done ? (
          <div className={styles.choices}>
            <button className={styles.choice} onClick={() => choose(false)}>
              <span className={styles.choiceEmoji} aria-hidden>🥛</span>
              <span>One tumbler</span>
            </button>
            <button className={styles.choice} onClick={() => choose(true)}>
              <span className={styles.choiceEmoji} aria-hidden>🥛↔️🥛</span>
              <span>Nest in another (air gap)</span>
            </button>
          </div>
        ) : (
          <Button onClick={engine.finish}>Collect sticker 🎖️</Button>
        )}
      </div>
    </LevelFrame>
  );
}
