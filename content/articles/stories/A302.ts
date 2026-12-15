import type { StorySource } from "./types";

export const story302: StorySource = {
  id: "A302",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Asana",
  headline: [
    "Dictate an Asana update",
    "and keep the task open"
  ],
  summary: "Use a task comment to tell colleagues what happened. Change a status field only if your project uses one and the task has reached that state. Leave the completion control alone until the work meets its definition of done.",
  cover: {
    type: "comparison",
    title: "A proof awaiting approval",
    criterion: "Check",
    options: [
      {
        label: "Task comment"
      },
      {
        label: "Status field if configured"
      }
    ],
    rows: [
      {
        label: "Purpose",
        values: [
          "Explain the last change and who needs to reply.",
          "Show the stage your team tracks."
        ]
      },
      {
        label: "Example",
        values: [
          "“Proof 2 is ready. Kim, can you check the captions?”",
          "Awaiting review"
        ]
      },
      {
        label: "Check",
        values: [
          "The message appears in the activity thread.",
          "The field shows the new value and the task is still open."
        ]
      }
    ]
  },
  lead: "You finished the second proof at lunch. The task is “Deliver an approved booklet”. Marking it complete would put you a whole round of corrections ahead of the reviewer.",
  chapters: [
    {
      label: "The comment",
      title: "Write where Kim can reply",
      body: [
        {
          intro: "Open the task and check its project and title. Click in the",
          link: "https://help.asana.com/s/article/task-comments-and-attachments",
          label: "comment field",
          outro: ". Dictate the short message from the comparison, stop and check the number. If you want an actual mention, select the right teammate in the editor. Saying a name alone can leave it as plain text."
        },
        "Check who can read the thread before choosing Comment. A task may have collaborators outside your immediate team. Confirm your message appears once."
      ]
    },
    {
      label: "The stage",
      title: "Look for the team’s field",
      body: [
        {
          intro: "In the",
          link: "https://help.asana.com/s/article/task-fields?language=en_US",
          label: "task details pane",
          outro: ", look for a field your team uses for workflow stages. “Awaiting review” is an example value. If your project has no such field, leave the update as a comment. If you do change one, check the resulting task state in case the project has automation."
        },
        "Return to the task title. For “Deliver an approved booklet”, Kim’s approval and delivery are both outstanding. For “Send proof 2 for review”, sending the proof might finish the task."
      ]
    }
  ],
  cta: [
    "Read the",
    "completion rule.",
    "Use the exact task title to decide what still needs to happen. For the booklet, keep it open."
  ],
  related: [
    "A301",
    "A191"
  ]
};
