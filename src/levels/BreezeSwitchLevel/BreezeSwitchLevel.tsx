import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./BreezeSwitchLevel.module.css";

type Dir = "sea-to-land" | "land-to-sea";

export function BreezeSwitchLevel({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [phase, setPhase] = useState<"day" | "night" | "done">("day");
  const [dir, setDir] = useState<Dir | null>(null);

  const choose = (chosen: Dir) => {
    const correct =
      (phase === "day" && chosen === "sea-to-land") ||
      (phase === "night" && chosen === "land-to-sea");
    if (!correct) {
      engine.addRetry();
      engine.say(
        "retry",
        phase === "day"
          ? "By day the land is hotter. Cool air comes from the sea."
          : "At night the land cools faster. Air flows out to sea."
      );
      return;
    }
    playSound("whoosh");
    setDir(chosen);
    if (phase === "day") {
      engine.say("success", "Sea breeze! Cool air rushes from sea to land.");
      setTimeout(() => {
        setPhase("night");
        setDir(null);
      }, 1600);
    } else {
      engine.say("discovery", "Land breeze by night! The breeze switches direction.");
      setTimeout(() => setPhase("done"), 200);
    }
  };

  const isNight = phase === "night";
  const prompt =
    phase === "done"
      ? "You mastered the breeze!"
      : isNight
        ? "🌙 Night: which way does the breeze blow?"
        : "☀️ Day: which way does the breeze blow?";

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={prompt}
      speaker="grandfather"
      stepCount={2}
      currentStep={isNight || phase === "done" ? 1 : 0}
      showHint={phase !== "done"}
    >
      <div className={`${styles.scene} ${isNight ? styles.night : ""}`}>
        <span className={styles.sky} aria-hidden>
          {isNight ? "🌙" : "☀️"}
        </span>

        <div className={styles.beach}>
          <div className={styles.sea}>
            <span className={styles.tag}>Sea</span>
            <div className={styles.thermo}>
              <div
                className={styles.mercury}
                style={{ height: isNight ? "50%" : "45%" }}
              />
            </div>
          </div>

          <div
            className={`${styles.wind} ${
              dir ? styles[dir] : ""
            } ${dir ? styles.blowing : ""}`}
            aria-hidden
          >
            💨
          </div>

          <div className={styles.land}>
            <span className={styles.tag}>Land</span>
            <div className={styles.thermo}>
              <div
                className={`${styles.mercury} ${styles.landMercury}`}
                style={{ height: isNight ? "25%" : "80%" }}
              />
            </div>
          </div>
        </div>

        {phase !== "done" ? (
          <div className={styles.choices}>
            <Button variant="secondary" onClick={() => choose("sea-to-land")}>
              🌊➡️🏝️ Sea → Land
            </Button>
            <Button variant="secondary" onClick={() => choose("land-to-sea")}>
              🏝️➡️🌊 Land → Sea
            </Button>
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
