import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./WaterCycleLevel.module.css";

type Stage = {
  id: string;
  emoji: string;
  label: string;
  prompt: string;
  x: number;
  y: number;
};

const stages: Stage[] = [
  { id: "sun", emoji: "☀️", label: "Evaporate", prompt: "Tap the Sun to evaporate water.", x: 78, y: 18 },
  { id: "vapour", emoji: "🌫️", label: "Rise", prompt: "Tap the vapour to rise up.", x: 55, y: 30 },
  { id: "plants", emoji: "🌳", label: "Transpire", prompt: "Tap the plants — they release vapour too!", x: 25, y: 44 },
  { id: "cloud", emoji: "☁️", label: "Condense", prompt: "Tap to gather vapour into a cloud.", x: 32, y: 18 },
  { id: "rain", emoji: "🌧️", label: "Rain", prompt: "Shake the cloud to make it rain!", x: 48, y: 55 },
  { id: "river", emoji: "🏞️", label: "Return", prompt: "Guide the water back to the river.", x: 68, y: 74 },
];

export function WaterCycleLevel({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [idx, setIdx] = useState(0);
  const done = idx >= stages.length;

  const tap = (stageIdx: number) => {
    if (stageIdx !== idx) {
      engine.say("hint", "Follow the glowing step next!");
      return;
    }
    const stage = stages[stageIdx];
    playSound(stage.id === "rain" ? "rain" : "bubble");
    const next = idx + 1;
    if (next >= stages.length) {
      setIdx(next);
      engine.say("discovery", "The water cycle lifts water up and drops it back down!");
    } else {
      engine.say("success", `${stage.label}! Keep going.`);
      setIdx(next);
    }
  };

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={done ? "You completed the water cycle!" : stages[idx].prompt}
      speaker="palden"
      stepCount={stages.length}
      currentStep={Math.min(idx, stages.length - 1)}
      showHint={!done}
    >
      <div className={styles.scene}>
        <svg className={styles.arrows} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <path
            d="M78,22 Q60,5 32,18 Q40,45 48,55 Q60,70 68,74 Q88,55 78,22"
            fill="none"
            stroke="rgba(74,168,216,0.35)"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
        </svg>

        {stages.map((stage, i) => {
          const state = i < idx ? "done" : i === idx ? "active" : "wait";
          return (
            <button
              key={stage.id}
              className={`${styles.stage} ${styles[state]}`}
              style={{ left: `${stage.x}%`, top: `${stage.y}%` }}
              onClick={() => tap(i)}
              disabled={done}
              aria-label={stage.label}
            >
              {stage.emoji}
            </button>
          );
        })}

        {done && (
          <div className={styles.finishBar}>
            <Button onClick={engine.finish}>Collect sticker 🎖️</Button>
          </div>
        )}
      </div>
    </LevelFrame>
  );
}
