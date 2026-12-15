import type { StorySource } from "./types";

export const story321: StorySource = {
  id: "A321",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Foot pedals",
  headline: [
    "Can a foot pedal",
    "control dictation?"
  ],
  summary: "A pedal can work if it sends a key event your dictation app accepts. For hold-to-talk you need a sustained press and a release. For a toggle you need one activation per tap. Check both ends of a recording before buying.",
  cover: {
    type: "decision-tree",
    title: "The pedal and the shortcut",
    question: "Does the pedal reproduce the working keyboard shortcut, including its release?",
    yes: {
      label: "Try one recording",
      detail: "Check start, stop and one insertion. Repeat with the editor focused."
    },
    no: {
      label: "Inspect the mapping",
      detail: "Check for a short pulse, a stuck key or a media command. Keep the keyboard fallback."
    }
  },
  lead: "Both hands are holding a picture frame square. You want to say “Clamp the left corner” while your foot is down and stop the instant you lift it.",
  chapters: [
    {
      label: "Before ordering",
      title: "Ask about the signal",
      body: [
        "Look up the exact model and operating system. Can the pedal send an ordinary keyboard shortcut, or does it only control playback in its own software? Ask whether it keeps the key down until release and whether the mapping needs a driver running. A listing that says “USB transcription pedal” leaves those questions open."
      ]
    },
    {
      label: "At the desk",
      title: "Establish a keyboard baseline",
      body: [
        {
          intro: "Choose a harmless shortcut supported by your app. Keep a way to stop recording by hand. In a practice note, start with the keyboard. In",
          link: "https://www.sensay.app/facts",
          label: "Sensay’s hold workflow",
          outro: ", hold the recording key, say the clamp instruction, release and wait for the words. Hosted recognition sends audio to a service. This is a reference gesture. We haven’t verified a specific pedal with Sensay."
        },
        "Map the pedal to the same shortcut using its supported settings. Press, speak, pause briefly with your foot down, then lift. Watch for an early stop during the pause or a recording that continues after release. Stop manually if needed."
      ]
    },
    {
      label: "When a tap is enough",
      title: "Watch for an extra activation",
      body: [
        "If your app has a toggle mode, test one tap to start and another to stop. A repeating key can produce several starts from one press. Check the indicator and count copies of the sentence. Keep the pedal only if it behaves consistently with the intended editor in front."
      ]
    }
  ],
  cta: [
    "Lift your",
    "foot mid-task.",
    "While holding the frame, stop after “left corner”. Wait for the indicator to clear before saying anything else."
  ],
  related: [
    "A319",
    "A003"
  ]
};
