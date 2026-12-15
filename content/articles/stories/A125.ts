import type { StorySource } from "./types";

export const story125: StorySource = {
  id: "A125",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Recording quality",
  headline: [
    "Why speaking louder",
    "can make dictation worse"
  ],
  summary: "A loud voice can overload the recording input and distort the signal. Listen to the recording before blaming recognition. If loud syllables break up, lower the input gain and compare another take at a comfortable voice level.",
  cover: {
    type: "flowchart",
    title: "Could the input be clipping?",
    steps: [
      {
        label: "Overload",
        detail: "Loud peaks exceed what the input can capture."
      },
      {
        label: "Distortion",
        detail: "Listen for rough or broken syllables in the recording."
      },
      {
        label: "Control",
        detail: "Reduce recording gain and repeat at the same comfortable volume."
      }
    ]
  },
  lead: "In a list of theater cues, the quiet words come through beautifully. Each emphatic “BLACKOUT” sounds ragged on playback. Capital letters in this example mark emphasis. What matters for this test is the sound.",
  chapters: [
    {
      label: "A clue in the audio",
      title: "Listen before looking at spelling",
      body: [
        "Choose the same microphone in your recorder and dictation tool. Record “Lights down, blackout, curtain up” in a recorder at a comfortable level. Give “blackout” your usual emphasis without shouting. Play the clip back quietly. If it sounds harsh, lower playback volume and replay the same file to check whether the speakers are struggling.",
        {
          intro: "Persistent roughness on peaks can indicate clipping. If your recorder shows a waveform, flattened peaks against the limits are another clue. The",
          link: "https://manual.audacityteam.org/man/faq_recording_troubleshooting.html",
          label: "Audacity recording guide",
          outro: " describes what to look for."
        }
      ]
    },
    {
      label: "A second take",
      title: "Change the input for the next recording",
      body: [
        {
          intro: "Note your gain setting and reduce it a little. On a Mac, check",
          link: "https://support.apple.com/en-gb/guide/mac-help/mchlp2567/mac",
          label: "Sound input volume",
          outro: " if the selected device supports adjustment. Keep the same mic position and emphasis. Make a new recording and compare the loud word and the quieter ending at the same playback volume."
        },
        "If the new take sounds cleaner, try dictation with that setting. If both recordings sound clean yet the cue is wrong, compare the exact text. A vocabulary error can survive a perfectly clear take."
      ]
    }
  ],
  cta: [
    "Keep the",
    "curtain cue.",
    "Make sure reducing gain preserved “curtain up” as well as the loud word. If it disappeared, try a smaller adjustment."
  ],
  related: [
    "A126",
    "A122"
  ]
};
