import { useId, type Ref } from "react";
import styles from "../DesktopHero.module.css";

// Centerlines in illustration.svg coordinates, in spoken order. Each M lifts the brush.
// The mask reveals the original textured letters, including their gaps and rough edges.
const guides = [
  // — Hey!
  ["M102 203 L120 181"],
  [
    "M112 163 Q126 170 139 185 M119 153 L146 173 M122 171 L134 158",
    "M140 138 L130 147 L156 163 L169 151 M141 155 L152 147",
    "M145 133 Q155 139 167 139 M153 121 L175 152",
  ],
  // How's it going?
  [
    "M174 118 L191 138 M185 112 L199 132 M180 128 L189 124",
    "M202 105 C187 104 200 124 206 124 C216 124 205 104 202 105",
    "M209 100 L219 118 L217 96 L230 118 L226 97",
    "M231 94 L233 98",
    "M249 104 C249 83 234 95 240 104 Q251 112 247 119 Q242 128 237 111",
  ],
  ["M271 97 L262 123", "M275 104 L290 107 M282 106 L275 124"],
  [
    "M313 127 C316 112 302 112 296 125 Q288 140 301 138 Q309 138 306 132 L302 131",
    "M322 128 C317 121 304 147 312 149 C319 155 331 127 322 128",
    "M333 136 L321 153",
    "M327 159 L344 142 L333 162 L350 149",
    "M357 162 C352 151 330 173 344 174 Q351 176 351 166 L345 165",
  ],
  // With Sensay
  [
    "M93 257 L118 266 L97 246 L130 256 L95 233",
    "M116 233 L136 248",
    "M121 228 L131 215 M126 221 L144 239",
    "M135 212 L150 231 M141 203 L158 226 M142 221 L150 214",
  ],
  [
    "M175 189 C170 181 152 193 161 198 C166 202 184 192 183 200 Q181 205 168 209",
    "M182 171 L177 177 L189 195 L196 191 M183 187 L188 181",
    "M201 189 L191 163 L209 187 L202 160",
    "M220 157 C215 146 205 156 212 162 C216 165 222 160 223 171 Q224 187 214 171",
    "M230 176 L232 152 L243 173 M231 163 L239 161",
    "M242 147 L253 162 L259 145 M255 160 L253 180",
  ],
  // Everything wraps to the next line after the Y.
  [
    "M284 159 L276 160 L276 183 L287 181 M275 171 L286 169",
    "M295 159 L298 186 L310 164",
    "M329 175 L319 174 L308 191 L316 193 M314 182 L323 184",
    "M322 199 Q328 181 337 188 Q346 194 325 196 M330 196 L329 205",
    "M342 193 L345 202 L353 198 M346 202 L335 207",
    "M156 241 L159 243 M134 283 L156 251 M144 267 L167 279",
    "M162 249 L177 264 M173 239 L189 258 M169 257 L180 249",
    "M184 230 L196 248",
    "M207 243 L194 222 L220 232 L206 211",
    "M235 202 C226 190 212 217 230 227 Q242 229 238 213 L232 216 M242 211 L247 225",
  ],
  // Just works fast
  [
    "M262 208 L281 206 M279 207 L280 224 Q279 234 267 222",
    "M288 210 L288 226 Q289 237 302 210 L298 234",
    "M321 218 C312 203 300 216 309 221 Q325 226 317 234 Q313 239 307 230",
    "M324 222 L340 228 M332 225 L326 238",
  ],
  [
    "M136 334 L163 347 L147 315 L178 330 L154 298",
    "M170 290 C161 297 186 322 194 312 Q198 309 179 293 Q174 289 170 290",
    "M201 305 Q183 275 195 272 C207 270 207 291 193 289 M197 287 L215 299",
    "M209 263 L218 293 M223 257 L215 276 L229 285",
    "M253 259 C249 252 224 256 232 264 C237 270 250 264 256 273 C261 280 240 277 231 271",
  ],
  [
    "M279 247 L272 247 L274 266 M271 254 L280 255",
    "M286 266 Q287 223 301 266 M287 262 L300 258",
    "M314 251 C310 244 299 257 311 258 Q322 259 313 265 L306 264",
    "M319 256 L334 259 M328 257 L322 269",
  ],
  // Simple and effortless!
  [
    "M194 355 C190 348 177 366 193 370 Q199 371 202 363 C209 352 223 378 199 379",
    "M193 346 L222 359",
    "M224 350 L203 337 L221 338 L216 322 L237 341",
    "M244 332 Q219 307 232 306 Q245 303 236 319",
    "M242 294 L251 323 L264 320",
    "M276 291 L258 297 L267 314 L282 307 M262 306 L273 300",
  ],
  [
    "M295 300 L299 282 L307 304 M293 292 L305 291",
    "M311 296 L311 278 L318 299 L321 279",
    "M326 280 L326 301 C338 302 338 280 326 280",
  ],
  [
    "M255 360 L251 371 L274 378 L279 368 M264 375 L266 363",
    "M269 344 L259 354 L288 364 M271 359 L277 348",
    "M287 327 L273 335 L297 353 M283 342 L293 335",
    "M296 321 Q287 324 302 342 C315 356 313 317 296 321",
    "M318 336 L316 316 C328 308 330 325 318 325 M320 325 L327 337",
    "M329 318 L345 320 M337 319 L334 336",
    "M300 371 L309 382 L319 378",
    "M320 356 L311 365 L322 376 L328 370 M316 370 L321 364",
    "M332 349 C321 345 315 359 331 359 Q347 368 329 368",
    "M350 346 C336 341 334 355 348 353 Q359 361 343 361",
  ],
];

// The empty silhouette is the "bubble kontur" path from the same artwork.
const silhouette = "M416.943 368.284C415.945 366.857 400.864 367.021 384.204 352.151C347.225 319.148 362.288 272.505 376.898 232.225C385.131 209.529 386.876 181.634 372.684 151.245C359.59 123.205 340.558 100.507 312.576 84.9237C259.093 55.1389 204.599 50.1377 145.533 84.9238C113.686 103.68 90.7807 132.026 79.5226 167.043C69.2466 199.006 63.0494 232.454 72.0143 265.515C88.8541 327.617 126.022 375.308 192.137 398.156C224.418 409.312 331.284 425.918 416.943 368.284Z";

// The tufts part under pressure. The outer hairs lag behind the center of the brush.
// All timings are in the same units as the dictation clock.
const bristles = [
  { offset: -4.1, width: .75, delay: 32 },
  { offset: -2.6, width: 1.15, delay: 9 },
  { offset: -1, width: 1.45, delay: 21 },
  { offset: .65, width: 1.2, delay: 0 },
  { offset: 2.25, width: .8, delay: 38 },
  { offset: 3.8, width: 1, delay: 16 },
];
const trailDuration = 1.5 * Math.max(...bristles.map(hair => hair.delay));
const settleDuration = 100;

export default function Handwriting({ src, ref }: { src: string; ref: Ref<SVGSVGElement> }) {
  const id = useId();
  return (
    <svg ref={ref} className={styles.illustration} viewBox="0 0 515.451 496.46" aria-hidden="true">
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="515.451" height="496.46"
          fill="none" stroke="white" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round">
          {guides.map((word, i) => (
            <g key={i}>
              {word.join(" ").split(/ (?=M)/).map((stroke, j) => (
                <path key={j} d={stroke} opacity="0" />
              ))}
            </g>
          ))}
          {bristles.map(({ offset, width }) => (
            <path key={offset} strokeWidth={width} />
          ))}
        </mask>
      </defs>
      <path d={silhouette} fill="#A29A91" />
      <image href={src} width="515.451" height="496.46" mask={`url(#${id})`} />
    </svg>
  );
}

// Sample the guides once. A change of direction costs more time than an equal
// distance on a straight line. The bristles fan out perpendicular to the stroke.
function traceStroke(path: SVGPathElement) {
  const length = path.getTotalLength();
  const steps = Math.max(3, Math.ceil(length / 2));
  const points = Array.from({ length: steps + 1 }, (_, i) => path.getPointAtLength(length * i / steps));
  let weight = 0;
  const samples = points.map((point, i) => {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(steps, i + 1)];
    const dx = next.x - prev.x;
    const dy = next.y - prev.y;
    const span = Math.hypot(dx, dy) || 1;
    const travel = Math.hypot(point.x - prev.x, point.y - prev.y);
    const bend = Math.max(0, travel + Math.hypot(next.x - point.x, next.y - point.y) - span);
    weight += travel + 3 * bend;
    const position = i / steps;
    const pressure = .22 + .78 * (4 * position * (1 - position)) ** .75;
    const hairs = bristles.map(({ offset }) => {
      const spread = offset * pressure / span;
      const x = point.x - dy * spread;
      const y = point.y + dx * spread;
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    });
    return { weight, hairs };
  });
  return { path, samples, weight, first: points[0], last: points[steps] };
}

export function prepareHandwriting(illustration: SVGSVGElement, timing: { start: number; end: number }[]) {
  const tips = illustration.querySelectorAll<SVGPathElement>("mask > path");
  const strokes = Array.from(illustration.querySelectorAll("mask g")).flatMap((word, i) => {
    const { start, end } = timing[i];
    const traces = Array.from(word.querySelectorAll("path"), traceStroke);
    // Allow time to lift the brush, especially when crossing to another line.
    const lifts = traces.map(({ last }, j) => {
      const next = traces[j + 1]?.first;
      return next ? Math.min(20, 3 + .18 * Math.hypot(next.x - last.x, next.y - last.y)) : 0;
    });
    const total = traces.reduce((sum, trace, j) => sum + trace.weight + lifts[j], 0);
    // Use part of the gap to slow the hand without moving the next word.
    const gap = (timing[i + 1]?.start ?? end) - end;
    const pace = (end - start + gap * .6) / total;
    let at = start;
    return traces.map(({ path, samples, weight }, j) => {
      const from = at;
      const to = from + weight * pace;
      at = to + lifts[j] * pace;
      return { path, samples, weight, from, to };
    });
  });
  let firstWet = 0;
  let previous = 0;

  return (time: number) => {
    if (time < previous) {
      for (const { path } of strokes) path.style.opacity = "0";
      firstWet = 0;
    }
    previous = time;
    if (firstWet === strokes.length) return;
    const trails = bristles.map(() => "");
    for (let i = firstWet; i < strokes.length; i++) {
      const { path, samples, weight, from, to } = strokes[i];
      if (time < from) break;
      // Let the individual trails merge into the original letter after the tip passes.
      const fill = Math.max(0, Math.min(1, (time - to - trailDuration) / settleDuration));
      path.style.opacity = String(fill);
      if (fill === 1) {
        firstWet++;
        continue;
      }
      bristles.forEach(({ delay }, j) => {
        // The leading hair lifts at "to". The others flex and follow through.
        const reach = weight * (time - from - delay) / (to - from + delay * .5);
        for (const sample of samples) {
          if (sample.weight > reach) break;
          trails[j] += sample.hairs[j];
        }
      });
    }
    tips.forEach((tip, j) => tip.setAttribute("d", trails[j]));
  };
}
