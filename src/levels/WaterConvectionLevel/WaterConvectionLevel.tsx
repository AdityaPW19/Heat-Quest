import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./WaterConvectionLevel.module.css";

export function WaterConvectionLevel({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [centerDone, setCenterDone] = useState(false);
  const [sidesDone, setSidesDone] = useState(false);

  const done = centerDone && sidesDone;

  const traceCenter = () => {
    if (centerDone) return;
    playSound("bubble");
    setCenterDone(true);
    engine.say("success", "Heated water rises up the middle!");
  };

  const traceSides = () => {
    if (!centerDone || sidesDone) {
      if (!centerDone) engine.say("hint", "First send the warm water up the middle.");
      return;
    }
    playSound("bubble");
    setSidesDone(true);
    engine.say("discovery", "Cooler water sinks down the sides — a convection loop!");
  };

  const prompt = done
    ? "The current keeps looping!"
    : !centerDone
      ? "Swipe UP through the middle."
      : "Now swipe DOWN along the sides.";

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={prompt}
      speaker="pema"
      stepCount={2}
      currentStep={centerDone ? 1 : 0}
      showHint={!done}
    >
      <div className={styles.scene}>
        <div className={`${styles.beaker} ${done ? styles.looping : ""}`}>
          <div className={styles.water}>
            <button
              className={`${styles.centerArrow} ${centerDone ? styles.active : ""}`}
              onClick={traceCenter}
              aria-label="Swipe up through the middle"
            >
              ⬆️
            </button>
            <button
              className={`${styles.sideArrow} ${styles.leftArrow} ${
                sidesDone ? styles.active : ""
              }`}
              onClick={traceSides}
              aria-label="Swipe down the left side"
            >
              ⬇️
            </button>
            <button
              className={`${styles.sideArrow} ${styles.rightArrow} ${
                sidesDone ? styles.active : ""
              }`}
              onClick={traceSides}
              aria-label="Swipe down the right side"
            >
              ⬇️
            </button>
            {centerDone && <span className={`${styles.dye} ${styles.dyeUp}`} aria-hidden />}
            {sidesDone && (
              <>
                <span className={`${styles.dye} ${styles.dyeLeft}`} aria-hidden />
                <span className={`${styles.dye} ${styles.dyeRight}`} aria-hidden />
              </>
            )}
          </div>
          <div className={styles.candle} aria-hidden>
            🔥
          </div>
        </div>

        {done && (
          <div className={styles.finishBar}>
            <Button onClick={engine.finish}>Collect sticker 🎖️</Button>
          </div>
        )}
      </div>
    </LevelFrame>
  );
}
