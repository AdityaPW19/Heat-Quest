import { useState } from "react";
import { levels } from "../data/levels";
import { stickers } from "../data/stickers";
import { usePlayerStore } from "../store/usePlayerStore";
import { useUiStore } from "../store/useUiStore";
import { ScreenHeader } from "../components/ui/ScreenHeader";
import natureLibrary from "../assets/images/nature-library.png";
import styles from "./StickerBookScreen.module.css";

/* Eagerly load all sticker images — key is relative path */
const stickerImgs = import.meta.glob<{ default: string }>(
  "../assets/stickers/*.png",
  { eager: true }
);
function getStickerImg(id: string): string | undefined {
  return stickerImgs[`../assets/stickers/${id}.png`]?.default;
}

/* ── Spotlight overlay shown when tapping an owned sticker ─────── */
function StickerSpotlight({
  stickerId,
  onClose,
}: {
  stickerId: string;
  onClose: () => void;
}) {
  const sticker = stickers[stickerId];
  const img = getStickerImg(stickerId);

  return (
    <div className={styles.spotlight} onClick={onClose} role="dialog" aria-modal>
      <div className={styles.spotlightInner} onClick={(e) => e.stopPropagation()}>
        <div className={styles.glowRing}>
          {img ? (
            <img src={img} alt={sticker.name} className={styles.spotlightImg} />
          ) : (
            <span style={{ fontSize: 96 }}>{sticker.emoji}</span>
          )}
        </div>
        <p className={styles.spotlightName}>{sticker.name}</p>
        <button className={styles.spotlightClose} onClick={onClose}>
          Tap to close
        </button>
      </div>
    </div>
  );
}

/* ── Main screen ───────────────────────────────────────────────── */
export function StickerBookScreen() {
  const goHome = useUiStore((s) => s.goHome);
  const owned = usePlayerStore((s) => s.stickers);
  const [active, setActive] = useState<string | null>(null);

  const total = levels.length;
  const count = owned.length;

  return (
    <div className={styles.wrap} style={{ backgroundImage: `url(${natureLibrary})` }}>
      <ScreenHeader
        title="Sticker Collection"
        onBack={goHome}
        light
        right={<span className={styles.count}>{count}/{total}</span>}
      />

      <div className={styles.grid}>
        {levels.map((level) => {
          const sticker = stickers[level.stickerId];
          const has = owned.includes(sticker.id);
          const img = getStickerImg(sticker.id);

          return has ? (
            <button
              key={sticker.id}
              className={styles.cardOwned}
              onClick={() => setActive(sticker.id)}
              aria-label={`View ${sticker.name} sticker`}
            >
              {img ? (
                <img src={img} alt={sticker.name} className={styles.stickerImg} />
              ) : (
                <span className={styles.fallbackEmoji}>{sticker.emoji}</span>
              )}
            </button>
          ) : (
            <div key={sticker.id} className={styles.cardLocked} aria-label="Locked sticker">
              <span className={styles.lockIcon} aria-hidden>🔒</span>
            </div>
          );
        })}
      </div>

      {active && (
        <StickerSpotlight stickerId={active} onClose={() => setActive(null)} />
      )}
    </div>
  );
}
