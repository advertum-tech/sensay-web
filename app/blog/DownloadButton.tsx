"use client";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import DownloadPicker from "@/app/components/DownloadPicker";
import { usePlatform } from "@/app/hooks/usePlatform";
import styles from "./blog.module.css";

export default function DownloadButton({ children = "Try free", withDownloadPage = false, className = styles.button }: {
  children?: ReactNode; withDownloadPage?: boolean; className?: string;
}) {
  const [open, setOpen] = useState(false);
  const { platform } = usePlatform();
  return <>
    {withDownloadPage ? (
      <Link href="/download" prefetch={false} className={className} aria-haspopup="dialog"
        onNavigate={event => {
          event.preventDefault();
          setOpen(true);
        }}>{children}</Link>
    ) : (
      <button type="button" className={className} onClick={() => setOpen(true)}>{children}</button>
    )}
    <DownloadPicker visible={open} onClose={() => setOpen(false)} platform={platform} />
  </>;
}
