"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import DesktopHeroImage, { desktopQuery } from "./DesktopHeroImage";
import Handwriting, { prepareHandwriting } from "./Handwriting";
import SensaySignal from "./SensaySignal";
import styles from "../DesktopHero.module.css";

const lines = [
  ["—", "Hey!", "How's", "it", "going?"],
  ["With", "Sensay", "everything"],
  ["just", "works", "fast,", "simple"],
  ["and", "effortless!"],
];

const wordTexts = lines.flat();
const transcript = wordTexts.join(" ");

// One clock drives the brush, typing, cursor and seven delayed pulses.
const leadIn = 250;
const letterDelay = 40;
const revealAt = Array.from(transcript).reduce<number[]>((times, _, index) => {
  const previous = transcript[index - 1];
  const delay = previous === "!" || previous === "?" ? 180 : previous === "," ? 100 : previous === " " ? 60 : letterDelay;
  times.push(index === 0 ? leadIn : times[index - 1] + delay);
  return times;
}, []);
const speechEnd = revealAt[revealAt.length - 1];
const pulseDuration = 460;
const pulseInterval = 950;
const barDelay = 70;
const lastPulse = leadIn + Math.floor((speechEnd - leadIn) / pulseInterval) * pulseInterval;
const sceneEnd = Math.max(speechEnd, lastPulse + barDelay * 6 + pulseDuration);
const playbackRate = 1.5;
const holdDuration = 5000;
const cycleDuration = sceneEnd / playbackRate + holdDuration;

// One quarter-speed brush pass spans two typing cycles, including the reading pause.
const brushRate = playbackRate / 4;
const brushCycleDuration = cycleDuration * 2;
const brushTiming = Array.from(transcript.matchAll(/\S+/g), match => ({
  start: revealAt[match.index] - leadIn,
  end: revealAt[match.index + match[0].length - 1] - leadIn + letterDelay,
}));

function ease(value: number) {
  return (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, value)))) / 2;
}

function pulseScale(time: number) {
  if (time < leadIn || time > lastPulse + pulseDuration) return 1;
  const phase = ((time - leadIn) % pulseInterval) / pulseDuration;
  if (phase > 1) return 1;
  let scale: number;
  if (phase <= .25) scale = 1 - .24 * ease(phase / .25);
  else if (phase <= .6) scale = .76 + .34 * ease((phase - .25) / .35);
  else scale = 1.1 - .1 * ease((phase - .6) / .4);

  // The quieter part travels with the same wave, preserving the 70 ms lag.
  let energy = 1;
  for (const [start, end] of [[350, 700], [1200, 1550]]) {
    if (time >= start && time <= end) {
      energy = 1 - .65 * ease((time - start) / 100) * ease((end - time) / 100);
    }
  }
  return 1 + (scale - 1) * energy;
}

function watchDesktop(notify: () => void) {
  const media = matchMedia(desktopQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

export default function DictationBubble({ assets }: { assets: string }) {
  const desktop = useSyncExternalStore(watchDesktop, () => matchMedia(desktopQuery).matches, () => false);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const illustrationRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const bubble = bubbleRef.current;
    const illustration = illustrationRef.current;
    if (!desktop || !bubble || !illustration) return;
    const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
    const words = [...bubble.querySelectorAll<HTMLElement>("[data-word]")];
    const typedWords = [...bubble.querySelectorAll<HTMLElement>("[data-typed]")];
    const bars = [...bubble.querySelectorAll<SVGPathElement>("[data-bar]")];
    let frame = 0;
    let elapsed = 0;
    let previousTime: number | null = null;
    let visibleCharacters = -1;
    let inView = false;
    let fontsReady = false;
    let disposed = false;
    let completed = false;
    let holding = false;
    let write: ((time: number) => void) | undefined;

    function draw(time: number) {
      const count = revealAt.filter(at => at <= time).length;
      if (count !== visibleCharacters) {
        let offset = 0;
        words.forEach((word, index) => {
          const text = wordTexts[index];
          const length = Math.max(0, Math.min(text.length, count - offset));
          const typed = text.slice(0, length);
          if (typedWords[index].textContent !== typed) typedWords[index].textContent = typed;
          word.dataset.visible = String(length > 0);
          word.dataset.active = String(count >= offset && count < offset + text.length + 1);
          offset += text.length + 1;
        });
        visibleCharacters = count;
      }
      bars.forEach((bar, index) => {
        bar.style.transform = `scaleY(${pulseScale(time - index * barDelay)})`;
      });
      const lastReveal = count > 0 ? revealAt[count - 1] : 0;
      const opacity = time >= speechEnd ? 1 : .45 + .55 * (1 + Math.cos((time - lastReveal) * Math.PI / 450)) / 2;
      bubble!.style.setProperty("--cursor-opacity", String(opacity));
    }

    function finish() {
      completed = true;
      cancelAnimationFrame(frame);
      frame = 0;
      illustration!.dataset.complete = "true";
      write?.(sceneEnd);
      draw(sceneEnd);
      bubble!.dataset.motion = "complete";
    }

    function tick(now: number) {
      frame = 0;
      if (disposed || completed) return;
      if (previousTime !== null) elapsed += now - previousTime;
      previousTime = now;
      write?.((elapsed % brushCycleDuration) * brushRate);
      const sceneTime = Math.min((elapsed % cycleDuration) * playbackRate, sceneEnd);
      const nextHolding = sceneTime >= sceneEnd;
      // Leave the finished text and signal untouched during the reading pause.
      if (!nextHolding || !holding) draw(sceneTime);
      if (nextHolding !== holding) {
        holding = nextHolding;
        bubble!.dataset.motion = holding ? "holding" : "running";
      }
      frame = requestAnimationFrame(tick);
    }

    function syncPlayback() {
      if (disposed || completed) return;
      if (motionPreference.matches) {
        finish();
        return;
      }
      if (inView && fontsReady && !document.hidden) {
        write ??= prepareHandwriting(illustration!, brushTiming);
        bubble!.dataset.motion = holding ? "holding" : "running";
        if (!frame) {
          previousTime = null;
          frame = requestAnimationFrame(tick);
        }
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        previousTime = null;
        bubble!.dataset.motion = "paused";
      }
    }

    if (motionPreference.matches) {
      finish();
      return;
    }
    bubble.dataset.motion = "paused";
    draw(0);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(bubble);
    motionPreference.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);

    Promise.all([document.fonts.load('500 24px "Inter"'), document.fonts.ready]).then(() => {
      fontsReady = true;
      syncPlayback();
    }).catch(() => {
      if (!disposed) finish();
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      motionPreference.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [desktop]);

  return (
    <>
      <div className={styles.artwork}>
        <DesktopHeroImage className={styles.person} src={`${assets}/person-cutout-v4.png`} width={683} height={455}
          alt="A person dictating while working on a MacBook" fetchPriority="high" />
        {desktop && <Handwriting src={`${assets}/illustration.svg`} ref={illustrationRef} />}
        <noscript><DesktopHeroImage className={styles.illustration} src={`${assets}/illustration.svg`} width={515.451} height={496.46} alt="" /></noscript>
        <DesktopHeroImage className={styles.laptopLine} src={`${assets}/laptop-line.svg`} width={224.001} height={129.001} alt="" aria-hidden="true" />
      </div>
      <div ref={bubbleRef} className={styles.bubble}>
        <p className="sr-only">{transcript}</p>
        <SensaySignal />
        <p className={styles.transcript} aria-hidden="true">
          {lines.map((line, row) => (
            <span className={styles.transcriptLine} key={row}>
              {line.map((word, column) => (
                <span key={column}>
                  <span className={styles.word} data-word data-visible="true" data-active={row === lines.length - 1 && column === line.length - 1}>
                    <span className={styles.wordMeasure}>{word}</span>
                    <span className={styles.typedWord}>
                      <span data-typed>{word}</span><span className={styles.cursor} />
                    </span>
                  </span>
                  {column < line.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>
    </>
  );
}
