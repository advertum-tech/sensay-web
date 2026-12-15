import type { StorySource } from "./types";

export const story122: StorySource = {
  id: "A122",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Mic placement",
  headline: [
    "How far should your mic",
    "be from your mouth?"
  ],
  summary: "Use your microphone’s recommended range as a starting point. Compare two positions at the same speaking volume and gain. Choose a spot you can return to where the words stay clear without distracting breath noise.",
  cover: {
    type: "comparison",
    title: "A distance test for a desk mic",
    criterion: "Check",
    options: [
      {
        label: "Position A"
      },
      {
        label: "Position B"
      }
    ],
    rows: [
      {
        label: "Mark",
        values: [
          "Mark a spot inside the suggested range.",
          "Mark a second spot a little farther away in the range."
        ]
      },
      {
        label: "Record",
        values: [
          "Say “Pack both paper maps” at a normal level.",
          "Repeat the line at the same angle and level."
        ]
      },
      {
        label: "Compare",
        values: [
          "Listen for bursts on the P sounds.",
          "Listen for room sound and faint endings."
        ]
      }
    ]
  },
  lead: "A piece of removable tape can solve a problem a ruler can’t. Once you’ve found a good distance, you’ll want to put the mic back after clearing your desk for lunch.",
  chapters: [
    {
      label: "Two marks",
      title: "Measure from the speaking end",
      body: [
        "Look up the pickup side of your mic. Measure from there to your mouth in a comfortable posture. If the guide gives no range, start at your current position and compare it with a spot a few inches closer. Label the nearer spot A.",
        "Keep the input, angle, room and gain setting fixed. Record a sample at each mark in the same recorder. If an automatic level control stays on, leave it on for both and note that it can compensate for distance."
      ]
    },
    {
      label: "On playback",
      title: "Listen to the paper maps",
      body: [
        {
          intro: "Keep playback volume fixed. A puff over “paper” at A and a clear ending at B favor B. If B buries the final S of “maps” in room sound, try an intermediate mark. The balance of direct speech and reflections depends on",
          link: "https://service.shure.com/articles/en_US/Knowledge/critical-distance-and-microphone-placement",
          label: "the room and the microphone"
        },
        "Select the same mic in your dictation tool. Dictate the line at the preferred mark, then lean back as you normally would and dictate it again. If “maps” becomes “map,” stay in that posture and record the phrase on the same mic. Play it back and listen for the final S before settling on a distance."
      ]
    }
  ],
  cta: [
    "Put the mic",
    "back tomorrow.",
    "Use the tape to repeat the setup. Listen for the first P and the final S before sticking with the mark."
  ],
  related: [
    "A119",
    "A126"
  ]
};
