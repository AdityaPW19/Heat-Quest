import type { ButtonHTMLAttributes, ReactNode } from "react";
import { playSound } from "../../services/audioManager";
import { haptic } from "../../services/haptics";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "ghost";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
  full?: boolean;
};

export function Button({
  variant = "primary",
  children,
  full,
  onClick,
  className = "",
  ...rest
}: Props) {
  return (
    <button
      {...rest}
      className={`${styles.btn} ${styles[variant]} ${full ? styles.full : ""} ${className}`}
      onClick={(e) => {
        playSound("tap");
        haptic(10);
        onClick?.(e);
      }}
    >
      {children}
    </button>
  );
}
