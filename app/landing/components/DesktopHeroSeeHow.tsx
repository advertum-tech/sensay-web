"use client";

import type { MouseEvent } from "react";

export default function DesktopHeroSeeHow({ className }: { className?: string }) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const target = document.getElementById("how-it-works");
    if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState(null, "", "#how-it-works");
    target.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
  }

  return <a href="#how-it-works" onClick={handleClick} className={className}>See how <span aria-hidden="true">→</span></a>;
}
