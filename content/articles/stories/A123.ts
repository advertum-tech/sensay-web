import type { StorySource } from "./types";

export const story123: StorySource = {
  id: "A123",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Desk noise",
  headline: [
    "How to keep keyboard clicks",
    "out of a dictated draft"
  ],
  summary: "Compare the same line with and without keystrokes, then move the mic farther from the keys and repeat. If clicks still interfere, stop dictation before making keyboard edits and restart when your hands are still.",
  cover: {
    type: "flowchart",
    title: "A quieter edit cycle",
    steps: [
      {
        label: "Compare",
        detail: "Pause before “columns” in each take. Stay still in take one. Tap Space in the gap in take two."
      },
      {
        label: "Move",
        detail: "Move the same mic away from the keys. Tap Space in the gap in take three. Compare all three."
      },
      {
        label: "Separate",
        detail: "Stop recording, wait for the words, then edit by hand."
      }
    ]
  },
  lead: "A transcript reads “Add a space space between the columns.” One “space” belongs there. You remember hitting the space bar while talking. Did the keyboard really supply the other word?",
  chapters: [
    {
      label: "Listen first",
      title: "Keep the test out of your draft",
      body: [
        "Select the same mic in your recorder and dictation tool. Start the recorder, then focus a blank scratch document. Say “Add a space between the columns” with still hands and a short pause before “columns.” Finish the take. Make a second recording with the scratch document in focus and tap the space bar once during that pause. Keep the speaking pace and mic position steady.",
        "Move the mic away from the keys while keeping a similar distance to your mouth. For a fixed laptop mic, move an external keyboard farther away if you have one. Repeat take two with the tap in the pause. Compare all three recordings at the same playback volume. If you can’t change the distance, skip take three and separate the actions below."
      ]
    },
    {
      label: "Separate the actions",
      title: "Give the keyboard its own turn",
      body: [
        "With hands still, dictate the sentence into a fresh note. Stop and wait for insertion. Only then type your correction. Start a new take for the next sentence.",
        "If the extra “space” returns with no clicks, check the transcript before editing. A repeated word there deserves a look at the audio. A single correct transcript followed by an extra word in the document points to a different step."
      ]
    }
  ],
  cta: [
    "Listen for",
    "the gap.",
    "Compare the silent pause before “columns” in take one with a tap there in take two and the same tap after the move in take three. If the tap is still distracting or you cannot move the equipment, keep edits between takes."
  ],
  related: [
    "A122",
    "A151"
  ]
};
