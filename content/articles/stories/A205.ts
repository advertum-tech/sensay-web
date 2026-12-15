import type { StorySource } from "./types";

export const story205: StorySource = {
  id: "A205",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Podcast scripts",
  headline: [
    "Dictate a podcast script",
    "you can read aloud"
  ],
  summary: "Speak the opening, story and ending into an editable draft before recording the episode. Add silent pause cues by hand. Read the script at performance pace and shorten any line you have to rush to reach a cue.",
  cover: {
    type: "anatomy",
    title: "A tiny episode about a bell",
    labels: [
      "Opening",
      "Story",
      "Ending"
    ],
    examples: [
      {
        label: "First reading",
        parts: [
          "Why did the shop bell ring at midnight? [pause]",
          "I waited outside. [beat] A cat pushed through the flap with a key ring on its collar.",
          "I took the bell off the door. [pause] At midnight, the ringing started again."
        ]
      }
    ]
  },
  lead: "Try reading “At midnight, the ringing started again” as soon as you mention taking the bell down. Now wait a breath. The listener gets just enough time to think the mystery is solved.",
  chapters: [
    {
      label: "The draft",
      title: "Tell the story before marking the pauses",
      body: [
        {
          intro: "Make three headings in a note. With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", click under Opening, hold the recording shortcut, ask the question and release. Wait for the text. Do the same for the story and ending. You’re writing an episode you’ll record later."
        },
        "Add [pause] where a listener needs time to picture something and [beat] for a shorter hesitation. Those are stage directions for this script. Skip the bracketed words while reading.",
        {
          label: "Practice script, edited by hand",
          template: "Why did the shop bell ring at midnight? [pause]\n\nI waited outside. [beat] A cat pushed through the flap with a key ring on its collar.\n\nI took the bell off the door. [pause] At midnight, the ringing started again."
        }
      ]
    },
    {
      label: "The rehearsal",
      title: "Give the cat a little more time",
      body: [
        "Read the script aloud with dictation off. If the middle sentence makes you rush, split it. “A cat pushed through the flap. A ring of keys swung from its collar.” Keep the final pause where it is for the next reading.",
        "Try both versions with the page at your normal recording distance. Choose the one you can read without losing the key ring. That’s the sound the listener needs to remember when the bell comes down."
      ]
    }
  ],
  cta: [
    "Skip the",
    "last pause.",
    "Read the ending once without the cue and once with it. Keep the version that gives the listener time to expect silence."
  ],
  related: [
    "A206",
    "A204"
  ]
};
