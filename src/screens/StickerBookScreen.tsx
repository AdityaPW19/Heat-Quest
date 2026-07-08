import { levels } from "../data/levels";
import { stickers } from "../data/stickers";
import { usePlayerStore } from "../store/usePlayerStore";
import { useUiStore } from "../store/useUiStore";
import { ScreenHeader } from "../components/ui/ScreenHeader";
import natureLibrary from "../assets/images/nature-library.png";
import styles from "./StickerBookScreen.module.css";

export function StickerBookScreen() {
  const goHome = useUiStore((s) => s.goHome);
  const owned = usePlayerStore((s) => s.stickers);

  const total = levels.length;
  const count = owned.length;

  return (
    <div className={styles.wrap} style={{ backgroundImage: `url(${natureLibrary})` }}>
      <ScreenHeader
        title="Nature Lab Passport"
        onBack={goHome}
        right={
          <span className={styles.count}>
            {count}/{total}
          </span>
        }
      />
      <div className={styles.grid}>
        {levels.map((level) => {
          const sticker = stickers[level.stickerId];
          const has = owned.includes(sticker.id);
          return (
            <div
              key={sticker.id}
              className={`${styles.card} ${has ? styles.got : styles.empty}`}
            >
              <div
                className={styles.badge}
                style={{ background: has ? sticker.color : undefined }}
              >
                <span aria-hidden>{has ? sticker.emoji : "❔"}</span>
              </div>
              <span className={styles.name}>
                {has ? sticker.name : "Locked"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
