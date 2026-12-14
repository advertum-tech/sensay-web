import type { StorySource } from "./types";

export const story020: StorySource = {
  id: "A020",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Notion blocks",
  headline: [
    "How to dictate",
    "into Notion blocks"
  ],
  summary: "Create or select the Notion block first, then use a desktop dictation shortcut with the cursor inside it. Stop and inspect the text before moving to another block. Use Notion’s controls yourself to create headings, lists and checkboxes.",
  cover: {
    type: "flowchart",
    title: "Build a two-block handoff",
    steps: [
      {
        label: "Context",
        detail: "Click in an editable text block and dictate one observation."
      },
      {
        label: "Action",
        detail: "Create a separate to-do block using Notion’s menu. Speak the task into that block."
      },
      {
        label: "Check",
        detail: "Verify the checkbox belongs only to the task. Correct the words by hand."
      }
    ]
  },
  lead: "“The balcony door sticks. Ask maintenance to check the latch.” In a plain paragraph those are just two sentences. In the morning you want one of them to have a checkbox.",
  chapters: [
    {
      label: "The observation",
      title: "Start on a spare page",
      body: [
        "Use a page you can edit. Click below its title, in an ordinary text block. Type a word and remove it to confirm you’re editing the block rather than selecting it.",
        {
          intro: "For example, on Windows 11 with English input, microphone access and online speech permitted, press Win + H and wait for Listening. Say “The balcony door sticks.” Click the Windows mic to stop. If you’re using",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " instead, hold its recording key while speaking and release. Give the app time to insert the line before moving the cursor."
        }
      ]
    },
    {
      label: "The task",
      title: "Choose the checkbox yourself",
      body: [
        {
          intro: "At the end of the observation, press Enter to create a new block. Type /todo and choose the to-do item from the menu.",
          link: "https://www.notion.com/help/keyboard-shortcuts",
          label: "Notion’s slash commands",
          outro: " also include /text if you need to return to a plain text block."
        },
        "Click beside the empty checkbox and dictate “Ask maintenance to check the latch.” Stop the same way as before. Keep the box unchecked while the task is outstanding."
      ]
    },
    {
      label: "The repair",
      title: "What if both lines landed together?",
      body: [
        "If the task joined the observation, cut only the second sentence. Create the to-do block and paste the sentence beside its checkbox. If you already have the block, click inside it before pasting. There’s no need to record either sentence again."
      ]
    }
  ],
  cta: [
    "Look for",
    "one checkbox.",
    "The observation should stand on its own. Only the request to maintenance should be checkable."
  ],
  related: [
    "A006",
    "A030"
  ]
};
