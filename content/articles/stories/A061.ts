import type { StorySource } from "./types";

export const story061: StorySource = {
  id: "A061",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Mac audio",
  headline: [
    "Dictate with the MacBook lid",
    "closed and an external mic"
  ],
  summary: "First check that the external display stays awake. Choose the external microphone in Sound → Input and in Dictation if it has a separate source selected. Record the same short line with the lid open and closed.",
  cover: {
    type: "decision-tree",
    title: "The closed-lid desk",
    question: "With the display awake, does the external mic still appear in Sound → Input?",
    yes: {
      label: "Test the same source",
      detail: "Select it again and compare the input meter and a new recording."
    },
    no: {
      label: "Check the connection",
      detail: "Reopen the lid. Check the port, dock and mic power before testing again."
    }
  },
  lead: "A USB microphone lights up on the desk. A monitor has its own microphone. With the laptop open, the voice in a recording could be coming from any of three places.",
  chapters: [
    {
      label: "The baseline",
      title: "Name the input",
      body: [
        {
          intro: "With the lid open, choose the external mic in",
          link: "https://support.apple.com/en-gb/guide/mac-help/mchlp2567/mac",
          label: "System Settings → Sound → Input",
          outro: ". Note its exact name and watch the input level as you speak."
        },
        {
          intro: "In QuickTime Player choose File → New Audio Recording. Use the",
          link: "https://support.apple.com/guide/quicktime-player/record-audio-qtpf25d6f827/10.5/mac/27",
          label: "recording options",
          outro: " to select that mic. Record “Desk mic, one two”, stop and play it back."
        }
      ]
    },
    {
      label: "The display",
      title: "Close the lid once",
      body: [
        {
          intro: "Connect power, an external display, keyboard and mouse. Close the lid. If the screen stays dark after you press a key, reopen the laptop and check",
          link: "https://support.apple.com/en-us/102501",
          label: "the display setup",
          outro: " first."
        },
        {
          intro: "On Mac laptops with Apple silicon or the T2 chip, closing the lid",
          link: "https://support.apple.com/guide/security/hardware-microphone-disconnect-secbbd20b00b/web",
          label: "disconnects the built-in microphone",
          outro: " in hardware. With the monitor awake, check Sound → Input again. If the external device vanished, check its cable and power. Try a direct connection if the dock seems to be dropping it."
        }
      ]
    },
    {
      label: "The comparison",
      title: "Repeat the recording",
      body: [
        {
          intro: "With the same named input selected, repeat the QuickTime recording from the same distance. If it plays clearly, check the microphone source under",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Keyboard → Dictation",
          outro: " and dictate into TextEdit. A clear second recording and an empty draft point you toward Dictation settings or the active field."
        }
      ]
    }
  ],
  cta: [
    "Keep both",
    "recordings.",
    "Compare “one two” in each take before changing the gain. If the second is silent, check the selected input again."
  ],
  related: [
    "A060",
    "A043"
  ]
};
