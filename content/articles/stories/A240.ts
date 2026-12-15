import type { StorySource } from "./types";

export const story240: StorySource = {
  id: "A240",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Claude on Mac",
  headline: [
    "Claude dictation or Wispr Flow",
    "for a reusable prompt?"
  ],
  summary: "For a prompt that stays in Claude, try quick entry dictation on macOS 14 or later. Wispr Flow can also start a fresh take in another supported text field. For an exact copy of a revised prompt, copy the draft before sending it.",
  cover: {
    type: "comparison",
    title: "Where do the words go?",
    criterion: "Check",
    options: [
      {
        label: "Claude quick entry"
      },
      {
        label: "Wispr Flow on Mac"
      }
    ],
    rows: [
      {
        label: "Start",
        values: [
          "Open quick entry. Use enabled Caps Lock dictation.",
          "Focus Claude’s input and hold the Flow key."
        ]
      },
      {
        label: "Revise",
        values: [
          "Stop. Replace 12 with 8 before sending.",
          "Release. Check and change the number in the draft."
        ]
      },
      {
        label: "Notes",
        values: [
          "Copy the checked draft for an exact match.",
          "Copy it too, or dictate a different note directly."
        ]
      }
    ]
  },
  lead: "A prompt says “Give me twelve names for a neighborhood bakery.” Then you remember there are only eight empty spaces on the ballot. Your project notebook needs to show exactly what you asked.",
  chapters: [
    {
      label: "In Claude",
      title: "Make two drafts without sending",
      body: [
        {
          intro: "Check your installed Claude Desktop and Flow versions in About. For the Mac workflow described in",
          link: "https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac",
          label: "Claude’s quick entry guide",
          outro: ", enable the shortcut and opt into Caps Lock voice input in Settings → Desktop app. Voice dictation requires macOS 14 or later and takes over the usual Caps Lock behavior."
        },
        "Double-tap Option with the default binding. Press Caps Lock once, say the bakery request and press it again to stop. Change “twelve” or “12” to “eight”. Copy the revised line into Notes. Leave the send arrow alone.",
        {
          intro: "Clear the practice input. With",
          link: "https://docs.wisprflow.ai/articles/6409258247-starting-your-first-dictation",
          label: "Wispr Flow",
          outro: ", click the same field and hold the configured push-to-talk key. Speak and release. Flow needs a connection. Correct the number in the resulting text and paste a copy below the first line in Notes. If an overlay won’t accept insertion, repeat in Claude’s main composer and record the different destination."
        }
      ]
    },
    {
      label: "Outside the chat",
      title: "Which window should keep the next line?",
      body: [
        "Put the caret on a fresh line in Notes. Try Flow there with “Leave space for two handwritten suggestions.” Claude quick entry would put that thought into a Claude prompt instead. To use that route, copy it out before sending and clear the draft.",
        "These are different jobs. A second dictation can be useful for the private reminder but can introduce differences into a record of the original request.",
        "If you’re building the ballot in a code editor, you can reuse the eight-name request in its chat box. Changing the number of fields in the form itself takes an edit to the code."
      ]
    }
  ],
  cta: [
    "Check the",
    "ballot size.",
    "Find both bakery requests in Notes. Each should ask for eight names, with the private reminder on its own line."
  ],
  related: [
    "A242",
    "A237"
  ]
};
