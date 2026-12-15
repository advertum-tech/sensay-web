import type { StorySource } from "./types";

export const story187: StorySource = {
  id: "A187",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Design feedback",
  headline: [
    "Dictate a design comment",
    "someone can locate"
  ],
  summary: "Name the screen, state and element before describing what you see. Say what the person using the screen should be able to do. Attach a link to that exact view and check it before you share the feedback.",
  cover: {
    type: "anatomy",
    title: "Two states worth naming",
    labels: [
      "Where to look",
      "What I see",
      "What should be possible"
    ],
    examples: [
      {
        label: "Empty cart",
        parts: [
          "Cart, empty state, mobile layout.",
          "The only link says “Back”.",
          "Someone arriving from an email should be able to find the catalog."
        ]
      },
      {
        label: "Full cart",
        parts: [
          "Cart, three items, narrow layout.",
          "Two quantity controls sit between adjacent rows.",
          "I should be able to tell which quantity belongs to each item."
        ]
      }
    ]
  },
  lead: "“There’s too much space here.” Halfway through writing that sentence you’ve moved the pointer to a different part of the screen. The person reading it tomorrow will never see the gesture.",
  chapters: [
    {
      label: "The reference",
      title: "Replace “here” while it’s fresh",
      body: [
        "Copy a link to the view you are reviewing. Check the version and whether the link restores the relevant state. If it opens the default cart, add the steps to reach the empty one. Include the frame name or viewport width if the layout changes."
      ]
    },
    {
      label: "The comment",
      title: "Keep the user’s entry point",
      body: [
        "In your draft, say “I followed the reminder email. My cart is empty. The only link says Back.” Stop dictation. Ask what that link would mean to someone who started in their inbox.",
        "A review comment might read “Cart / Empty / Mobile, opened from a reminder email. The only link says ‘Back’. Could the label name the catalog if that’s where the link goes?” Insert your checked link beside the comment. The wording leaves the destination open for confirmation."
      ]
    },
    {
      label: "The review",
      title: "Change just the state",
      body: [
        "Switch to a cart with three items. The same comment no longer applies. If you also want to flag the quantity controls, start a separate note with its own link. That lets the designer resolve one issue while the other stays open."
      ]
    }
  ],
  cta: [
    "Follow your",
    "own link.",
    "Open the reference without using your recent history. Can you reach the exact screen using only the words in the comment?"
  ],
  related: [
    "A298",
    "A196"
  ]
};
