import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./SmokeSignalLevel.module.css";

type Spot = "ceiling" | "wall" | "floor";

const spots: { id: Spot; label: string; className: string }[] = [
  { id: "ceiling", label: "Ceiling", className: "ceiling" },
  { id: "wall", label: "Wall", className: "wall" },
  { id: "floor", label: "Floor", className: "floor" },
];

export function SmokeSignalLevel({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [placed, setPlaced] = useState<Spot | null>(null);
  const [done, setDone] = useState(false);

  const place = (spot: Spot) => {
    setPlaced(spot);
    if (spot === "ceiling") {
      playSound("success");
      setDone(true);
      engine.say("discovery", "Beep beep! Smoke rises, so the ceiling is best.");
    } else {
      engine.addRetry();
      engine.say("retry", "Smoke is going up. Try a higher spot.");
    }
  };

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={done ? "The detector caught the smoke!" : "Where should the smoke detector go?"}
      speaker="palden"
      stepCount={1}
      currentStep={0}
      showHint={!done}
    >
      <div className={styles.room}>
        <div className={styles.smoke} aria-hidden>
          <span>💨</span>
          <span>💨</span>
          <span>💨</span>
        </div>

        {spots.map((spot) => (
          <button
            key={spot.id}
            className={`${styles.spot} ${styles[spot.className]} ${
              placed === spot.id ? styles.hasDetector : ""
            } ${done && spot.id === "ceiling" ? styles.beeping : ""}`}
            onClick={() => !done && place(spot.id)}
            disabled={done}
            aria-label={`Place detector on the ${spot.label}`}
          >
            <span className={styles.spotLabel}>{spot.label}</span>
            {placed === spot.id && (
              <span className={styles.detector} aria-hidden>
                {done ? "🔔" : "⚪"}
              </span>
            )}
          </button>
        ))}

        <span className={styles.incense} aria-hidden>
          🪔
        </span>

        {done && (
          <div className={styles.finishBar}>
            <Button onClick={engine.finish}>Collect sticker 🎖️</Button>
          </div>
        )}
      </div>
    </LevelFrame>
  );
}
