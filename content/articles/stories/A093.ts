import type { StorySource } from "./types";

export const story093: StorySource = {
  id: "A093",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Windows docks",
  headline: [
    "Keep dictation working",
    "when you undock a laptop"
  ],
  summary: "In Windows 11, compare the inputs listed under System → Sound before and after undocking. Play back a sample from an available device in each setup. If your app has its own microphone choice, check it again after the move.",
  cover: {
    type: "comparison",
    title: "A headset plugged into the dock",
    criterion: "Check",
    options: [
      {
        label: "At the desk"
      },
      {
        label: "Away from the desk"
      }
    ],
    rows: [
      {
        label: "Available inputs",
        values: [
          "USB headset and laptop mic in this example",
          "Laptop mic remains when the dock leaves"
        ]
      },
      {
        label: "Windows sample",
        values: [
          "Choose the headset and listen for “at my desk”",
          "Choose the laptop and listen for “on the train”"
        ]
      },
      {
        label: "Dictation input",
        values: [
          "Headset or matching system default",
          "Laptop or matching system default"
        ]
      }
    ]
  },
  lead: "The headset cord runs behind your monitor. It’s easy to forget which end of the dock connection it lives on until you unplug one cable and carry the computer away.",
  chapters: [
    {
      label: "At your desk",
      title: "Draw a line through the dock",
      body: [
        "Follow the microphone cable to its socket. A headset plugged directly into your laptop may travel with it. A USB microphone built into a display attached through the dock can disappear from the laptop’s input list.",
        {
          intro: "Open Start → Settings → System → Sound. Under Input, write down the names you can select and the current selection. Choose the headset. Open its properties, select Start test, say “I’m at my desk,” then select Stop test and Play.",
          link: "https://support.microsoft.com/en-us/windows/hardware/drivers/how-to-set-up-and-test-microphones-in-windows",
          label: "Microsoft’s mic test",
          outro: " lets you hear the selected device."
        }
      ]
    },
    {
      label: "Before you leave",
      title: "Rehearse the trip",
      body: [
        "Finish any recording. Save your work and disconnect the dock when safe to do so. Check Input again. Cross out devices that disappeared. Choose the laptop mic and repeat the test with “I’m on the train” while you’re still in the room.",
        "If the laptop sample is silent, check mute and input volume before opening the speech tool. If the sample is clear, look at the app’s mic choice. Select the laptop mic if offered, or use the system default after confirming it points there.",
        "Dictate the train line in a new draft. If Windows plays it but dictation fails, keep both device names and check app access. When you return, confirm the headset is listed again before selecting it."
      ]
    }
  ],
  cta: [
    "Mark the",
    "traveling mic.",
    "On your desk list, circle the input that gave you an audible sample with the dock unplugged."
  ],
  related: [
    "A133",
    "A153"
  ]
};
