import type { StorySource } from "./types";

export const story298: StorySource = {
  id: "A298",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Figma",
  headline: [
    "Dictate a Figma comment",
    "on the right frame"
  ],
  summary: "In a Figma design file, enter comment mode, place a pin inside the intended frame and click the message field. Dictate a short comment there, then verify both the pin and your wording before sending.",
  cover: {
    type: "flowchart",
    title: "Comment on the retry state",
    steps: [
      {
        label: "Find",
        detail: "Read the top-level frame name and check the visible state."
      },
      {
        label: "Pin",
        detail: "Press C on the canvas and click inside that frame."
      },
      {
        label: "Focus",
        detail: "Click in the message field and look for the caret."
      },
      {
        label: "Review",
        detail: "Match the pin, state name and draft before sending."
      }
    ]
  },
  lead: "Two checkout frames are side by side. Both say “Pay now”. Only the right one has a declined payment and a retry message. The designer is going to move them into separate sections after the review.",
  chapters: [
    {
      label: "The pin",
      title: "Check the outer frame",
      body: [
        "In a file where you can comment, finish any text editing first. On the canvas press C or choose the comment tool. Click inside the frame showing the decline, beside the retry message.",
        {
          intro: "",
          link: "https://help.figma.com/hc/en-us/articles/360041068574-Add-comments-to-files",
          label: "Figma attaches pins",
          outro: " placed inside a top-level frame to that frame. A nested button does not get its own attachment. If both states are inside the same outer frame, include the state name and button label in the message."
        }
      ]
    },
    {
      label: "The message",
      title: "Check the insertion point",
      body: [
        {
          intro: "Click the message box. With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold the recording shortcut, say “Declined checkout. Does Pay now retry the same card?” and release. Look inside the draft. If nothing appears, try typing a letter and remove it. If typing works, dictate in a separate note and paste the checked sentence."
        }
      ]
    },
    {
      label: "The send control",
      title: "Look beside the bubble",
      body: [
        "Trace the pin back to the visible retry message. If the pin is wrong, copy the draft, cancel that comment and place a fresh one. Verify the text again before using Send. After posting, open the comment from the canvas to check the location."
      ]
    }
  ],
  cta: [
    "Hide the",
    "left frame.",
    "Zoom in on the declined state. Can you identify the button from the comment and see its pin in that same frame?"
  ],
  related: [
    "A187",
    "A140"
  ]
};
