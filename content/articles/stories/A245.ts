import type { StorySource } from "./types";

export const story245: StorySource = {
  id: "A245",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Planning",
  headline: [
    "Turn a spoken brainstorm",
    "into a checked task list"
  ],
  summary: "Capture the ideas in a draft first. Then ask the assistant to separate commitments from suggestions and leave missing owners or dates unspecified. Compare each proposed assignment with the actual words before sharing it.",
  cover: {
    type: "flowchart",
    title: "From ideas to a list",
    steps: [
      {
        label: "Capture",
        detail: "Dictate the ideas, including uncertain wording."
      },
      {
        label: "Request",
        detail: "Ask for actions, owners, dates and a separate list of suggestions."
      },
      {
        label: "Audit",
        detail: "Match each person and deadline to a commitment."
      },
      {
        label: "Confirm",
        detail: "Ask about gaps before assigning anything."
      }
    ]
  },
  lead: "“Maybe Lin can borrow a projector. I’ll print the programs by Thursday. We could try a photo booth next year.” A tidy three-row task list could give Lin a job she never accepted.",
  chapters: [
    {
      label: "Capture",
      title: "Keep the hesitation",
      body: [
        "In a new note titled “Film night,” type “Speaker — Jo.” Using your preferred dictation shortcut, record the three sentences above in your own voice. Stop and check that “maybe” and “could” survived. Use fictional names and permitted material for practice.",
        "Review the draft before copying it into the assistant. The words “I’ll print” identify an owner only because the speaker is named. If you don’t know who said it, keep that uncertainty visible."
      ]
    },
    {
      label: "Request",
      title: "Ask for the evidence",
      body: [
        "Put the following instruction above the checked passage. Replace the event name when you reuse it and label the source separately.",
        {
          label: "Instruction for the assistant",
          template: "For film night, list confirmed actions with owner, deadline and a short supporting quote. Mark missing values unknown. Put suggestions in a separate section. Do not assign new work."
        },
        "Expect one commitment. Jo will print the programs by Thursday. Keep the projector and the booth among the suggestions. A year attached to an idea gives you no agreed deadline."
      ]
    },
    {
      label: "Review",
      title: "Make one change",
      body: [
        "Replace the first sentence with “Lin agreed to borrow a projector.” Now the projector belongs on the action list with Lin as owner. Its deadline remains unknown. Thursday still belongs to the programs."
      ]
    }
  ],
  cta: [
    "Check the",
    "calendar.",
    "Before creating reminders, confirm which Thursday Jo meant. Ask Lin for a date separately if she accepted the projector job."
  ],
  related: [
    "A030",
    "A257"
  ]
};
