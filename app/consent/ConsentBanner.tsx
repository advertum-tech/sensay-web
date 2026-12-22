"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { closeConsentSettings, getConsent, getServerConsent, setConsent, subscribeConsent } from "./consent";

// /og is a fixed canvas that is screenshotted for the social preview image.
const HIDDEN_ON = ["/og"];

// Reject and Accept share one style: same size, same weight, same colours.
const buttonStyle =
  "h-10 flex-1 cursor-pointer whitespace-nowrap rounded-[5px] border border-[#e3dad0]/70 px-5 text-[13px] font-bold uppercase leading-none text-[#e3dad0] transition-colors duration-200 hover:border-[#e3dad0] hover:bg-[#e3dad0] hover:text-[#2f2f2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:min-w-[112px] md:flex-none";

const dateFormat = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric" });

// Analytics consent bar: fixed at the bottom, styled like the dark footer bubble.
// It does not cover the page with an overlay and does not take focus on its own.
export default function ConsentBanner() {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, getServerConsent);
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const [reserved, setReserved] = useState(0);
  const visible = (consent.settingsOpen || consent.status === "unset") && !HIDDEN_ON.includes(pathname);

  // Room below the page equal to the bar, so the end of the footer can be scrolled above it.
  useEffect(() => {
    const el = bar.current;
    if (!visible || !el) return;
    const measure = () => setReserved(Math.ceil(window.innerHeight - el.getBoundingClientRect().top) + 10);
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [visible]);

  // Reopened from "Cookie settings": move the keyboard focus to the bar, Escape closes it unchanged.
  useEffect(() => {
    if (!consent.settingsOpen) return;
    bar.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeConsentSettings();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [consent.settingsOpen]);

  if (!visible) return null;

  const { record } = consent;

  return (
    <>
      <div aria-hidden="true" style={{ height: reserved }} />
      {/* ph-no-capture: clicks on the bar are never sent to analytics.
          z-index: above page content and the floating button of /old-landing (1000), below dialogs (9999). */}
      <div
        ref={bar}
        role="region"
        aria-label="Cookie consent"
        tabIndex={-1}
        className="ph-no-capture fixed inset-x-[10px] bottom-[10px] z-[2000] mx-auto flex max-w-[1580px] flex-col gap-[14px] rounded-[20px] border border-white/20 bg-[#2f2f2f] px-[17px] py-[15px] font-['Inter',sans-serif] text-[#e3dad0] outline-none md:inset-x-5 md:bottom-5 md:flex-row md:items-center md:gap-7 md:py-[13px] md:pl-[31px] md:pr-[19px]"
      >
        <Image unoptimized src="/landing-assets/card-tail-dark.svg" alt="" width={25} height={16}
          className="pointer-events-none absolute -bottom-px -right-[11px] -scale-x-100" />
        <p className="text-[13px] leading-5 md:flex-1 md:text-[14px] md:leading-[22px]">
          We use analytics cookies to see how people use this site. They stay off unless you accept.
          You can change your choice anytime in Cookie settings.{" "}
          <Link href="/privacy" className="whitespace-nowrap underline underline-offset-[3px] hover:text-white">Privacy Policy</Link>
          {consent.settingsOpen && record && (
            <span className="mt-1 block text-[#bfb9ac]">
              Current choice: {record.choice === "granted" ? "accepted" : "rejected"} on {dateFormat.format(new Date(record.decidedAt))}.
            </span>
          )}
        </p>
        <div className="flex gap-2 md:shrink-0">
          <button type="button" className={buttonStyle} onClick={() => setConsent("denied")}>Reject</button>
          <button type="button" className={buttonStyle} onClick={() => setConsent("granted")}>Accept</button>
        </div>
      </div>
    </>
  );
}
