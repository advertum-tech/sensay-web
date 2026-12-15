import type { StorySource } from "./types";

export const story120: StorySource = {
  id: "A120",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Bluetooth audio",
  headline: [
    "Why music sounds thinner",
    "when you start dictating"
  ],
  summary: "On a Mac, using the microphone in Bluetooth headphones can switch the connection into a two-way mode with lower playback quality. Compare the same audio with the headset mic idle and active, then try a separate input.",
  cover: {
    type: "comparison",
    title: "One pair of headphones, two jobs",
    criterion: "Check",
    options: [
      {
        label: "Listening only"
      },
      {
        label: "Listening and talking"
      }
    ],
    rows: [
      {
        label: "Input",
        values: [
          "The headset mic is idle.",
          "An app uses the headset mic."
        ]
      },
      {
        label: "Playback",
        values: [
          "Play a familiar passage as a reference.",
          "Listen for a drop in clarity or volume."
        ]
      },
      {
        label: "Check",
        values: [
          "Close apps using the mic and replay the passage.",
          "Confirm a different mic in the dictation app. Keep headphone output."
        ]
      }
    ]
  },
  lead: "The cymbals on a familiar track suddenly sound like a handful of coins. You stop dictating and the drummer gets the good kit back. That timing is a clue worth following before you go shopping.",
  chapters: [
    {
      label: "The switch",
      title: "Watch what starts the change",
      body: [
        {
          intro: "In",
          link: "https://support.apple.com/en-us/102217",
          label: "Apple’s explanation of Bluetooth audio on Mac",
          outro: ", the headset can move from higher-quality listening to a mode that carries speech in both directions. The change concerns the sound in your ears. It tells you little about which words the recognizer received."
        },
        "At a comfortable fixed volume, play a short passage. With the headset mic selected for dictation, start a harmless test in an empty note. Listen during the test, then stop. Some apps keep the mic open between turns."
      ]
    },
    {
      label: "The control",
      title: "Leave the headphones on",
      body: [
        {
          intro: "Quit apps using the headset mic, including any call apps you can close. Close the Sound settings pane too. Play the passage again. Now choose your Mac’s built-in microphone if available and keep headphone output. Confirm the new input in the dictation app before repeating the test. For Mac Dictation, check",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Microphone source under Keyboard, Dictation"
        },
        "If quality still sounds poor with the mic idle, try switching output to internal speakers and back at a low volume, as Apple suggests. A persistent change under both conditions needs a wider playback check."
      ]
    }
  ],
  cta: [
    "Replay the",
    "same bar.",
    "Write down when the cymbals change. Does it follow the headset mic or every start of the music app?"
  ],
  related: [
    "A121",
    "A118"
  ]
};
