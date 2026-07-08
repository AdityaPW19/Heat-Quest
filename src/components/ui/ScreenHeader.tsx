import { IconButton } from "./IconButton";
import styles from "./ScreenHeader.module.css";

type Props = {
  title: string;
  onBack: () => void;
  right?: React.ReactNode;
  light?: boolean;
};

export function ScreenHeader({ title, onBack, right, light }: Props) {
  return (
    <header className={`${styles.header} ${light ? styles.light : ""}`}>
      <IconButton label="Back" onClick={onBack}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          display="block"
          aria-hidden="true"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </IconButton>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.right}>{right}</div>
    </header>
  );
}
