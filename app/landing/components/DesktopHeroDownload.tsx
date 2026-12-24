"use client";

import { usePlatform } from "@/app/hooks/usePlatform";
import { getDownloadUrl } from "@/app/utils/downloads";
import { trackDownloadClick } from "@/app/utils/reachGoal";

// The hero button downloads the installer right away on macOS and Windows. Linux needs a package
// choice, so there, and on an unknown system, it leads to the download block with the picker.
export default function DesktopHeroDownload({ buttonClass, noteClass }: { buttonClass: string; noteClass: string }) {
  const { platform, isLoading } = usePlatform();
  // Safari on iPad calls itself a Mac, but no Mac has a touch screen.
  const isTablet = platform.startsWith("mac") && navigator.maxTouchPoints > 1;
  const url = isTablet ? null : getDownloadUrl(platform);

  return (
    <>
      <a
        href={url ?? "#start-for-free"}
        onClick={url ? () => trackDownloadClick(platform, url, "hero_button") : undefined}
        className={buttonClass}
      >
        Download free
      </a>
      <p className={noteClass}>
        No account. No email.<br />No Google login.
        <span>Really. {url || isLoading ? "Click and it downloads." : "Just install and talk."}</span>
      </p>
    </>
  );
}
