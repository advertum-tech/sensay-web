import type { StorySource } from "./types";

export const story126: StorySource = {
  id: "A126",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Input level",
  headline: [
    "What to do when",
    "your voice sounds too quiet"
  ],
  summary: "Play a short microphone sample at a fixed listening volume. If your voice is faint, confirm the input, try a closer position and then adjust recording level one step at a time. If the sample is clear, check the dictation app’s input before raising gain.",
  cover: {
    type: "decision-tree",
    title: "If silent, check mute and access first",
    question: "Once audible, is the sample still faint on the intended microphone?",
    yes: {
      label: "Check position",
      detail: "Move closer within the recommended range. Retest before adding gain."
    },
    no: {
      label: "Check the app",
      detail: "Keep the level. Compare the app’s selected input and try the sentence again."
    }
  },
  lead: "You play back a spoken caption and reach for the speaker volume. Now you can hear yourself. You’ve also made every other sound on the computer louder. What did the dictation app actually receive?",
  chapters: [
    {
      label: "One reference",
      title: "Leave the speakers alone",
      body: [
        {
          intro: "Set a comfortable playback level with a familiar local recording. Keep that setting for the rest of the comparison. On Windows 11, use the",
          link: "https://support.microsoft.com/en-us/windows/hardware/drivers/how-to-set-up-and-test-microphones-in-windows",
          label: "microphone test under System, Sound, Input",
          outro: " to record “A small sail on the horizon.” Select Stop test and Play."
        },
        "Check the device name. If the computer picked a distant webcam, choose your usual mic and record again. A completely silent test calls for a mute or access check first."
      ]
    },
    {
      label: "A faint sample",
      title: "Change one thing you can undo",
      body: [
        "If you can hear the words faintly, face the pickup side and move a little closer. Repeat the line in the same voice. If it’s still faint, note the current Input volume, raise it slightly if available and try again. Back off if the louder parts start to crackle.",
        "When the sample sounds clear, check the microphone selected inside the dictation tool and try the caption in a blank document. If only “sail” becomes “sale,” try adding “on the boat.” A single spelling choice gives you little reason to keep raising the level."
      ]
    }
  ],
  cta: [
    "Save the",
    "setting.",
    "Keep the lowest comfortable setting that preserves the full caption clearly on playback. Note the mic name beside it."
  ],
  related: [
    "A122",
    "A125"
  ]
};
