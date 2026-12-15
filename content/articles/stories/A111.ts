import type { StorySource } from "./types";

export const story111: StorySource = {
  id: "A111",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Linux audio",
  headline: [
    "Keep dictation working",
    "when a USB mic disconnects"
  ],
  summary: "On Linux with PipeWire and WirePlumber, compare the input selected by the desktop with the device used by your dictation app. Start a fresh recording after each change. A returning USB microphone may have a different numeric ID.",
  cover: {
    type: "flowchart",
    title: "A laptop and a USB headset",
    steps: [
      {
        label: "Connected",
        detail: "Find the USB source and record a phrase."
      },
      {
        label: "Unplugged",
        detail: "Stop first. Find the internal mic and start a different phrase."
      },
      {
        label: "Reconnected",
        detail: "Read the source list again and choose the returning USB mic."
      },
      {
        label: "Proof",
        detail: "Check a third recording by ear and in the editor."
      }
    ]
  },
  lead: "You walk away from a dock during lunch. The speakers switch to the laptop immediately. After lunch the dictation window is listening to a device that is still in the conference room.",
  chapters: [
    {
      label: "At the desk",
      title: "Identify an input by name",
      body: [
        {
          intro: "In your sound settings pick the headset under Input. Run",
          link: "https://pipewire.pages.freedesktop.org/wireplumber/man/wpctl.html",
          label: "wpctl status",
          outro: " and look under Audio → Sources. The star marks the default. Match the device description rather than copying a number from someone else’s machine. A monitor of an output can capture playback instead of your voice."
        },
        "If your dictation app has its own device menu, choose the system default for this experiment. Start a new take, say “At the dock” and stop. Check that the input meter moved and the words appeared."
      ]
    },
    {
      label: "Away from the desk",
      title: "Make a separate take",
      body: [
        "Unplug the headset while idle. Run wpctl status again and check the built-in source. If necessary select it in sound settings. Say “By the window” in a new take. A silent result in one app calls for a comparison in a local recorder."
      ]
    },
    {
      label: "Back at the dock",
      title: "Look again before switching",
      body: [
        "Reconnect the headset. Confirm its current source and select it. If you prefer the terminal, use wpctl set-default followed by the current numeric source ID. This changes the default for new streams. Leave the headset selected for both checks below.",
        "Start a new recording in a recorder set to the default input. Say “Back at the dock” close to the headset, then repeat from the laptop. Play it back. A clear change in level helps identify the active mic. Reopen dictation if it kept the old stream."
      ]
    }
  ],
  cta: [
    "Check the",
    "return trip.",
    "Dictate “Back at the dock” in the same editor. If the recorder works but the editor stays empty, revisit the app’s device setting. After both checks, restore your preferred input if needed."
  ],
  related: [
    "A103",
    "A061"
  ]
};
