"use client";

import { useEffect, useRef, useState } from "react";
import { FiCheck, FiLink } from "react-icons/fi";
import p from "./stories.module.css";

export function CopyLink() {
  const [copied, setCopied] = useState(false);
  const [manualLink, setManualLink] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function copy() {
    const url = window.location.origin + window.location.pathname;
    try {
      await navigator.clipboard.writeText(url);
      setManualLink("");
      setCopied(true);
    } catch {
      setManualLink(url);
      window.requestAnimationFrame(() => input.current?.select());
    }
  }

  return <>
    <button type="button" onClick={copy} aria-live="polite">
      {copied ? <FiCheck aria-hidden="true" /> : <FiLink aria-hidden="true" />}
      {copied ? "Link copied" : "Copy link"}
    </button>
    {manualLink && <label className={p.manualLink}>Copy this article link
      <input ref={input} readOnly value={manualLink} onFocus={event => event.currentTarget.select()} />
    </label>}
  </>;
}
