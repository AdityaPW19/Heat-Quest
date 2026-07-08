import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./HeatTrioLevel.module.css";

type Mode = "conduction" | "convection" | "radiation";

const zones: { id: Mode; label: string; emoji: string; className: string }[] = [
  { id: "conduction", label: "Metal pan body", emoji: "🍲", className: "body" },
  { id: "convection", label: "Swirling soup", emoji: "🌀", className: "soup" },
  { id: "radiation", label: "Warmth around the flame", emoji: "✨", className: "air" },
];

const options: { id: Mode; label: string; icon: string }[] = [
  { id: "conduction", label: "Contact", icon: "🔗" },
  { id: "convection", label: "Swirl", icon: "🌀" },
  { id: "radiation", label: "Rays", icon: "☀️" },
];

export function HeatTrioLevel({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const zone = zones[step];

  const choose = (mode: Mode) => {
    if (mode === zone.id) {
      playSound("success");
      if (step + 1 >= zones.length) {
        setDone(true);
        engine.say("discovery", "Cooking uses conduction, convection AND radiation together!");
      } else {
        engine.say("success", "Correct match!");
        setStep(step + 1);
      }
    } else {
      engine.addRetry();
      engine.say("retry", "Not quite. Think about how heat moves here.");
    }
  };

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={done ? "The thukpa is ready!" : `How does heat move in the ${zone.label}?`}
      speaker="grandfather"
      stepCount={zones.length}
      currentStep={done ? zones.length - 1 : step}
      showHint={!done}
    >
      <div className={styles.scene}>
        <div className={styles.pan}>
          <span className={styles.steam} aria-hidden>
            {done ? "❤️" : "♨️"}
          </span>
          {zones.map((z, i) => (
            <span
              key={z.id}
              className={`${styles.zone} ${styles[z.className]} ${
                !done && i === step ? styles.activeZone : ""
              } ${done || i < step ? styles.solvedZone : ""}`}
              aria-hidden
            >
              {z.emoji}
            </span>
          ))}
          <span className={styles.flame} aria-hidden>
            🔥
          </span>
        </div>

        {!done ? (
          <div className={styles.options}>
            {options.map((opt) => (
              <button
                key={opt.id}
                className={styles.opt}
                onClick={() => choose(opt.id)}
              >
                <span className={styles.optIcon} aria-hidden>
                  {opt.icon}
                </span>
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className={styles.finishBar}>
            <Button onClick={engine.finish}>Collect sticker 🎖️</Button>
          </div>
        )}
      </div>
    </LevelFrame>
  );
}
