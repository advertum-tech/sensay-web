import type { StorySource } from "./types";

// Values read from the six top tiles of public/blog/latency.jpg (M06).
const [p50, p95, p99] = [250, 475, 495];
const requests = [p50, p95, p99].map((milliseconds, i) => ({
  metric: "Request", percentile: ["P50", "P95", "P99"][i], milliseconds,
}));
const stages = [
  { metric: "Queue wait", percentile: "P95", milliseconds: 47.5 },
  { metric: "Decode", percentile: "P95", milliseconds: 97.5 },
  { metric: "Chunk inference", percentile: "P95", milliseconds: 242.5 },
];

export const latency: StorySource = {
  id: "A420",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "Inside Sensay",
  headline: ["Where the", "milliseconds go"],
  summary: `One Sensay dashboard snapshot shows a median request time of ${p50} ms. To measure the wait for text, we’d also need to know when you released the key and when the words appeared.`,
  dataset: {
    title: "Sensay speech server timings, snapshot M06",
    scope: "Six dashboard readings in milliseconds. The screenshot gives no sample count or exact aggregation window. These are server percentiles, not timings for individual recordings.",
    rows: [...requests, ...stages],
  },
  cover: {
    type: "data-chart", title: "Speech recognition request time", unit: "ms",
    points: requests.map(row => ({ label: row.percentile, value: row.milliseconds })),
    source: "Sensay · Server monitoring snapshot M06",
    scope: "Each bar describes the same server metric. The chart covers only the request time recorded by the service.",
  },
  lead: "You lift your finger. The cursor blinks. By the time the words arrive, how much of that pause could our server actually see?",
  chapters: [
    {
      label: "Two clocks",
      title: "When would you start the stopwatch?",
      body: [
        "For a person dictating a reply, one useful measurement starts at key release and ends when the words appear in the draft. You could measure it by filming the keyboard and the screen together. It includes everything you had to wait for, right down to the editor accepting the text.",
        "Our dashboard shows a narrower measurement called Request. Your laptop also has work to do. It prepares the recording, sends it over the network, receives a reply and inserts the words. The screenshot doesn’t tell us exactly where the server timer starts and stops, or how much time you spent waiting at the keyboard.",
        { image: "/blog/latency.jpg", alt: "The Sensay monitoring panel with request and stage timings above six time-series plots.", caption: "The original snapshot. The first three tiles measure requests. The last three look at stages of the work. Open the dashboard image for a closer look." },
      ],
    },
    {
      label: "Three bars",
      title: "Read the bars from top to bottom",
      body: [
        `Imagine lining up the measured requests from quickest to slowest. The middle of the line is at about ${p50} ms. The 95th percentile is ${p95} ms, which means roughly 95% of requests finished within that time. The 99th percentile is ${p99} ms. A slower request can still sit beyond the last bar.`,
        `We copied the six readings from the top of the panel. Only the first three describe the same request metric. Dividing P95 by the median gives ${p95} ÷ ${p50} = ${(p95 / p50).toFixed(2)}. That’s nearly twice the median in this snapshot. Without a sample count or a precise time window, we can’t say whether a typical day looks like this.`,
        { intro: "For more on reading the slow end of a distribution, see", label: "Google’s guide to service level objectives", link: "https://sre.google/sre-book/service-level-objectives/" },
      ],
    },
    {
      label: "The stages",
      title: "Why the three numbers don’t add up to P95",
      body: [
        { figure: {
          type: "flowchart", title: "Three separate P95 readings in dashboard order",
          steps: [
            { label: stages[0].metric, detail: stages[0].milliseconds + " ms" },
            { label: stages[1].metric, detail: stages[1].milliseconds + " ms" },
            { label: stages[2].metric, detail: stages[2].milliseconds + " ms" },
          ],
        } },
        "The labels on the right describe a wait in the queue, a step called Decode and model inference on a chunk of audio. The panel gives each its own P95. It doesn’t tell us exactly which operations the Decode timer includes.",
        "Imagine a two-word reply waiting behind a long queue. An hour later, a much longer recording arrives at a quiet moment and goes straight through. One might have a long queue wait, the other a long processing time. Each column can put a different request near the slow end of the line.",
        "A chunk can also cover just part of a recording. Adding the three P95 values can’t tell us the P95 of a whole request or how much time is unaccounted for.",
        { intro: "The distinction between individual observations and aggregated percentiles is covered in", label: "Prometheus’s guide to histograms and summaries", link: "https://prometheus.io/docs/practices/histograms/" },
      ],
    },
    {
      label: "Back at the desk",
      title: "Follow one sentence all the way through",
      body: [
        "To investigate a particular pause, we’d want the key release, the request, its matching response and the moment the editor displayed the words, all tied to the same attempt. We’d also want the length of the clip and the load at the time.",
        { intro: "There’s one useful check you can do at your desk. If", storyId: "A139", label: "your words show up in History but the draft stays empty", outro: ", the transcript has already made it back to the laptop. The next place to look is the handoff to the editor." },
      ],
    },
  ],
  cta: ["Try it", "at your desk.", "Dictate one sentence in a blank note. Watch what happens between releasing the key and seeing the first word."],
  related: ["A354", "A363"],
};
