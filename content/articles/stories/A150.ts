import type { StorySource } from "./types";

export const story150: StorySource = {
  id: "A150",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Recognition errors",
  headline: [
    "Did Whisper hear words",
    "that nobody said?"
  ],
  summary: "Whisper sometimes predicts plausible text with no matching speech. Replay the original around a suspicious line and compare the same recording with the pause removed. A misplaced timestamp, a misheard word and a sentence invented in silence need different edits.",
  cover: {
    type: "before-after",
    title: "A hypothetical caption under review",
    before: {
      label: "Draft to investigate",
      text: "Close the yellow umbrella.\nThanks for watching.\nLeave the handle dry.",
      highlight: "Thanks for watching."
    },
    after: {
      label: "After listening — only silence between the two instructions",
      text: "Close the yellow umbrella.\nLeave the handle dry."
    }
  },
  lead: "For a folding umbrella, “Thanks for watching” is a perfectly reasonable way to end a demonstration. It’s also a sentence you could imagine hearing so easily that you might forget to check whether anybody said it.",
  chapters: [
    {
      label: "The suspicion",
      title: "A sentence can fit too well",
      body: [
        {
          intro: "Whisper predicts a sequence of text using the audio and the language patterns it has learned.",
          link: "https://github.com/openai/whisper/blob/main/model-card.md",
          label: "OpenAI’s model card",
          outro: " describes a failure in which generated words have no spoken counterpart. A tidy closing line can look convincing in the middle of a quiet passage."
        },
        "In the illustration we planted the thank-you as a proofreading exercise. We wanted to know what a real run would do with the space between the two instructions."
      ]
    },
    {
      label: "Two takes",
      title: "We kept every spoken sound",
      body: [
        "We synthesized “Close the yellow umbrella” and “Leave the handle dry” as separate English clips. We joined them once directly and once with 55 seconds of digital silence in between. Both inputs were 16 kHz, mono, 16-bit PCM.",
        {
          intro: "We used",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2 with multilingual Tiny, English selected, CPU decoding and temperature fallback disabled. The model and the speech samples stayed the same."
        },
        "The short file returned one segment containing both instructions. The long version returned two. Neither produced the extra thank-you. But the second segment in the long version started at 30 seconds. We had put the second clip at about 56.37 seconds. A listener jumping to the timestamp would hear more than 26 seconds of silence."
      ]
    },
    {
      label: "The edit",
      title: "Look beyond the marked interval",
      body: [
        "Listen from the last word you trust to the next word you trust. If “handle” sounds like “candle” and speech is present, correct the word. If the whole instruction is audible later, move its time. If you can find no speech supporting the extra line, remove it from the reviewed copy. Mark an uncertain passage for review.",
        "Trimming silence on a duplicate can help investigate a line. It also changes the clock. Preserve the original for final timing. Our two files show why an apparently empty interval alone is weak evidence for deleting words."
      ]
    }
  ],
  cta: [
    "Follow the",
    "second sentence.",
    "When a cue starts in silence, play through to the next spoken phrase. Would you keep the words and change the time?"
  ],
  related: [
    "A286",
    "A151"
  ]
};
