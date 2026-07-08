import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./IceStupaLevel.module.css";

type Phase = "pipe" | "freeze" | "spring" | "done";
const PIPES = 3;
const LAYERS = 4;

export function IceStupaLevel({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [phase, setPhase] = useState<Phase>("pipe");
  const [pipes, setPipes] = useState(0);
  const [layers, setLayers] = useState(0);

  const connectPipe = (i: number) => {
    if (i !== pipes) {
      engine.say("hint", "Connect the pipes in order, left to right.");
      return;
    }
    playSound("tap");
    const next = pipes + 1;
    setPipes(next);
    if (next >= PIPES) {
      engine.say("success", "Pipe connected! Now spray into the cold air.");
      setPhase("freeze");
    }
  };

  const spray = () => {
    playSound("bubble");
    const next = layers + 1;
    setLayers(next);
    if (next >= LAYERS) {
      engine.say("success", "A tall ice stupa! Now wait for spring.");
      setPhase("spring");
    }
  };

  const melt = () => {
    playSound("rain");
    setPhase("done");
    engine.say("discovery", "The ice stupa melts slowly in spring and waters the fields!");
  };

  const prompt: Record<Phase, string> = {
    pipe: `Tap the pipe pieces in order (${pipes}/${PIPES}).`,
    freeze: `Tap Spray to freeze layers (${layers}/${LAYERS}).`,
    spring: "Spring is here — release the meltwater to the crops.",
    done: "The fields are watered!",
  };

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={prompt[phase]}
      speaker="pema"
      stepCount={3}
      currentStep={phase === "pipe" ? 0 : phase === "freeze" ? 1 : 2}
      showHint={phase !== "done"}
    >
      <div className={`${styles.scene} ${phase === "spring" || phase === "done" ? styles.springBg : ""}`}>
        <span className={styles.sky} aria-hidden>
          {phase === "spring" || phase === "done" ? "🌤️" : "🌥️❄️"}
        </span>

        <div className={styles.mountain}>
          {phase === "pipe" && (
            <div className={styles.pipes}>
              {Array.from({ length: PIPES }).map((_, i) => (
                <button
                  key={i}
                  className={`${styles.pipe} ${i < pipes ? styles.pipeOn : ""}`}
                  onClick={() => connectPipe(i)}
                  aria-label={`Pipe piece ${i + 1}`}
                >
                  ▬
                </button>
              ))}
            </div>
          )}

          <div className={styles.stupaArea}>
            <div className={styles.stupa}>
              {Array.from({ length: layers }).map((_, i) => (
                <div
                  key={i}
                  className={styles.layer}
                  style={{ width: `${90 - i * 18}px` }}
                />
              ))}
              {(phase === "spring" || phase === "done") && layers > 0 && (
                <span className={styles.tip} aria-hidden>
                  🧊
                </span>
              )}
            </div>
            {phase === "done" && (
              <div className={styles.stream} aria-hidden>
                💧💧
              </div>
            )}
          </div>

          <span className={styles.crops} aria-hidden>
            {phase === "done" ? "🌾🌾🌾" : "🌱🌱🌱"}
          </span>
        </div>

        <div className={styles.controls}>
          {phase === "freeze" && (
            <Button onClick={spray}>💨 Spray water</Button>
          )}
          {phase === "spring" && (
            <Button onClick={melt}>☀️ Release meltwater</Button>
          )}
          {phase === "done" && (
            <Button onClick={engine.finish}>Collect sticker 🎖️</Button>
          )}
        </div>
      </div>
    </LevelFrame>
  );
}
