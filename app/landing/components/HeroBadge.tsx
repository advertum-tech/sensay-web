import type { CSSProperties } from "react";
import MotionImage from "./MotionImage";
import styles from "../HeroBadge.module.css";

type Props = {
  className?: string;
  style?: CSSProperties;
};

// The tilted line above the hero title. One element for phone, tablet and desktop:
// its size follows the font size, so a smaller screen only sets a smaller font.
export default function HeroBadge({ className = "", style }: Props) {
  return (
    <div className={`${styles.badge} ${className}`} style={style}>
      <div className={styles.paint} aria-hidden="true">
        <div><MotionImage src="/landing-assets/desktop-hero/badge-stroke.svg" alt="" /></div>
      </div>
      <p>Voice dictation for <span>AI</span> prompting</p>
    </div>
  );
}
