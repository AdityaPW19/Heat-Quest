import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { Button } from "../../components/ui/Button";
import styles from "./bonus.module.css";

export function PaperMetalBonus({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [done, setDone] = useState(false);

  const choose = (onMetal: boolean) => {
    if (onMetal) {
      setDone(true);
      engine.say("discovery", "Metal carries heat away, so the paper stays cooler!");
    } else {
      engine.addRetry();
      engine.say("retry", "Paper alone heats fast. Wrap it on the metal rod.");
    }
  };

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={done ? "The paper survives!" : "Which paper resists the flame?"}
      speaker="grandfather"
      stepCount={1}
      currentStep={0}
      showHint={!done}
    >
      <div className={styles.scene}>
        <span className={styles.big} aria-hidden>
          {done ? "📄🪈" : "🕯️"}
        </span>
        {!done ? (
          <div className={styles.choices}>
            <button className={styles.choice} onClick={() => choose(false)}>
              <span className={styles.choiceEmoji} aria-hidden>📄</span>
              <span>Paper alone</span>
            </button>
            <button className={styles.choice} onClick={() => choose(true)}>
              <span className={styles.choiceEmoji} aria-hidden>📄🪈</span>
              <span>Paper on metal rod</span>
            </button>
          </div>
        ) : (
          <Button onClick={engine.finish}>Collect sticker 🎖️</Button>
        )}
      </div>
    </LevelFrame>
  );
}
