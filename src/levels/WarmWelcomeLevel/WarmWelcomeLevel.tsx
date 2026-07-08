import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./WarmWelcomeLevel.module.css";

type HeatThing = { id: string; emoji: string; label: string; x: number; y: number };

const things: HeatThing[] = [
  { id: "sun", emoji: "☀️", label: "Sun", x: 78, y: 12 },
  { id: "fire", emoji: "🔥", label: "Fireplace", x: 24, y: 40 },
  { id: "pan", emoji: "🍳", label: "Metal pan", x: 62, y: 52 },
  { id: "clothes", emoji: "👕", label: "Drying clothes", x: 30, y: 74 },
  { id: "tea", emoji: "🍵", label: "Hot tea", x: 74, y: 78 },
];

export function WarmWelcomeLevel({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [tapped, setTapped] = useState<string[]>([]);
  const [sparkAt, setSparkAt] = useState<{ id: string; key: number } | null>(null);

  const done = tapped.length === things.length;

  const tap = (thing: HeatThing) => {
    if (tapped.includes(thing.id)) return;
    playSound("tap");
    setSparkAt({ id: thing.id, key: Date.now() });
    setTapped((prev) => {
      const next = [...prev, thing.id];
      if (next.length === things.length) {
        engine.say("discovery", "Heat is all around us, every day!");
      } else {
        engine.say("success", `${thing.label} gives heat! Nice noticing!`);
      }
      return next;
    });
  };

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={
        done
          ? "You found all the heat around us!"
          : `Tap things that give heat (${tapped.length}/${things.length})`
      }
      speaker="pema"
      stepCount={1}
      currentStep={0}
      showHint={!done}
    >
      <div className={styles.scene}>
        {things.map((thing) => {
          const isTapped = tapped.includes(thing.id);
          return (
            <button
              key={thing.id}
              className={`${styles.thing} ${isTapped ? styles.tapped : styles.glow}`}
              style={{ left: `${thing.x}%`, top: `${thing.y}%` }}
              onClick={() => tap(thing)}
              aria-label={thing.label}
            >
              {thing.emoji}
              {sparkAt?.id === thing.id && (
                <span key={sparkAt.key} className={styles.spark} aria-hidden>
                  ✨
                </span>
              )}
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
