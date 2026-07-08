import { useEffect, useRef, useState } from "react";
import ncertBook from "../assets/opening/NcertBook.png";
import bookOpening from "../assets/opening/book-opening.gif";
import styles from "./OpeningSequence.module.css";

type Phase = "book" | "gif" | "out";

type Props = { onDone: () => void };

const BOOK_DURATION = 2000;   // flare fires while zoom is still going (~600ms before it finishes)
const GIF_DURATION  = 2200;   // gif plays
const OUT_DURATION  = 500;    // fade-out before handing off

export function OpeningSequence({ onDone }: Props) {
  const [phase, setPhase] = useState<Phase>("book");
  const doneRef = useRef(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  };

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("gif"),  BOOK_DURATION);
    const t2 = setTimeout(() => setPhase("out"),  BOOK_DURATION + GIF_DURATION);
    const t3 = setTimeout(finish,                 BOOK_DURATION + GIF_DURATION + OUT_DURATION);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`${styles.stage} ${phase === "out" ? styles.fadeOut : ""}`}
      onClick={finish}
      aria-label="Skip opening"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && finish()}
    >
      {/* ── Still book: slow zoom ── */}
      <img
        src={ncertBook}
        alt=""
        aria-hidden
        className={`${styles.img} ${styles.bookImg} ${
          phase === "book" ? styles.bookVisible : styles.bookHidden
        }`}
      />

      {/* ── Book opening GIF ── */}
      {/* Re-mount the img each time so the GIF restarts from frame 0 */}
      {phase !== "book" && (
        <img
          key="gif"
          src={bookOpening}
          alt=""
          aria-hidden
          className={`${styles.img} ${styles.gifImg} ${
            phase === "gif" ? styles.gifVisible : styles.gifHidden
          }`}
        />
      )}

      {/* Flash flare at the book→gif cut */}
      {phase === "gif" && (
        <div className={styles.flare} aria-hidden />
      )}

      <p className={styles.skipHint}>Tap to skip</p>
    </div>
  );
}
