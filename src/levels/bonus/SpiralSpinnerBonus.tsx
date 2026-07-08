import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./bonus.module.css";

export function SpiralSpinnerBonus({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [spinning, setSpinning] = useState(false);
  const [done, setDone] = useState(false);

  const light = () => {
    setSpinning(true);
    playSound("whoosh");
    engine.say("success", "Warm air is rising under the spiral!");
    setTimeout(() => {
      setDone(true);
      engine.say("discovery", "Rising warm air makes the spiral spin!");
    }, 1800);
  };

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={done ? "It spins!" : spinning ? "Watch it spin!" : "Tap the candle under the spiral."}
      speaker="pema"
      stepCount={1}
      currentStep={0}
      showHint={!done && !spinning}
    >
      <div className={styles.scene}>
        <span className={`${styles.big} ${spinning ? styles.spin : ""}`} aria-hidden>
          🌀
        </span>
        {!spinning ? (
          <button className={`${styles.choice} ${styles.glow}`} onClick={light}>
            <span className={styles.choiceEmoji} aria-hidden>🕯️</span>
            <span>Light candle</span>
          </button>
        ) : done ? (
          <Button onClick={engine.finish}>Collect sticker 🎖️</Button>
        ) : (
          <span className={styles.choiceEmoji} aria-hidden>🔥</span>
        )}
      </div>
    </LevelFrame>
  );
}
