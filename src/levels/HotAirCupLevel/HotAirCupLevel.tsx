import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./HotAirCupLevel.module.css";

type Side = "left" | "right";

export function HotAirCupLevel({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [heatedSide, setHeatedSide] = useState<Side | null>(null);
  const [done, setDone] = useState(false);

  const place = (side: Side) => {
    if (heatedSide) return;
    playSound("whoosh");
    setHeatedSide(side);
    engine.say("success", "Warm air is rising and lifting that cup!");
    setTimeout(() => {
      setDone(true);
      engine.say("discovery", "Warm air becomes lighter and rises!");
    }, 1800);
  };

  const tilt = heatedSide === "left" ? -8 : heatedSide === "right" ? 8 : 0;

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={
        done
          ? "The heated cup floated up!"
          : heatedSide
            ? "Watch the warm air lift the cup!"
            : "Tap the candle under a cup."
      }
      speaker="pema"
      stepCount={1}
      currentStep={0}
      showHint={!done}
    >
      <div className={styles.scene}>
        <div className={styles.pivot} aria-hidden>
          🔺
        </div>
        <div className={styles.beam} style={{ transform: `rotate(${tilt}deg)` }}>
          <div className={`${styles.cupCol} ${styles.left}`}>
            <span className={styles.string} />
            <span className={styles.cup}>🥤</span>
          </div>
          <div className={`${styles.cupCol} ${styles.right}`}>
            <span className={styles.string} />
            <span className={styles.cup}>🥤</span>
          </div>
        </div>

        <div className={styles.candleRow}>
          {(["left", "right"] as Side[]).map((side) => (
            <button
              key={side}
              className={styles.candleSlot}
              onClick={() => place(side)}
              disabled={!!heatedSide}
              aria-label={`Place candle under ${side} cup`}
            >
              {heatedSide === side ? (
                <>
                  <span className={styles.arrows} aria-hidden>
                    <span>💨</span>
                    <span>💨</span>
                  </span>
                  <span className={styles.litCandle} aria-hidden>
                    🔥🕯️
                  </span>
                </>
              ) : (
                <span className={styles.ghostCandle} aria-hidden>
                  🕯️
                </span>
              )}
            </button>
          ))}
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
