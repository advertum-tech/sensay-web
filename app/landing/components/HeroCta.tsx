"use client";

import type { CSSProperties } from "react";
import { usePlatform } from "@/app/hooks/usePlatform";
import { getDownloadUrl } from "@/app/utils/downloads";
import { trackDownloadClick } from "@/app/utils/reachGoal";
import HeroAnswer from "./HeroAnswer";
import styles from "../HeroCta.module.css";

type Props = {
  className?: string;
  style?: CSSProperties;
};

// The hero button, the promise and the question that explains it. One block for phone, tablet and desktop.
// The button downloads the installer right away on macOS and Windows. Linux needs a package
// choice, so there, and on an unknown system, it leads to the download block with the picker.
export default function HeroCta({ className = "", style }: Props) {
  const { platform } = usePlatform();
  // Safari on iPad calls itself a Mac, but no Mac has a touch screen.
  const isTablet = platform.startsWith("mac") && navigator.maxTouchPoints > 1;
  const url = isTablet ? null : getDownloadUrl(platform);

  return (
    <div className={`${styles.cta} ${className}`} style={style}>
      <a
        href={url ?? "#start-for-free"}
        onClick={url ? () => trackDownloadClick(platform, url, "hero_button") : undefined}
        className={styles.button}
      >
        Download free
      </a>
      <p className={styles.promise}>
        No account needed.<br />
        You&apos;ll never have to log in.
        <span className={styles.lastLine}>That&apos;s a promise. <HeroAnswer /></span>
      </p>
    </div>
  );
}
