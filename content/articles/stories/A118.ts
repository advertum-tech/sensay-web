import type { StorySource } from "./types";

export const story118: StorySource = {
  id: "A118",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Choosing an input",
  headline: [
    "Laptop mic or headset",
    "for dictation?"
  ],
  summary: "Compare the same sentence on both microphones in the positions you actually use. Choose the one that keeps the words clear with the least effort. Comfort matters when the transcripts are equally usable.",
  cover: {
    type: "comparison",
    title: "A trial at your desk",
    criterion: "Check",
    options: [
      {
        label: "Laptop mic"
      },
      {
        label: "Headset mic"
      }
    ],
    rows: [
      {
        label: "Facing forward",
        values: [
          "Read a shelf code at your normal screen distance.",
          "Repeat it with the boom in its normal position."
        ]
      },
      {
        label: "Turning away",
        values: [
          "Repeat the same code facing the shelf. Keep the laptop still.",
          "Repeat the same code facing the shelf with the headset on."
        ]
      },
      {
        label: "Decision",
        values: [
          "Count corrections and note any need to lean in.",
          "Count corrections and note any discomfort."
        ]
      }
    ]
  },
  lead: "You’re cataloging prints. Half your time is spent looking at a shelf to the left of your screen. A microphone that works beautifully while you stare at the cursor gets only half an audition.",
  chapters: [
    {
      label: "Four takes",
      title: "Keep one line constant",
      body: [
        "Use “Shelf B, print fourteen, blue border.” Mark a spot for the chair. Check each input by name in your system and dictation tool. For each device, take one pass facing forward and one facing the shelf. Keep your voice and the room as similar as possible.",
        "Save each result with the device and position. Count edits to the shelf letter, number and color. Count “14” as correct if either spelling works for your catalog."
      ]
    },
    {
      label: "A choice",
      title: "Listen to the losing take",
      body: [
        "If the laptop loses “blue” when you turn, repeat the pair in reverse order. A boom that moves with you can keep a steadier mouth-to-mic distance. If the headset also misses the color, listen to short recordings on both inputs and confirm you actually switched mics.",
        "For a day spent facing the screen, give the forward results more weight. If they tie, try wearing the headset for a normal work interval. Taking it off every five minutes is useful evidence too."
      ]
    }
  ],
  cta: [
    "Move the",
    "shelf.",
    "Look to the right instead. Check whether the same mic still wins before rearranging your desk."
  ],
  related: [
    "A131",
    "A122"
  ]
};
