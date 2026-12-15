import type { StorySource } from "./types";

export const story119: StorySource = {
  id: "A119",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Equipment",
  headline: [
    "Which USB mic specs",
    "matter for dictation?"
  ],
  summary: "Start with connection and operating system support, then check the pickup pattern, working distance and gain controls. A high sample rate alone cannot tell you whether the mic fits your desk or captures clear words there.",
  cover: {
    type: "mind-map",
    title: "Read the spec sheet at your desk",
    topic: "USB mic",
    branches: [
      {
        label: "Connection",
        detail: "Match the cable, port and supported system."
      },
      {
        label: "Pickup pattern",
        detail: "Find the speaking side and the direction of nearby noise."
      },
      {
        label: "Placement",
        detail: "Can the stand reach the suggested position?"
      },
      {
        label: "Gain",
        detail: "Find the control for recording level."
      }
    ]
  },
  lead: "Put a mug where the microphone stand would fit. Now try to read the top line of your screen while speaking toward the mug. You may have just ruled out a mic without hearing a single sound sample.",
  chapters: [
    {
      label: "Two pages to open",
      title: "Check the manual alongside the listing",
      body: [
        "Look for the cable included, the systems supported for basic recording and any software required for adjustments. If you can’t install that software, find out which controls work on the mic itself. Headphone volume changes what you hear. Input gain changes the recording level.",
        {
          intro: "For a concrete example, the",
          link: "https://www.shure.com/en-US/docs/guide/MV7",
          label: "Shure MV7 manual",
          outro: " describes a cardioid mic for close speech and separate gain and headphone controls. Its front favors your voice when aimed correctly. Other mics may take sound from the side. Check the drawing for the exact model."
        }
      ]
    },
    {
      label: "A fit test",
      title: "Give the stand a job",
      body: [
        "Suppose the recommended position puts the mic between the screen and your eyes. A compatible arm might let it approach from one side. Include that space and cost in the choice. If it must stay behind the monitor, look for a setup meant for that distance.",
        "If you can borrow one, choose it by name in both the recorder and your dictation tool. With the fan running, record and then dictate “The fan stays on until six” from the planned spot. Select your current mic in both apps and repeat the same sentence at the same volume. Compare the endings on playback and the words in both drafts before buying."
      ]
    }
  ],
  cta: [
    "Mark the",
    "speaking side.",
    "Point it toward your chair. Can you still read the top line, reach the gain control and hear the last word clearly on playback?"
  ],
  related: [
    "A118",
    "A131"
  ]
};
