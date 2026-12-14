"use client";

import { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";
import g from "./guide.module.css";

export function CopyText({ value }: { value: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("copied");
      window.setTimeout(() => setStatus("idle"), 2200);
    } catch {
      setStatus("manual");
    }
  }

  return (
    <button className={g.copy} type="button" onClick={copy} aria-live="polite">
      {status === "copied" ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
      {status === "manual" ? "Select the text to copy" : status === "copied" ? "Copied" : "Copy template"}
    </button>
  );
}
