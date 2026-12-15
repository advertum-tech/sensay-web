import type { StorySource } from "./types";

export const story121: StorySource = {
  id: "A121",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Mac audio",
  headline: [
    "Listen on headphones,",
    "dictate through a different mic"
  ],
  summary: "On a Mac, choose headphones for Sound output and the separate microphone for Sound input. Check the microphone selection in your dictation tool too. Test playback and capture independently.",
  cover: {
    type: "flowchart",
    title: "Two routes on a Mac",
    steps: [
      {
        label: "Output",
        detail: "Choose the headphones. Listen for a short sound."
      },
      {
        label: "Input",
        detail: "Choose the desk mic and check its level."
      },
      {
        label: "Dictation",
        detail: "Select the desk mic in the app if possible. Test a new line."
      }
    ]
  },
  lead: "The headphones are working. You can hear your piano lesson perfectly. Then you mute the USB mic on your desk and discover you can still dictate a practice note.",
  chapters: [
    {
      label: "System Settings",
      title: "Trace a sound in each direction",
      body: [
        {
          intro: "Open System Settings and choose Sound. Under",
          link: "https://support.apple.com/guide/mac-help/change-the-sound-output-settings-mchlp2256/mac",
          label: "Output",
          outro: ", select the headphones. Play a few quiet notes and confirm you hear them there. Pause playback."
        },
        {
          intro: "Switch to",
          link: "https://support.apple.com/en-gb/guide/mac-help/mchlp2567/mac",
          label: "Input",
          outro: ". Select the USB mic. Speak and check the meter. If the mic has a hardware mute, confirm the meter falls silent with mute engaged and responds again when you unmute."
        }
      ]
    },
    {
      label: "The application",
      title: "Look for a second choice",
      body: [
        {
          intro: "For built-in",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Mac Dictation",
          outro: ", go to System Settings, Keyboard, Dictation and choose the desk mic under Microphone source. Automatic can choose another device. In a separate app, look for its own input selector or a system default option."
        },
        "Close settings. Dictate “Practice the lower part slowly” in a note and finish. If you have the verified mute, mute the desk mic before a new attempt and say “Keep the pedal down.” Then unmute it. Words from the muted attempt warrant checking the app’s actual source again.",
        "Without a mute, compare the app’s device name with your selection and listen to a sample if available. A correct transcript alone cannot identify the mic. If music loses clarity on Bluetooth headphones only during dictation, check whether the app switched back to the headset mic."
      ]
    }
  ],
  cta: [
    "Reconnect the",
    "headphones.",
    "Check where the piano plays and which source Dictation shows after reconnecting. Either choice can need attention."
  ],
  related: [
    "A120",
    "A043"
  ]
};
