import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./RadiationRaysLevel.module.css";

type Step = 0 | 1 | 2 | 3 | 4;

export function RadiationRaysLevel({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [step, setStep] = useState<Step>(0);
  const [rays, setRays] = useState(false);

  const sendRays = (message: string, next: Step) => {
    setRays(true);
    playSound("whoosh");
    engine.say("success", message);
    setTimeout(() => {
      setRays(false);
      setStep(next);
    }, 1400);
  };

  const chooseClothes = (light: boolean, wantLight: boolean, next: Step) => {
    if (light === wantLight) {
      playSound("success");
      if (next === 4) {
        setStep(4);
        engine.say("discovery", "Radiation needs no medium. Colour changes how much heat is absorbed!");
      } else {
        engine.say("success", "Great choice!");
        setStep(next);
      }
    } else {
      engine.addRetry();
      engine.say(
        "retry",
        wantLight
          ? "In summer, light clothes reflect heat and keep us cool."
          : "In winter, dark clothes absorb heat and keep us warm."
      );
    }
  };

  const prompts: Record<Step, string> = {
    0: "Tap the fireplace to warm Pema & Palden.",
    1: "Tap the Sun to dry the wet clothes.",
    2: "Summer is hot! Which clothes keep you cool?",
    3: "Winter is cold! Which clothes keep you warm?",
    4: "You mastered radiation!",
  };

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={prompts[step]}
      speaker="pema"
      stepCount={4}
      currentStep={Math.min(step, 3)}
      showHint={step !== 4}
    >
      <div className={styles.scene}>
        {step === 0 && (
          <div className={styles.row}>
            <button
              className={`${styles.source} ${styles.glow}`}
              onClick={() => sendRays("Warmth reaches them through the air!", 1)}
              aria-label="Fireplace"
            >
              🔥
            </button>
            {rays && <div className={styles.rays} aria-hidden />}
            <span className={styles.targets}>🧑‍🤝‍🧑</span>
          </div>
        )}

        {step === 1 && (
          <div className={styles.row}>
            <button
              className={`${styles.source} ${styles.glow}`}
              onClick={() => sendRays("The Sun's rays dry the clothes!", 2)}
              aria-label="Sun"
            >
              ☀️
            </button>
            {rays && <div className={styles.rays} aria-hidden />}
            <span className={styles.targets}>{rays ? "👕" : "💧👕"}</span>
          </div>
        )}

        {(step === 2 || step === 3) && (
          <div className={styles.clothesPick}>
            <button
              className={styles.clothes}
              onClick={() => chooseClothes(true, step === 2, step === 2 ? 3 : 4)}
            >
              <span className={styles.light}>👕</span>
              <span>Light</span>
            </button>
            <button
              className={styles.clothes}
              onClick={() => chooseClothes(false, step === 2, step === 2 ? 3 : 4)}
            >
              <span className={styles.dark}>👕</span>
              <span>Dark</span>
            </button>
          </div>
        )}

        {step === 4 && (
          <div className={styles.finish}>
            <span className={styles.bigSun}>☀️</span>
            <Button onClick={engine.finish}>Collect sticker 🎖️</Button>
          </div>
        )}
      </div>
    </LevelFrame>
  );
}
