import type { StorySource } from "./types";

export const story294: StorySource = {
  id: "A294",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Timed translations",
  headline: [
    "Translate a transcript",
    "and keep the timestamps"
  ],
  summary: "Duplicate the timed file and translate the spoken lines while preserving the cue boundaries and identifiers. Compare each time range with the original. Play the longer lines at normal speed and shorten the wording where meaning allows.",
  cover: {
    type: "before-after",
    title: "One WebVTT cue in two languages",
    before: {
      label: "Original cue",
      text: "door-7\n00:00:12.000 --> 00:00:14.500\nUse the side door."
    },
    after: {
      label: "Spanish cue",
      text: "door-7\n00:00:12.000 --> 00:00:14.500\nUsa la puerta lateral."
    }
  },
  lead: "At 14.5 seconds the guide points to a different door. Letting the Spanish caption hang on for another second would put a perfectly good translation under the wrong picture.",
  chapters: [
    {
      label: "The file",
      title: "Protect the parts that set the clock",
      body: [
        {
          intro: "Start with a checked transcript that already has times. Plain paragraphs need timing before you can preserve it. For",
          link: "https://www.w3.org/TR/webvtt/",
          label: "WebVTT",
          outro: ", keep the header, cue identifiers where present, timing lines, settings and blank separators. The example above shows a single cue from a file."
        },
        "Give a translator the neighboring lines and a stable identifier for each line. If you use an automatic tool, ask for the translated text by identifier. Put it back into a copy of the original structure.",
        {
          label: "Two cues for a playback check",
          template: "WEBVTT\n\ndoor-7\n00:00:12.000 --> 00:00:14.500\nUsa la puerta lateral.\n\ndoor-8\n00:00:14.500 --> 00:00:16.500\nEspera aquí."
        }
      ]
    },
    {
      label: "The picture",
      title: "Watch the change of door",
      body: [
        "Compare the number and order of cues. Match both endpoints for every identifier, then load the file in the intended player. Check the change at 14.5 seconds. If the picture contains a sign, check the sign separately from the spoken line.",
        "A longer translation may need a shorter natural equivalent. If you can’t preserve meaning in the available time, flag that cue for a timing review. Extending it without checking the next cue could put both on screen at once."
      ]
    }
  ],
  cta: [
    "Test the",
    "boundary.",
    "Pause at 14.4 seconds and again at 14.6. The first check should show the side-door instruction and the second should show “Espera aquí.”"
  ],
  related: [
    "A284",
    "A383"
  ]
};
