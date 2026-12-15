import type { StorySource } from "./types";

export const story328: StorySource = {
  id: "A328",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Sticky Keys",
  headline: [
    "Check a dictation shortcut",
    "with Sticky Keys on Windows"
  ],
  summary: "Sticky Keys lets you enter a combination one key at a time. Test whether dictation starts, stays on through a phrase and stops when intended. A successful shortcut tap tells you little about a control that requires a continuous hold.",
  cover: {
    type: "comparison",
    title: "Testing Win + H on Windows 11",
    criterion: "Check",
    options: [
      {
        label: "Sticky Keys off"
      },
      {
        label: "Sticky Keys on"
      }
    ],
    rows: [
      {
        label: "Gesture",
        values: [
          "If comfortable, hold Windows and press H, then release both.",
          "Try Windows, release, then H."
        ]
      },
      {
        label: "Start",
        values: [
          "Wait for Listening in the focused field.",
          "Look for the same alert. A typed h means you missed the shortcut."
        ]
      },
      {
        label: "Stop in US English",
        values: [
          "Say “Stop listening” and confirm listening ends.",
          "Use the same command and confirm listening ends."
        ]
      },
      {
        label: "Next key",
        values: [
          "Check that a plain letter types normally.",
          "Check that the next letter triggers no command."
        ]
      }
    ]
  },
  lead: "A shortcut can work perfectly for starting a recording and be useless for keeping one going. The difference is what the app expects you to do between the first and last word.",
  chapters: [
    {
      label: "A single command",
      title: "Keep your usual settings",
      body: [
        {
          intro: "In Windows 11, check",
          link: "https://support.microsoft.com/en-us/accessibility/windows/make-your-mouse-keyboard-and-other-input-devices-easier-to-use",
          label: "Settings → Accessibility → Keyboard",
          outro: ". Note whether Sticky Keys is on. Filter Keys can ignore brief or repeated presses. Keep those settings constant during the comparison."
        },
        {
          intro: "With internet access, a working microphone and English (US) input, open a blank note. Try",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Win + H",
          outro: " using the gesture in the table for your setup. Say “The kite is up” after Listening appears. Say “Stop listening.” Use the microphone control if the command fails."
        },
        "Once stopped, check whether you can type a plain letter normally. Skip the other column if changing settings or pressing keys together would make the computer hard to use."
      ]
    },
    {
      label: "A continuous hold",
      title: "Test the release separately",
      body: [
        "If you also use a hold shortcut, close Windows voice typing first. Identify a stop control you can reach independently. Use your normal keyboard settings to speak “The kite is up” again. Did recording end after “kite”? Did it continue after you let go? Stop any remaining recording before you continue.",
        "Either outcome makes that gesture a poor fit. Try a supported single key or a tool with a separate stop action. Keep the accessibility settings you depend on."
      ]
    }
  ],
  cta: [
    "Listen for",
    "“up.”",
    "Check that the last word made it into the note and recording ended before your next keystroke."
  ],
  related: [
    "A327",
    "A329"
  ]
};
