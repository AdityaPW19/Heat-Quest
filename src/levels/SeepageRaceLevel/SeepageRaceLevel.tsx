import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./SeepageRaceLevel.module.css";

type Material = { id: string; label: string; emoji: string; speedMs: number };

const materials: Material[] = [
  { id: "clay", label: "Clay", emoji: "🟤", speedMs: 5200 },
  { id: "sand", label: "Sand", emoji: "🟡", speedMs: 3000 },
  { id: "gravel", label: "Gravel", emoji: "⚪", speedMs: 1400 },
];

type Phase = "predict" | "racing" | "done";

export function SeepageRaceLevel({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [phase, setPhase] = useState<Phase>("predict");
  const [prediction, setPrediction] = useState<string | null>(null);

  const predict = (id: string) => {
    setPrediction(id);
    engine.say(id === "gravel" ? "success" : "hint", "Let's pour and find out!");
  };

  const pour = () => {
    setPhase("racing");
    playSound("bubble");
    setTimeout(() => {
      setPhase("done");
      const correct = prediction === "gravel";
      if (!correct) engine.addRetry();
      engine.say(
        "discovery",
        "Gravel wins! Water seeps faster through wider, connected spaces."
      );
    }, 5400);
  };

  const prompt =
    phase === "predict"
      ? "Which material lets water through fastest? Tap your guess."
      : phase === "racing"
        ? "Pouring! Watch the water seep through."
        : "Gravel drained fastest, clay slowest!";

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={prompt}
      speaker="pema"
      stepCount={2}
      currentStep={phase === "predict" ? 0 : 1}
      showHint={phase !== "done"}
    >
      <div className={styles.scene}>
        <div className={styles.bottles}>
          {materials.map((m) => (
            <div key={m.id} className={styles.column}>
              <button
                className={`${styles.bottle} ${
                  prediction === m.id ? styles.picked : ""
                }`}
                disabled={phase !== "predict"}
                onClick={() => predict(m.id)}
                aria-label={m.label}
              >
                <span className={styles.grain} aria-hidden>
                  {m.emoji}
                </span>
                <span className={styles.matName}>{m.label}</span>
                {phase !== "predict" && (
                  <span
                    className={styles.seep}
                    style={{ animationDuration: `${m.speedMs}ms` }}
                    aria-hidden
                  />
                )}
              </button>
              <div className={styles.beaker}>
                <span
                  className={styles.collected}
                  style={{
                    transitionDuration: `${m.speedMs}ms`,
                    height: phase === "predict" ? "4%" : "72%",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className={styles.controls}>
          {phase === "predict" && (
            <Button onClick={pour} disabled={!prediction}>
              💧 Pour water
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
