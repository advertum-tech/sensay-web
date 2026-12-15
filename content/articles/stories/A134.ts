import type { StorySource } from "./types";

export const story134: StorySource = {
  id: "A134",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Microphone selection",
  headline: [
    "Get the right mic back",
    "after reconnecting"
  ],
  summary: "Compare the system input and the dictation app’s microphone choice before and after reconnecting. If the app follows the system, restore the system input. If it names a device, select the returning mic there and start a fresh take.",
  cover: {
    type: "decision-tree",
    title: "The headset is plugged in again",
    question: "Did the selected input change in the system or the app?",
    yes: {
      label: "Restore the choice",
      detail: "For Auto check the system default. For a named input choose the headset again."
    },
    no: {
      label: "Verify the signal",
      detail: "Check mute and record a new sample. An unchanged name can hide a silent device."
    }
  },
  lead: "Imagine reading two words in your app’s settings before and after lunch. Both times they say “Auto.” A smaller label beside them has changed from “USB Headset” to “MacBook Microphone.”",
  chapters: [
    {
      label: "Before the cable moves",
      title: "Write down two names",
      body: [
        {
          intro: "On a Mac, open System Settings → Sound → Input and note the selected microphone. Speak and watch the",
          link: "https://support.apple.com/guide/mac-help/mchl9777ee30/mac",
          label: "input level meter",
          outro: ". In your speech app, write down its choice too. In Sensay for Mac 0.3.1, Settings → Microphone shows the current default beside Auto. A named external device is another option."
        },
        "Finish recording before disconnecting. Reconnect and wait until the headset appears in Sound. If you’re already troubleshooting without a baseline, write down what you see now and repeat the comparison after you have a working sample."
      ]
    },
    {
      label: "After lunch",
      title: "Change the setting that matters",
      body: [
        "If Sound now selects the laptop and the app still says Auto, choose the headset in Sound. Check that the name beside Auto updates. If Sound stayed on the headset but the app selected the built-in mic, choose the headset in the app. If both changed, decide whether you want the tool to follow future system changes.",
        "A headset missing from the system list needs a connection check first. With both names correct and no signal, check mute and use a local recorder to play back “Lunch is over.” If the headset has its own mute, compare a muted sample with a fresh unmuted one.",
        "Start a new dictation with the mic unmuted. Look for “Lunch is over” in the note. The words confirm working input. The device names and mute test tell you which input you have."
      ]
    }
  ],
  cta: [
    "Keep the",
    "two names.",
    "Save one line with the working system input and the exact app choice, including the device beside Auto."
  ],
  related: [
    "A093",
    "A132"
  ]
};
