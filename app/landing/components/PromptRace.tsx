"use client";

import { useEffect, useRef, useState } from "react";
import MotionImage from "./MotionImage";
import SensayDot from "./SensayDot";
import AnimatedSensayLogoHover from "./AnimatedSensayLogoHover";
import styles from "./PromptRace.module.css";

const TYPED_CHIPS = ["summarize", "this", "article"];

const SPOKEN_CHIPS = [
  "Can", "you", "summarize", "this", "article",
  "in", "3", "bullet points,", "focusing", "on the",
  "practical", "implications", "for a", "non-technical",
  "audience", "?",
];

const SPOKEN_CHIPS_KEEP = ["Keep", "it", "under", "100", "words"];
const SPOKEN_TOTAL = SPOKEN_CHIPS.length + SPOKEN_CHIPS_KEEP.length;

// Typing script: a string is typed, a negative number erases that many characters.
// Every erase follows a pause in which the last word is marked as wrong.
const TYPING_SCRIPT: (string | number)[] = [
  "sumarize", -5, "marize",
  " thsi", -2, "is",
  " long", -5,
  " artcile", -4, "icle",
];

type Frame = { at: number; text: string; wrong: boolean };

const LEAD_IN = 500;
const NOTICE_PAUSE = 550;
const HOLD = 3500;

const typedFrames: Frame[] = [{ at: 0, text: "", wrong: false }];
let clock = LEAD_IN;
let text = "";
for (const step of TYPING_SCRIPT) {
  if (typeof step === "string") {
    for (const char of step) {
      // Uneven key rhythm, the same on every run.
      clock += 100 + (typedFrames.length * 47) % 110;
      text += char;
      typedFrames.push({ at: clock, text, wrong: false });
    }
  } else {
    typedFrames.push({ at: clock + 150, text, wrong: true });
    clock += NOTICE_PAUSE;
    for (let i = step; i < 0; i++) {
      clock += 95;
      text = text.slice(0, -1);
      typedFrames.push({ at: clock, text, wrong: false });
    }
    clock += 250;
  }
}
const CYCLE = clock + HOLD;

const spokenAt = Array.from({ length: SPOKEN_TOTAL }, (_, i) =>
  LEAD_IN + i * 120 + (i >= SPOKEN_CHIPS.length ? 250 : 0));

type Scene = { typed: number; spoken: number };

function Chip({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center px-[15px] h-[30px] rounded-[30px] text-[16px] leading-[28px] font-normal font-['Inter',sans-serif] whitespace-nowrap bg-white text-black ${className}`}>
      {children}
    </span>
  );
}

export default function PromptRace() {
  const rowRef = useRef<HTMLDivElement>(null);
  // null is the finished, static state: server render, no JavaScript, reduced motion.
  const [scene, setScene] = useState<Scene | null>(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let elapsed = 0;
    let previous: number | null = null;
    let inView = false;

    function draw() {
      const typed = typedFrames.filter(({ at }) => at <= elapsed).length - 1;
      const spoken = spokenAt.filter(at => at <= elapsed).length;
      setScene(old => old?.typed === typed && old.spoken === spoken ? old : { typed, spoken });
    }

    function tick(now: number) {
      // Cap the step, so a background tab resumes where it stopped.
      if (previous !== null) elapsed = (elapsed + Math.min(now - previous, 1000)) % CYCLE;
      previous = now;
      draw();
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      previous = null;
      if (reduced.matches) {
        setScene(null);
      } else if (inView) {
        frame = requestAnimationFrame(tick);
      } else {
        draw();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { threshold: .4 });
    observer.observe(row);
    reduced.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, []);

  const typing = scene && typedFrames[scene.typed];
  const words = typing ? typing.text.split(" ") : [];
  const spokenClass = (i: number) => !scene ? "" : i < scene.spoken ? styles.pop : styles.waiting;

  return (
    <div className="md:max-w-[1180px] md:mx-auto">
      <div ref={rowRef} className="relative z-20 flex flex-col md:flex-row md:items-start gap-5 mb-5">

        {/* Typed prompt box (BL square, tail at BL, beige) */}
        <div className="relative flex-1 bg-[#bfb9ac] rounded-[20px] p-6 md:p-8 md:min-h-[160px] max-[499px]:mr-[50px] min-[500px]:mr-[100px] md:mr-0">
          <img src="/landing-assets/card-tail.svg" alt="" width={25} height={16} className="absolute bottom-0 -left-[10px] pointer-events-none" />
          <div className="flex items-center gap-3 mb-5">
            <SensayDot cutoutColor="#bfb9ac" pulse={false} solid />
            <p className="font-['Inter',sans-serif] font-bold text-[16px] leading-[28px] uppercase text-white">Typed prompt</p>
          </div>
          <p className="sr-only">{TYPED_CHIPS.join(" ")}</p>
          <div className="relative" aria-hidden="true">
            {/* The finished prompt holds the height while the live one is typed on top. */}
            <div className={`flex flex-wrap gap-x-0 gap-y-[2px] ${typing ? styles.waiting : ""}`}>
              {TYPED_CHIPS.map((w) => (
                <Chip key={w}>{w}</Chip>
              ))}
            </div>
            {typing && (
              <div className="absolute inset-x-0 top-0 flex flex-wrap gap-x-0 gap-y-[2px]">
                {words.map((w, i) => {
                  const last = i === words.length - 1;
                  return (
                    <Chip key={i}>
                      <span className={last && typing.wrong ? styles.wrong : ""}>{w}</span>
                      {last && <span className={styles.caret} />}
                    </Chip>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Speaking with Sensay box (BR square, tail at BR, orange + white logo top-right) */}
        <div className="relative flex-1 bg-[#FF4122] rounded-[20px] p-6 md:p-8 md:min-h-[300px] max-[499px]:ml-[50px] min-[500px]:ml-[100px] md:ml-0">
          <img src="/landing-assets/card-tail-orange.svg" alt="" width={25} height={16} className="absolute bottom-0 -right-[10px] pointer-events-none -scale-x-100" />
          <AnimatedSensayLogoHover width={41} height={40} className="absolute top-5 right-5 md:top-6 md:right-6" />
          <div className="flex items-center gap-3 mb-5 max-[499px]:pr-[44px] md:max-lg:pr-[44px]">
            <SensayDot cutoutColor="#FF4122" />
            <p className="font-['Inter',sans-serif] font-bold text-[16px] leading-[28px] uppercase text-white">Spoken → cleaned by Sensay</p>
          </div>
          <p className="sr-only">{[...SPOKEN_CHIPS, ...SPOKEN_CHIPS_KEEP].join(" ")}</p>
          <div className="flex flex-wrap gap-y-[2px]" aria-hidden="true">
            {SPOKEN_CHIPS.map((w, i) => (
              <Chip key={w} className={spokenClass(i)}>{w}</Chip>
            ))}
          </div>
          <div className="flex flex-wrap gap-y-[2px] mt-4" aria-hidden="true">
            {SPOKEN_CHIPS_KEEP.map((w, i) => (
              <Chip key={w} className={spokenClass(SPOKEN_CHIPS.length + i)}>{w}</Chip>
            ))}
          </div>
        </div>

      </div>

      {/* Mobile "same thought" — organic dashed circle with bell + text */}
      <div className="md:hidden relative mx-auto" style={{ width: 293, height: 287 }}>
        <MotionImage src="/landing-assets/samethought-circle.svg" alt="" width={293} height={287} className="absolute inset-0 pointer-events-none" aria-hidden="true" />
        <img src="/landing-assets/samethought-bell.svg" alt="" width={55} height={55} className="absolute" style={{ left: 119, top: 19 }} />
        <p className="absolute font-['Inter',sans-serif] text-[15px] leading-[25px] uppercase text-[#2f2f2f] font-medium" style={{ left: 49, top: 83, width: 195 }}>
          Same thought. One took 3 seconds to type. The other took 4 seconds to say — <span className="font-bold">and got a much better answer.</span>
        </p>
      </div>

      {/* Footer card — dark, all 4 rounded corners, tail at BL — tablet+ only */}
      <div className="hidden md:flex relative z-20 bg-[#2f2f2f] rounded-[20px] px-6 md:px-8 py-5 md:py-6 items-center gap-5">
        <img src="/landing-assets/card-tail-dark.svg" alt="" width={25} height={16} className="absolute bottom-0 -left-[10px] pointer-events-none" />
        <img src="/landing-assets/icon-bell.svg" alt="" width={40} height={40} className="shrink-0 block" />
        <p className="font-['Inter',sans-serif] text-[15px] leading-[25px] uppercase text-[#E3DAD0] font-medium">
          Same thought. One took 3 seconds to type.<br />The other took 4 seconds to say — <span className="font-bold">and got a much better answer.</span>
        </p>
      </div>
    </div>
  );
}
