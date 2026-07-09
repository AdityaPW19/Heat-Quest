import { useState, useCallback } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./WarmWelcomeLevel.module.css";

type Item = {
  id: string;
  emoji: string;
  label: string;
  isHeat: boolean;
  wrongMsg?: string;
};

const ALL_ITEMS: Item[] = [
  /* ── Heat sources ─────────────────────────────── */
  { id: "sun",      emoji: "☀️",  label: "Sun",         isHeat: true },
  { id: "fire",     emoji: "🔥",  label: "Fireplace",   isHeat: true },
  { id: "pan",      emoji: "🍳",  label: "Hot pan",     isHeat: true },
  { id: "tea",      emoji: "🍵",  label: "Hot tea",     isHeat: true },
  { id: "bulb",     emoji: "💡",  label: "Light bulb",  isHeat: true },
  /* ── Decoys ───────────────────────────────────── */
  { id: "ice",      emoji: "🧊",  label: "Ice cube",    isHeat: false, wrongMsg: "Brr! Ice is cold — it takes heat away!" },
  { id: "snow",     emoji: "❄️",  label: "Snowflake",   isHeat: false, wrongMsg: "Snow is freezing cold, not a heat source!" },
  { id: "water",    emoji: "💧",  label: "Cold water",  isHeat: false, wrongMsg: "Cool water keeps us cold, not warm!" },
  { id: "leaf",     emoji: "🍃",  label: "Leaf",        isHeat: false, wrongMsg: "Leaves give shade, not heat!" },
  { id: "moon",     emoji: "🌙",  label: "Moon",        isHeat: false, wrongMsg: "The moon reflects light but gives us no heat!" },
];

/* Shuffle array (Fisher-Yates) */
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* Fixed grid positions: 2 columns × 5 rows */
const POSITIONS = [
  { x: 25, y: 12 }, { x: 72, y: 12 },
  { x: 25, y: 32 }, { x: 72, y: 32 },
  { x: 25, y: 52 }, { x: 72, y: 52 },
  { x: 25, y: 72 }, { x: 72, y: 72 },
  { x: 25, y: 90 }, { x: 72, y: 90 },
];

const HEAT_IDS = new Set(ALL_ITEMS.filter((i) => i.isHeat).map((i) => i.id));

export function WarmWelcomeLevel({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);

  const [items] = useState(() => {
    const shuffled = shuffle(ALL_ITEMS);
    return shuffled.map((item, idx) => ({ ...item, ...POSITIONS[idx] }));
  });

  const [correct, setCorrect]     = useState<Set<string>>(new Set());
  const [wrong, setWrong]         = useState<Set<string>>(new Set());
  const [wrongMsg, setWrongMsg]   = useState<string | null>(null);
  const [shake, setShake]         = useState<string | null>(null);
  const [sparkAt, setSparkAt]     = useState<{ id: string; key: number } | null>(null);
  const [_mistakeCount, setMistakeCount] = useState(0);

  const allFound = correct.size === HEAT_IDS.size;

  const tap = useCallback((item: typeof items[0]) => {
    if (correct.has(item.id) || wrong.has(item.id)) return;

    if (item.isHeat) {
      playSound("tap");
      setSparkAt({ id: item.id, key: Date.now() });
      setCorrect((prev) => {
        const next = new Set(prev).add(item.id);
        if (next.size === HEAT_IDS.size) {
          engine.say("discovery", "Amazing! You found every heat source!");
        } else {
          engine.say("success", `Yes! ${item.label} gives heat!`);
        }
        return next;
      });
    } else {
      playSound("retry");
      setShake(item.id);
      setWrong((prev) => new Set(prev).add(item.id));
      setWrongMsg(item.wrongMsg ?? "That one doesn't give heat!");
      setMistakeCount((c) => c + 1);
      engine.say("retry", item.wrongMsg ?? "That one doesn't give heat!");
      setTimeout(() => setShake(null), 600);
    }
  }, [correct, wrong, engine]);

  const retry = () => {
    setCorrect(new Set());
    setWrong(new Set());
    setWrongMsg(null);
    setMistakeCount(0);
    engine.say("hint", "Give it another shot — tap only the things that make heat!");
  };

  const hasMistake = wrong.size > 0;

  const cta = allFound ? (
    <Button onClick={engine.finish}>Collect sticker 🎖️</Button>
  ) : hasMistake ? (
    <Button variant="secondary" onClick={retry}>Let's try again</Button>
  ) : null;

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={
        allFound
          ? "You found all the heat sources! 🎉"
          : `Tap things that give heat (${correct.size}/${HEAT_IDS.size})`
      }
      speaker="pema"
      stepCount={1}
      currentStep={0}
      showHint={!allFound && !hasMistake}
      cta={cta}
    >
      <div className={styles.scene}>
        {items.map((item) => {
          const isCorrect = correct.has(item.id);
          const isWrong   = wrong.has(item.id);
          const isShaking = shake === item.id;

          return (
            <button
              key={item.id}
              className={[
                styles.thing,
                isCorrect  ? styles.tapped   : "",
                isWrong    ? styles.wrongTap  : "",
                !isCorrect && !isWrong ? styles.glow : "",
                isShaking  ? styles.shake     : "",
              ].join(" ")}
              style={{ left: `${item.x}%`, top: `${item.y}%` }}
              onClick={() => tap(item)}
              disabled={isCorrect || isWrong}
              aria-label={item.label}
            >
              <span className={styles.emoji}>{item.emoji}</span>
              <span className={styles.itemLabel}>{item.label}</span>
              {isCorrect && (
                <span className={styles.spark} key={sparkAt?.key} aria-hidden>✨</span>
              )}
            </button>
          );
        })}

        {/* Wrong tap feedback banner — stays inside scene at the top */}
        {wrongMsg && !allFound && (
          <div className={styles.wrongBanner}>
            <span>❌ {wrongMsg}</span>
          </div>
        )}
      </div>
    </LevelFrame>
  );
}
