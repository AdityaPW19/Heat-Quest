import { useEffect } from "react";
import { levelById, mainLevels } from "../data/levels";
import { stickers } from "../data/stickers";
import { concepts } from "../data/concepts";
import { usePlayerStore } from "../store/usePlayerStore";
import { useUiStore } from "../store/useUiStore";
import { masteryPhrase } from "./progression";
import { playSound } from "../services/audioManager";
import { logEvent } from "../services/learningMetrics";
import { Button } from "../components/ui/Button";
import { CelebrationBurst } from "../components/ui/CelebrationBurst";
import styles from "./LevelComplete.module.css";

const stickerImgs = import.meta.glob<{ default: string }>(
  "../assets/stickers/*.png",
  { eager: true }
);
function getStickerImg(id: string): string | undefined {
  return stickerImgs[`../assets/stickers/${id}.png`]?.default;
}

export function LevelComplete() {
  const lastId = useUiStore((s) => s.lastCompletedLevelId);
  const startLevel = useUiStore((s) => s.startLevel);
  const goToMap = useUiStore((s) => s.goToMap);
  const conceptMastery = usePlayerStore((s) => s.conceptMastery);

  const level = lastId ? levelById(lastId) : undefined;

  useEffect(() => {
    if (level) {
      playSound("sticker");
      logEvent({ eventName: "sticker_collected", levelId: level.id });
    }
  }, [level]);

  if (!level) return null;
  const sticker = stickers[level.stickerId];
  const stickerImg = getStickerImg(sticker.id);
  const concept = concepts[level.conceptIds[0]];
  const mastery = conceptMastery[level.conceptIds[0]] ?? 0;

  const nextLevel = mainLevels.find((l) => l.order === level.order + 1);

  return (
    <div className={styles.wrap}>
      <CelebrationBurst count={18} />
      <p className={styles.discovered}>Discovery unlocked!</p>

      <div className={styles.sticker}>
        {stickerImg ? (
          <img src={stickerImg} alt={sticker.name} className={styles.stickerImg} />
        ) : (
          <span className={styles.stickerEmoji} aria-hidden>{sticker.emoji}</span>
        )}
      </div>
      <h2 className={styles.stickerName}>{sticker.name}</h2>

      <div className={styles.factCard}>
        <span className={styles.factIcon} aria-hidden>
          {concept.icon}
        </span>
        <p className={styles.fact}>{level.successPrompt}</p>
      </div>

      <p className={styles.mastery}>
        {concept.label}: <strong>{masteryPhrase[mastery]}</strong>
      </p>

      <div className={styles.actions}>
        <Button variant="secondary" onClick={() => startLevel(level.id)}>
          🔁 Replay
        </Button>
        {nextLevel ? (
          <Button onClick={() => startLevel(nextLevel.id)}>Next ▶</Button>
        ) : (
          <Button onClick={goToMap}>Trail ▶</Button>
        )}
      </div>
      <button className={styles.mapLink} onClick={goToMap}>
        Back to Nature Trail
      </button>
    </div>
  );
}
