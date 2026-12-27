"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "../HeroCta.module.css";

// "How come?" at the end of the promise. Spans only: it lives inside the paragraph. A click opens a speech bubble with the answer, over the page,
// so nothing moves. It closes on a second click, a click elsewhere or Esc.
export default function HeroAnswer() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const answerId = useId();

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <span ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={answerId}
        onClick={() => setOpen(!open)}
        className={styles.question}
      >
        How come?
      </button>
      <span id={answerId} className={styles.bubble} data-open={open}>
        <svg className={styles.tail} width="36" height="28" viewBox="0 0 36 28" fill="white" aria-hidden="true">
          <path d="M36 0C32 12 16 18 0 18C12 26 26 28 36 26Z" />
        </svg>
        Sensay recognizes your device, so there is no account to create and nothing to log in to.
      </span>
    </span>
  );
}
