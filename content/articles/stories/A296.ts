import type { StorySource } from "./types";

export const story296: StorySource = {
  id: "A296",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Difficult audio",
  headline: [
    "Transcribe a noisy passage",
    "without guessing the missing word"
  ],
  summary: "Compare the same short passage in the original and a processed copy. If you still can’t distinguish the word, mark it as unclear with a timestamp. Preserve the surrounding words you can verify.",
  cover: {
    type: "before-after",
    title: "A pickup time under a fan",
    before: {
      label: "Guessed time",
      text: "03:16 The van leaves at five from the west gate.",
      highlight: "five"
    },
    after: {
      label: "Checked copy",
      text: "03:16 The van leaves at [unclear 03:18] from the west gate.",
      highlight: "[unclear 03:18]"
    }
  },
  lead: "You listen once and hear “five”. A colleague hears “nine”. Once you’ve read both possibilities it’s remarkably easy to hear either one on demand.",
  chapters: [
    {
      label: "The comparison",
      title: "Give the disputed sound some room",
      body: [
        "Keep an unmodified copy. Select a passage with a few seconds on either side of the time and note where it starts. Listen before looking at the automatic text. Ask another authorized listener to write down what they hear without giving them the two options.",
        {
          intro: "For a steady fan, try",
          link: "https://manual.audacityteam.org/man/noise_reduction.html",
          label: "Noise Reduction in Audacity",
          outro: " on a copy. Take a noise profile from a section with only the fan. Select the passage, preview a modest reduction and listen to the residue, the sound the effect would remove. If you hear recognizable parts of speech there, back off the setting or discard the edit."
        }
      ]
    },
    {
      label: "The transcript",
      title: "Keep the part you know",
      body: [
        "Go back and forth at similar playback volumes. If the processed version sounds cleaner but the number changes with the setting, the change hasn’t settled the question. Keep “west gate” and the time marker. A second recording might resolve it.",
        "For an actual pickup, ask the organizer to confirm the departure separately. Record that confirmation as a later note so it never becomes a quotation from the noisy recording."
      ]
    }
  ],
  cta: [
    "Test the",
    "other words.",
    "Listen for “west gate” in both versions. If the edit removes the end of “west”, keep the original for that phrase."
  ],
  related: [
    "A278",
    "A295"
  ]
};
