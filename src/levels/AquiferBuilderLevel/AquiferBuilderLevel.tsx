import { useState } from "react";
import type { LevelComponentProps } from "../../game/gameTypes";
import { LevelFrame } from "../../game/LevelFrame";
import { useLevelEngine } from "../../game/useLevelEngine";
import { playSound } from "../../services/audioManager";
import { Button } from "../../components/ui/Button";
import styles from "./AquiferBuilderLevel.module.css";

type Tile = "concrete" | "soil" | "plant";
type Phase = "build" | "raining" | "done";

const GOAL = 3;

export function AquiferBuilderLevel({ level, onComplete }: LevelComponentProps) {
  const engine = useLevelEngine(level, onComplete);
  const [tiles, setTiles] = useState<Tile[]>([
    "concrete",
    "concrete",
    "soil",
    "concrete",
  ]);
  const [pit, setPit] = useState(false);
  const [phase, setPhase] = useState<Phase>("build");

  const permeable = tiles.filter((t) => t !== "concrete").length + (pit ? 1 : 0);
  const ready = permeable >= GOAL;

  const cycleTile = (i: number) => {
    if (phase !== "build") return;
    playSound("tap");
    setTiles((prev) => {
      const next = [...prev];
      next[i] = next[i] === "concrete" ? "soil" : next[i] === "soil" ? "plant" : "concrete";
      return next;
    });
  };

  const togglePit = () => {
    if (phase !== "build") return;
    playSound("tap");
    setPit((p) => !p);
  };

  const rain = () => {
    if (!ready) {
      engine.say("hint", "Add more soil, plants or a recharge pit so water can soak in.");
      return;
    }
    setPhase("raining");
    playSound("rain");
    engine.say("success", "Rain is soaking into the ground!");
    setTimeout(() => {
      setPhase("done");
      engine.say("discovery", "Groundwater fills pore spaces below ground — that's an aquifer!");
    }, 2400);
  };

  const tileIcon: Record<Tile, string> = {
    concrete: "🧱",
    soil: "🟫",
    plant: "🌱",
  };

  return (
    <LevelFrame
      level={level}
      engine={engine}
      prompt={
        phase === "done"
          ? "The aquifer is full and the well works!"
          : phase === "raining"
            ? "Watch the water recharge the aquifer!"
            : "Tap tiles to swap concrete for soil & plants."
      }
      speaker="grandfather"
      stepCount={2}
      currentStep={phase === "build" ? 0 : 1}
      showHint={phase !== "done"}
    >
      <div className={styles.scene}>
        {(phase === "raining" || phase === "done") && (
          <div className={styles.rain} aria-hidden>
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} style={{ left: `${10 + i * 15}%` }}>
                💧
              </span>
            ))}
          </div>
        )}

        <div className={styles.surface}>
          {tiles.map((t, i) => (
            <button
              key={i}
              className={`${styles.tile} ${t === "concrete" ? styles.blocked : styles.open}`}
              onClick={() => cycleTile(i)}
              aria-label={`Surface tile ${i + 1}: ${t}`}
            >
              {tileIcon[t]}
            </button>
          ))}
        </div>

        <button
          className={`${styles.pit} ${pit ? styles.pitOn : ""}`}
          onClick={togglePit}
          aria-label="Recharge pit"
        >
          {pit ? "🕳️ Recharge pit" : "➕ Add recharge pit"}
        </button>

        <div className={styles.ground}>
          <span className={styles.well} aria-hidden>
            {phase === "done" ? "⛲" : "🪣"}
          </span>
          <div className={styles.aquifer}>
            <span className={styles.aquiferLabel}>Aquifer</span>
            <div
              className={styles.fill}
              style={{ height: phase === "done" ? "85%" : phase === "raining" ? "50%" : "12%" }}
            />
          </div>
        </div>

        <div className={styles.meter}>
          <span>Soak-in readiness</span>
          <div className={styles.meterBar}>
            <div
              className={styles.meterFill}
              style={{ width: `${Math.min(100, (permeable / GOAL) * 100)}%` }}
            />
          </div>
        </div>

        <div className={styles.controls}>
          {phase === "build" && (
            <Button onClick={rain} disabled={!ready}>
              🌧️ Let it rain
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
