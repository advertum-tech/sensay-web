import type { StorySource } from "./types";

export const story030: StorySource = {
  id: "A030",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Note taking",
  headline: [
    "Dictate notes you can",
    "find and use later"
  ],
  summary: "Pick a destination before speaking. Put a reference in a searchable note, a commitment in a task list and a shared decision in the team’s document. Dictate one thought, give it a recognizable title and reopen it before you move on.",
  cover: {
    type: "mind-map",
    title: "Where will you need this thought?",
    topic: "The next use",
    branches: [
      {
        label: "Look it up",
        detail: "Save a fact under the name you’re likely to remember."
      },
      {
        label: "Act on it",
        detail: "Give the task a verb and set an actual reminder if timing matters."
      },
      {
        label: "Share it",
        detail: "Check access and confirm the wording before adding it to a shared record."
      }
    ]
  },
  lead: "At a framing shop you learn that the print needs a wider mount. You also agree to bring it back on Saturday. One conversation has just produced two very different notes.",
  chapters: [
    {
      label: "Capture",
      title: "Start with the fastest private field",
      body: [
        {
          intro: "Open a blank note on your computer. Type “Harbor print” as the title. In the body, start your usual dictation tool. If you use",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold the recording shortcut, speak and release with the cursor still there. Use an approved service and a field where insertion works."
        },
        {
          intro: "Say “The print needs a wider ivory mount. Bring the print back on Saturday morning.” Stop recording and read it back. If this is your first time using dictation, try the",
          storyId: "A001",
          label: "basic voice typing guide"
        }
      ]
    },
    {
      label: "Sort",
      title: "Which sentence needs a clock?",
      body: [
        "Keep the mount information with the print. Move the trip to the task list you check. Confirm the actual calendar date and set a reminder there if you need one. Writing Saturday in a note alone gives you no reliable alert.",
        {
          label: "Example capture to adapt",
          template: "Harbor print\nReference — Wider ivory mount\nNext action — Take the print to the framing shop on Saturday morning"
        },
        "To reuse the example, replace the title, the detail worth remembering and the action, including its timing. Remove the action line when there’s nothing to do. After moving a task, leave a pointer to the task list if you need one."
      ]
    },
    {
      label: "Retrieve",
      title: "Borrow the words you’ll remember",
      body: [
        "Close the note and look for “Harbor.” If several prints have the same title, add the artist’s name. If someone else is taking the print back, confirm the handoff and share only the relevant instruction with them."
      ]
    }
  ],
  cta: [
    "Try the",
    "Saturday test.",
    "Can you find the mount color without opening your calendar and the trip without searching through notes?"
  ],
  related: [
    "A020",
    "A023"
  ]
};
