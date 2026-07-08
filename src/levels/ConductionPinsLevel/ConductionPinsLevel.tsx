import { useEffect, useRef, useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./ConductionPinsLevel.module.css";

const PINS = [
  { id: "pin-I", label: "I", pos: 30 },
  { id: "pin-II", label: "II", pos: 48 },
  { id: "pin-III", label: "III", pos: 66 },
  { id: "pin-IV", label: "IV", pos: 84 },
];

type Phase = "predict" | "heating" | "done";

export function ConductionPinsLevel({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [phase, setPhase] = useState<Phase>("predict");
  const [prediction, setPrediction] = useState<string | null>(null);
  const [heat, setHeat] = useState(0);
  const [fallen, setFallen] = useState<string[]>([]);
  const raf = useRef<number | null>(null);

  const predict = (id: string) => {
    setPrediction(id);
    if (id === "pin-I") {
      engine.say("success", "Good guess! Let's test it.");
    } else {
      engine.say("hint", "Interesting! Let's watch and see.");
    }
  };

  const startHeating = () => {
    setPhase("heating");
    const startTime = performance.now();
    const tick = (now: number) => {
      const p = Math.min(100, ((now - startTime) / 4200) * 100);
      setHeat(p);
      if (p < 100) {
        raf.current = requestAnimationFrame(tick);
      }
    };
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  // Drop pins as the heat front passes them.
  useEffect(() => {
    for (const pin of PINS) {
      if (heat >= pin.pos + 4 && !fallen.includes(pin.id)) {
        setFallen((prev) => {
          if (prev.includes(pin.id)) return prev;
          playSound("pin-fall");
          return [...prev, pin.id];
        });
      }
    }
  }, [heat, fallen]);

  useEffect(() => {
    if (fallen.length === PINS.length && phase === "heating") {
      setPhase("done");
      const correct = prediction === "pin-I";
      engine.say(
        "discovery",
        correct
          ? "You were right! Conduction: heat travels from hotter to colder part."
          : "Pin I fell first! Conduction moves heat from the hot end onward."
      );
      if (!correct) engine.addRetry();
    }
  }, [fallen, phase, prediction, engine]);

  const promptText =
    phase === "predict"
      ? "Which pin will fall first? Tap your guess."
      : phase === "heating"
        ? "Watch the pins! Heat is on the move."
        : "Heat travelled through the metal!";

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={promptText}
      speaker="palden"
      stepCount={2}
      currentStep={phase === "predict" ? 0 : 1}
      showHint={phase !== "done"}
    >
      <div className={styles.scene}>
        <div className={styles.strip}>
          <div className={styles.metal}>
            <div
              className={styles.heatFill}
              style={{ width: `${heat}%` }}
              aria-hidden
            />
            {PINS.map((pin) => {
              const isFallen = fallen.includes(pin.id);
              const isPredicted = prediction === pin.id;
              return (
                <button
                  key={pin.id}
                  className={`${styles.pinWrap} ${
                    phase === "predict" ? styles.pickable : ""
                  } ${isPredicted ? styles.predicted : ""}`}
                  style={{ left: `${pin.pos}%` }}
                  disabled={phase !== "predict"}
                  onClick={() => predict(pin.id)}
                  aria-label={`Pin ${pin.label}`}
                >
                  <span className={`${styles.wax} ${isFallen ? styles.melted : ""}`} />
                  <span className={`${styles.pin} ${isFallen ? styles.fall : ""}`}>
                    📌
                  </span>
                  <span className={styles.pinLabel}>{pin.label}</span>
                </button>
              );
            })}
          </div>
          <div className={`${styles.candle} ${phase === "heating" ? styles.lit : ""}`}>
            <span className={styles.flame} aria-hidden>
              🔥
            </span>
            🕯️
          </div>
        </div>

        <div className={styles.controls}>
          {phase === "predict" && (
            <Button onClick={startHeating} disabled={!prediction}>
              🔥 Light the candle
            </Button>
          )}
          {phase === "done" && (
            <Button onClick={engine.finish}>Collect sticker 🎖️</Button>
          )}
        </div>
      </div>
    </LevelFrame>
  );
}
