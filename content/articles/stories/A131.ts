import type { StorySource } from "./types";

export const story131: StorySource = {
  id: "A131",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Before a long draft",
  headline: [
    "Check your microphone",
    "before a long dictation"
  ],
  summary: "Check the selected input for a signal, then dictate a short line into a blank draft in the app you plan to use. Begin the long section when the line arrives intact and you can edit it in place.",
  cover: {
    type: "flowchart",
    title: "Ready for a long paragraph?",
    steps: [
      {
        label: "Signal",
        detail: "Choose the intended mic. Watch the level respond or play a test back."
      },
      {
        label: "Sentence",
        detail: "Dictate a short line with a clear beginning and end."
      },
      {
        label: "Result",
        detail: "Verify the full sentence in the intended draft. Change a word there. Retest if anything is missing."
      }
    ]
  },
  lead: "You’ve plugged into a meeting room dock to write a long field report. Your laptop now has more than one way to hear you. The opening paragraph is a poor way to find out which one it picked.",
  chapters: [
    {
      label: "Before you write",
      title: "Check at your working distance",
      body: [
        {
          intro: "Sit where you’ll actually write. On a Mac, check the selected device under",
          link: "https://support.apple.com/en-gb/guide/mac-help/mchlp2567/mac",
          label: "Sound and Input",
          outro: ". Watch the level as you speak and pause."
        },
        {
          intro: "On Windows 11, open Settings, System, Sound. Choose the input device, run Start test, speak, then stop and play the sample as in",
          link: "https://support.microsoft.com/en-us/windows/hardware/drivers/how-to-set-up-and-test-microphones-in-windows",
          label: "Microsoft’s microphone test",
          outro: ". If the signal is missing, fix the input first."
        }
      ]
    },
    {
      label: "One expendable line",
      title: "Check the destination",
      body: [
        "Match any microphone choice inside the dictation app. Start an empty document in your writing app. Dictate “North path closed after the storm.” Finish the recording and wait. Check all six words in order in the intended document. If any are missing, repeat the test before going further. When the line is complete, replace “path” with “trail” and read the whole edited line.",
        "If you hear clear audio but see no text, check whether a transcript appeared in the dictation tool. A complete transcript and an empty document point you toward insertion. With no transcript, check the tool’s status before continuing."
      ]
    }
  ],
  cta: [
    "Unplugged",
    "the dock?",
    "Repeat the short check after the switch. Start the report only when the original sentence arrived intact and your edit produced “North trail closed after the storm” in the right document."
  ],
  related: [
    "A043",
    "A149"
  ]
};
