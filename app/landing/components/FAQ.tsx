"use client";

import { useState } from "react";
import MotionImage from "./MotionImage";

type Item = { q: string; a: string };

const ITEMS: Item[] = [
  {
    q: "Do I need an account?",
    a: "No, really. There’s no sign-up screen in the app: no email, no password, no Google login. Sensay recognizes your computer by an App ID, a scrambled number made from its system ID. Install it, allow the microphone and start talking. On a Mac, you also allow Accessibility so Sensay can type for you.",
  },
  {
    q: "How accurate is it?",
    a: "Extremely. Sensay uses state-of-the-art speech recognition that adapts to your accent and speaking style over time.",
  },
  {
    q: "What languages does it support?",
    a: "50+ languages including English, Spanish, French, German, Portuguese, Russian, Arabic, Japanese, and more. The free tier covers all major languages.",
  },
  {
    q: "Is my voice recorded or stored?",
    a: "Sensay records your voice and sends the audio to the selected speech service. On Mac, completed recordings are eligible for local cleanup after seven days. Failed attempts can stay available for a retry. If you report a mistake from History, Sensay receives the recording and text even in Local mode.",
  },
  {
    q: "Does it work offline?",
    a: "Hosted recognition needs internet access. On Mac and Linux, you can configure a speech server under Local. Your computer must be able to reach it, even when it runs on your own network.",
  },
  {
    q: "Which apps does it work with?",
    a: "Any app with a text input — email, Slack, WhatsApp, Notion, browsers, coding editors, and more.",
  },
  {
    q: "Why is Sensay free right now?",
    a: "We’re figuring out what fair pricing looks like based on how much people actually dictate. In the meantime, it’s on us.",
  },
];

function PlusCross({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      className="shrink-0 transition-transform duration-300 ease-out"
      style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
      aria-hidden="true"
    >
      <line x1="2" y1="10" x2="18" y2="10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="10" y1="2" x2="10" y2="18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function FAQ() {
  // Multi-open: opening one doesn't close the others. Default open: the account question.
  const [open, setOpen] = useState<Set<number>>(new Set([0]));

  function toggle(i: number) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  return (
    <section className="pt-12 pb-20 md:pt-16 md:pb-28 relative">

      {/* Swirl peeking from under this card into Pricing — mobile only */}
      <MotionImage
        src="/landing-assets/swirl-pricing-mobile.svg"
        alt=""
        width={97}
        height={148}
        className="md:hidden absolute pointer-events-none"
        style={{ left: 130, bottom: -65 }}
        aria-hidden="true"
      />

      {/* Dark wrapper — same edge policy as UseCases: 20px from viewport on mobile/tablet, full-width edge-to-edge on xl 1280–1599, capped on ≥1600 */}
      <div className="mx-[10px] md:mx-5 xl:mx-0 relative bg-[#2f2f2f] rounded-[20px] xl:rounded-none min-[1600px]:!mx-auto min-[1600px]:!max-w-[1580px] min-[1600px]:!rounded-[20px]">

        {/* Tail at bottom-RIGHT */}
        <img
          src="/landing-assets/card-tail-dark.svg"
          alt=""
          width={25}
          height={16}
          className="absolute bottom-0 -right-[10px] pointer-events-none -scale-x-100 xl:hidden min-[1600px]:!block"
        />

        {/* Heading */}
        <div className="px-6 pt-10 md:px-12 md:pt-14 xl:px-[100px] xl:pt-[100px]">
          <h2 className="font-['Inter',sans-serif] uppercase text-[#E3DAD0] text-[50px] leading-[50px] xl:text-[100px] xl:leading-[80px] mb-8 md:mb-12 xl:mb-16 md:max-lg:ml-[calc(50%-336px)] md:max-lg:max-w-[673px] lg:max-xl:ml-[calc(50%-423px)] lg:max-xl:max-w-[847px]">
            <span className="font-bold">Simple</span><br />
            <span className="font-normal">answers.</span>
          </h2>
        </div>

        {/* Items list — divider lines run edge-to-edge of dark wrapper; content sits in narrower sub-grid (1180 on xl) */}
        <div>
          {ITEMS.map((item, i) => {
            const isOpen = open.has(i);
            const firstWord = item.q.split(" ")[0];
            const rest = item.q.slice(firstWord.length + 1);
            return (
              <div key={i} className="border-t border-white/20 last:pb-6 md:last:pb-10 xl:last:pb-16">
                <div className="max-w-[1180px] mx-auto px-6 md:px-12 xl:px-0">
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    className={`w-full text-left flex items-center gap-4 md:gap-6 py-4 md:py-5 xl:py-6 cursor-pointer transition-colors ${isOpen ? "text-[#FF4122]" : "text-[#E3DAD0]"}`}
                  >
                    <PlusCross open={isOpen} />
                    <span className="font-['Inter',sans-serif] uppercase leading-[28px] text-[16px] xl:text-[18px]">
                      <strong className="font-bold">{firstWord}</strong>{" "}
                      <span className="font-normal">{rest}</span>
                    </span>
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="font-['Inter',sans-serif] font-normal text-[16px] xl:text-[18px] leading-[28px] xl:leading-[36px] text-[#E3DAD0] max-w-[880px] pl-9 md:pl-11 pb-5 md:pb-6 xl:pb-8">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
