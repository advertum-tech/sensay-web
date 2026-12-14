import type { ArchitectureData, FlowData } from "./types";
import f from "./figures.module.css";

type SymbolName = ArchitectureData["from"]["icon"] | FlowData["steps"][number]["icon"];

// The drawings have no embedded text. Captions and instructions remain selectable.
export function Drawing({ icon }: { icon: SymbolName }) {
  const coral = "var(--coral)";
  const ink = "currentColor";
  return (
    <svg aria-hidden="true" className={f.drawing} viewBox="0 0 160 112" fill="none"
      stroke={ink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      {icon === "field" && <>
        <rect x="14" y="24" width="132" height="62" rx="8" />
        <path d="M22 30h116M22 80h116" strokeDasharray="1 4" strokeWidth="1" opacity=".5" />
        <path d="M39 39v32m-6-32h12M33 71h12" stroke={coral} strokeWidth="4" />
        <path d="M54 55h53" strokeDasharray="3 5" opacity=".4" />
        <path d="m93 61 5 41 10-12 11 15 7-5-11-15 16-5Z" fill="var(--white)" />
      </>}
      {icon === "key" && <>
        <path d="M33 48q1-9 10-9h74q9 0 10 9l8 34q1 10-9 10H34q-10 0-9-10Z" fill="var(--lilac)" />
        {Array.from({ length: 19 }, (_, i) =>
          <path key={i} d={`M${34 + 5 * i} 80l4 10`} strokeWidth="1" opacity=".65" />)}
        <rect x="34" y="38" width="92" height="40" rx="8" fill="var(--white)" />
        <path d="M55 56v6h50v-6" />
        <path d="M80 5v23m-9-9 9 9 9-9" strokeWidth="3" stroke={coral} />
        <path d="M16 62v18m128-18v18" strokeDasharray="1 5" />
      </>}
      {icon === "voice" && <>
        <path d="M6 56h148" strokeWidth="1" strokeDasharray="2 4" />
        {[6, 14, 33, 54, 25, 16, 44, 80, 52, 29, 65, 92, 48, 23, 38, 58, 31, 12, 6].map((h, i) =>
          <path key={i} d={`M${8 + i * 8} ${56 - h / 2}v${h}`} strokeWidth="4" stroke={i > 5 && i < 13 ? coral : ink} />)}
      </>}
      {icon === "text" && <>
        <rect x="14" y="20" width="132" height="72" rx="6" />
        <path d="M30 40h29m8 0h24m8 0h27M30 55h62M30 70h12m8 0h23" strokeWidth="3" />
        <circle cx="120" cy="79" r="22" fill="var(--sage)" />
        <path d="m110 79 7 7 13-15" strokeWidth="3.5" />
      </>}
      {icon === "desktop" && <>
        <path d="M27 81V20q0-7 7-7h92q7 0 7 7v61M9 85h142l-7 9H16Z" />
        <path d="M36 22h88v51H36zM68 85l2 3h20l2-3" strokeWidth="1.5" />
        {[6, 14, 31, 18, 8, 24, 38, 12, 6].map((h, i) =>
          <path key={i} d={`M${52 + i * 7} ${48 - h / 2}v${h}`} strokeWidth="4" stroke="var(--sage)" />)}
      </>}
      {icon === "server" && <>
        {[0, 1, 2].map(n => (
          <g key={n} transform={`translate(0 ${n * 25})`}>
            <rect x="24" y="25" width="112" height="20" rx="4" />
            <path d="M36 32v6m6-6v6m6-6v6m6-6v6m6-6v6" strokeWidth="1.5" />
            <circle cx="120" cy="35" r="3" fill="var(--sage)" stroke="none" />
            <circle cx="108" cy="35" r="3" fill="var(--sage)" stroke="none" />
          </g>
        ))}
        <path d="m25 27 12-15h86l12 15M36 95v4h12v-4m64 0v4h12v-4" />
      </>}
    </svg>
  );
}

export function Gesture({ gesture }: { gesture: "hold" | "toggle" }) {
  return (
    <svg aria-hidden="true" className={f.gesture} viewBox="0 0 210 44" preserveAspectRatio="none" fill="none">
      <path d="M0 37H210" stroke="currentColor" opacity=".35" strokeDasharray="2 4" />
      <path d={gesture === "hold" ? "M0 37H24V7H186V37H210" : "M0 37H24V7H38V37H172V7H186V37H210"}
        stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      <path d={gesture === "hold" ? "M25 9H185V36H25Z" : "M25 9H37V36H25ZM173 9H185V36H173Z"}
        fill="var(--coral)" opacity=".8" />
    </svg>
  );
}
