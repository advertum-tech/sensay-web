"use client";

import { useState } from "react";
import type { AnatomyData } from "./types";
import f from "./figures.module.css";

// Each pair of endpoints describes the sweep of one crest in an illustrative sound wave.
type Crest = [number, number, number, number];

function ribbon(crests: Crest[]) {
  return Array.from({ length: 26 }, (_, line) => {
    const t = line / 25;
    let x = 0, y = 0, path = "M0 0";
    for (const [x0, y0, x1, y1] of [...crests, [300, 0, 300, 0]]) {
      const nextX = x0 + t * (x1 - x0);
      const nextY = y0 + t * (y1 - y0);
      const middle = Math.round((x + nextX) / 2);
      path += `C${middle} ${y} ${middle} ${Math.round(nextY)} ${Math.round(nextX)} ${Math.round(nextY)}`;
      x = nextX;
      y = Math.round(nextY);
    }
    return path;
  }).join(" ");
}

const waves = [
  ribbon([[52, -30, 82, 45], [121, 71, 159, -86], [211, -49, 221, 56], [262, 14, 267, -16]]),
  ribbon([[42, 16, 57, -22], [83, -44, 119, 68], [157, 89, 190, -86], [237, -62, 241, 53], [273, 15, 275, -12]]),
  ribbon([[60, -57, 78, 42], [126, 74, 155, -74], [202, -38, 229, 43], [254, 17, 271, -12]]),
];
const ticks = Array.from({ length: 61 }, (_, i) => `M${i * 5} 0v${i % 5 ? 3 : 7}`).join(" ");

export type Selection = { selected: number; setSelected: (index: number) => void };

export function Anatomy({ data, selection }: { data: AnatomyData; selection?: Selection }) {
  const [index, setIndex] = useState(0);
  const selected = selection?.selected ?? index;
  const setSelected = selection?.setSelected ?? setIndex;
  return (
    <>
      {data.examples.length > 1 && <div className={f.options} role="group" aria-label="Choose an example">
        {data.examples.map(({ label }, i) => (
          <button key={label} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}>
            {label}
          </button>
        ))}
      </div>}
      <div className={f.score} aria-hidden="true">
        {waves.map((wave, i) => (
          <svg key={data.labels[i]} viewBox="0 -100 300 200" preserveAspectRatio="none" fill="none" stroke="currentColor">
            <path d="M0 0H300" opacity=".55" />
            <path d={wave} strokeWidth="1.15" />
            <path d={ticks} transform="translate(0 90)" opacity=".55" />
          </svg>
        ))}
      </div>
      <dl className={f.key} aria-live="polite" aria-atomic="true">
        {data.labels.map((part, i) => (
          <div key={part}>
            <dt className={f.label}>{part}</dt>
            <dd>{data.examples[selected].parts[i]}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
