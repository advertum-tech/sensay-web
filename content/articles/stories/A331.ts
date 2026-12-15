import type { StorySource } from "./types";

export const story331: StorySource = {
  id: "A331",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "First lesson",
  headline: [
    "Teach voice typing",
    "in two sentences"
  ],
  summary: "Show the recording gesture, then let the learner control the cursor, microphone and review. Use one sentence for the demonstration. Give the second a deliberate factual error so the learner has something to fix even if recognition is perfect.",
  cover: {
    type: "flowchart",
    title: "Two turns in a blank note",
    steps: [
      {
        label: "You demonstrate",
        detail: "Click in the note, hold the configured key, say “The ticket is green” and release."
      },
      {
        label: "Show the words",
        detail: "Point to “green” in the note and show that recording has stopped."
      },
      {
        label: "They take over",
        detail: "On a new line they place the cursor, hold the key, say “The train leaves at six” and release."
      },
      {
        label: "They check",
        detail: "The sample ticket says seven. They correct six to seven."
      }
    ]
  },
  lead: "A perfect transcript can spoil a lesson. You wanted to show how to fix an error, and the computer caught every word.",
  chapters: [
    {
      label: "Your turn",
      title: "Make a ticket with a wrong answer to catch",
      body: [
        "Write “GREEN TICKET · 7 PM” on a scrap of paper. Open a blank note. Use a working dictation setup with a shortcut the learner can reach. If it’s a toggle, demonstrate the second press that stops it.",
        {
          intro: "For example, with",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " already configured, click in the writing area. Point out the blinking cursor. Hold the recording shortcut, say “The ticket is green” and release. Let the learner point to the last word when the text arrives."
        }
      ]
    },
    {
      label: "Their turn",
      title: "Keep your hands off the keyboard",
      body: [
        "Ask the learner to start a new line, check the cursor and dictate “The train leaves at six.” Let them start and stop recording on their own. Stay quiet until they’ve stopped. If no words appear, ask where the cursor was and try the same line in the known working spot.",
        "Now hand over the ticket. Ask whether you’d catch the right train using just the note. Have them correct the time with the keyboard to “7 PM” and check that the green ticket line is still there.",
        "If the computer happened to produce the right time, have the learner point out the difference between what they said and what appeared. They can still show you how to select the time and type it again."
      ]
    }
  ],
  cta: [
    "Give the",
    "lesson back.",
    "Ask the learner to show you where to click and how to stop the microphone before you speak again."
  ],
  related: [
    "A332",
    "A001"
  ]
};
