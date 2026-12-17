"use client";

import type { ReactNode } from "react";
import { SiApple } from "react-icons/si";
import { FaWindows, FaLinux } from "react-icons/fa";
import { HiOutlineDownload } from "react-icons/hi";
import { LuArrowRight } from "react-icons/lu";
import type { Platform } from "@/app/hooks/usePlatform";
import { getDownloadUrl } from "@/app/utils/downloads";
import { reachGoal } from "@/app/utils/reachGoal";
import { locale } from "@/app/locales";

const dlT = locale.heroDownload;
const DL_PARAM_MAP: Record<Platform, Record<string, boolean>> = {
  "mac-arm": { mac_arm: true },
  "mac-x64": { mac_x64: true },
  windows:   { windows: true },
  "linux-x64":   { linux_x64: true },
  "linux-arm64": { linux_arm64: true },
  unknown:   { other: true },
};
const DL_BUTTON_CONFIG: Record<Platform, { icon: ReactNode; label: string }> = {
  "mac-arm": { icon: <SiApple size={24} />, label: dlT.macArm },
  "mac-x64": { icon: <SiApple size={24} />, label: dlT.macIntel },
  windows:   { icon: <FaWindows size={24} />, label: dlT.windows },
  "linux-x64":   { icon: <FaLinux size={24} />, label: dlT.linux },
  "linux-arm64": { icon: <FaLinux size={24} />, label: dlT.linux },
  unknown:   { icon: <HiOutlineDownload size={24} />, label: dlT.generic },
};

const buttonStyle = "group w-full bg-[#FF4122] rounded-[14px] h-[76px] md:h-[88px] flex items-center justify-center gap-2.5 text-white font-['Inter',sans-serif] font-bold text-[20px] md:text-[24px] leading-none hover:-translate-y-[2px] transition-transform duration-200";

export default function PrimaryDownload({ platform, openPicker }: {
  platform: Platform;
  openPicker?: () => void;
}) {
  const url = getDownloadUrl(platform);
  const { icon, label } = DL_BUTTON_CONFIG[platform];
  const content = (
    <>
      <span className="flex shrink-0">{icon}</span>
      <span>{label}</span>
      <LuArrowRight size={22} className="shrink-0 transition-transform duration-200 group-hover:translate-x-1.5" />
    </>
  );

  function trackDownload() {
    reachGoal("click_download_button", { platform: DL_PARAM_MAP[platform] });
  }

  if (!url && openPicker) {
    return (
      <button type="button" className={buttonStyle + " cursor-pointer"} onClick={() => {
        trackDownload();
        openPicker();
      }}>
        {content}
      </button>
    );
  }

  // On /download the picker is already visible. Linux still needs a package choice.
  return (
    <a href={url ?? (platform === "unknown" ? "#platforms" : "#linux")}
      onClick={url ? trackDownload : undefined}
      className={buttonStyle + (openPicker ? "" : " px-4 text-center text-balance")}>
      {content}
    </a>
  );
}
