import { ImageResponse } from "next/og";
import { en } from "@/app/locales/en";
import { preview } from "./content";
import { CoverArt, coverColor } from "./CoverArt";
import { imageSize } from "./seo";
import type { Story } from "./stories";

const ink = "#25251f";
const coral = "#ff4122";

function Voice({ color, width }: { color: string; width: number }) {
  const bars = [14, 38, 25, 52, 29, 42, 14];
  return <svg width={width} height={width} viewBox="0 0 66 66">
    {bars.map((height, i) => <path key={i} d={`M${6 + i * 9} ${33 - height / 2}v${height}`}
      stroke={color} strokeWidth="7" strokeLinecap="round" />)}
  </svg>;
}

export function socialCard(story?: Story) {
  const lines = story?.headline ?? ["Guides", "& Stories"];
  const fontSize = story ? Math.min(78, Math.round(1120 / Math.max(...lines.map(line => line.length)))) : 114;
  const topic = story?.topic ?? "The Sensay Journal";
  return new ImageResponse(
    <div style={{ display: "flex", ...imageSize, background: "#f6f2e9", color: ink }}>
      <div style={{ width: 652, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "50px 52px" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 36, letterSpacing: "-1.5px", gap: 12 }}>
          <Voice width={48} color={coral} /> Sensay
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 21, letterSpacing: 2, marginBottom: 26 }}>
            <div style={{ background: coral, width: 11, height: 11, borderRadius: 6, marginRight: 13 }} />
            {topic.toUpperCase()}
          </div>
          {lines.map((text, i) => <div key={i} style={{
            display: "flex", fontSize, letterSpacing: "-0.055em", lineHeight: 1.08,
            color: i ? "#a62e17" : ink,
          }}>{text}</div>)}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #bbb7ac", paddingTop: 16, fontSize: 21 }}>
          <span>{new URL(en.metadata.url).hostname}</span>
          <span>{story ? "Guides & Stories" : "Voice dictation"}</span>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 548,
        overflow: "hidden", background: story ? coverColor(story.cover) : "#30392e" }}>
        {story ? <CoverArt id={story.id} data={story.cover} width={616} /> : <Voice width={376} color="#e5e8b1" />}
      </div>
    </div>,
    {
      ...imageSize,
      headers: preview ? { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "private, no-store" } : undefined,
    },
  );
}
