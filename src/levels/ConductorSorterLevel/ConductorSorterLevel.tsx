import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./ConductorSorterLevel.module.css";

type Option = { id: string; emoji: string; label: string; correct: boolean };
type Challenge = {
  target: string;
  targetEmoji: string;
  question: string;
  options: Option[];
};

const challenges: Challenge[] = [
  {
    target: "Cooking pan body",
    targetEmoji: "🍳",
    question: "Heat must pass through. Pick the pan body material.",
    options: [
      { id: "metal", emoji: "🥄", label: "Metal", correct: true },
      { id: "wood", emoji: "🪵", label: "Wood", correct: false },
      { id: "clay", emoji: "🏺", label: "Clay", correct: false },
    ],
  },
  {
    target: "Safe handle",
    targetEmoji: "🤚",
    question: "The handle must stay cool. Pick its material.",
    options: [
      { id: "metal", emoji: "🥄", label: "Metal", correct: false },
      { id: "wood", emoji: "🪵", label: "Wood", correct: true },
    ],
  },
  {
    target: "Tea cup",
    targetEmoji: "🍵",
    question: "Keep the tea warm longer. Pick the cup material.",
    options: [
      { id: "metal", emoji: "🥄", label: "Metal", correct: false },
      { id: "clay", emoji: "🏺", label: "Clay", correct: true },
    ],
  },
  {
    target: "Winter blanket",
    targetEmoji: "🛏️",
    question: "Trap heat close to you. Pick the blanket filling.",
    options: [
      { id: "wool", emoji: "🧶", label: "Wool & air", correct: true },
      { id: "metal", emoji: "🥄", label: "Metal", correct: false },
    ],
  },
  {
    target: "House wall",
    targetEmoji: "🧱",
    question: "Keep the house comfy. Pick the wall bricks.",
    options: [
      { id: "solid", emoji: "🟫", label: "Solid brick", correct: false },
      { id: "hollow", emoji: "🧱", label: "Hollow (air) brick", correct: true },
    ],
  },
];

export function ConductorSorterLevel({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [wrongId, setWrongId] = useState<string | null>(null);

  const challenge = challenges[step];

  const choose = (opt: Option) => {
    if (opt.correct) {
      playSound("success");
      setWrongId(null);
      if (step + 1 >= challenges.length) {
        setDone(true);
        engine.say("discovery", "Metals pass heat; wood, clay, wool & air slow it!");
      } else {
        engine.say("success", "Perfect fit!");
        setStep(step + 1);
      }
    } else {
      setWrongId(opt.id);
      engine.addRetry();
      const isMetal = opt.id === "metal";
      engine.say(
        "retry",
        isMetal
          ? "Metal lets heat rush through. Try a slower material."
          : "That slows heat too much here. Try again!"
      );
    }
  };

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={done ? "Your objects are ready!" : challenge.question}
      speaker="grandfather"
      stepCount={challenges.length}
      currentStep={done ? challenges.length - 1 : step}
      showHint={!done}
    >
      <div className={styles.scene}>
        <div className={styles.target}>
          <span className={styles.targetEmoji} aria-hidden>
            {done ? "🎉" : challenge.targetEmoji}
          </span>
          <span className={styles.targetLabel}>
            {done ? "All built!" : challenge.target}
          </span>
        </div>

        {!done ? (
          <div className={styles.tray}>
            {challenge.options.map((opt) => (
              <button
                key={opt.id}
                className={`${styles.mat} ${wrongId === opt.id ? styles.wrong : ""}`}
                onClick={() => choose(opt)}
              >
                <span className={styles.matEmoji} aria-hidden>
                  {opt.emoji}
                </span>
                <span className={styles.matLabel}>{opt.label}</span>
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
