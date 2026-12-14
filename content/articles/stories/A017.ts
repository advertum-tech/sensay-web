import type { StorySource } from "./types";

export const story017: StorySource = {
  id: "A017",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Telegram Desktop",
  headline: [
    "Dictate a Telegram reply",
    "on your computer"
  ],
  summary: "Open Saved Messages in Telegram Desktop and dictate a harmless test sentence into its text box. Stop dictation and edit one word. For a real reply, open the destination chat and verify its name and recent messages before you paste or dictate anything there.",
  cover: {
    type: "flowchart",
    title: "A rehearsal in Telegram",
    steps: [
      {
        label: "Saved Messages",
        detail: "Put the cursor in your own message box."
      },
      {
        label: "One line",
        detail: "Start desktop dictation, say a test phrase and stop."
      },
      {
        label: "Edit",
        detail: "Change a word and clear the test draft."
      },
      {
        label: "Destination",
        detail: "Read the chat name and recent context before entering a reply."
      }
    ]
  },
  lead: "Two group chats have the same photo of a sailboat. One is for the race crew. The other is for people volunteering at the dock. “Bring the yellow flags” belongs with the volunteers.",
  chapters: [
    {
      label: "A practice space",
      title: "Start with a color",
      body: [
        {
          intro: "Find",
          link: "https://telegram.org/blog/new-saved-messages-and-9-more",
          label: "Saved Messages",
          outro: " in Telegram Desktop. Check the header, then click in the empty message field. Keep the example harmless."
        },
        {
          intro: "Telegram can",
          link: "https://core.telegram.org/api/drafts",
          label: "sync drafts",
          outro: " across devices, even when you haven’t sent them."
        },
        {
          intro: "On a Mac with",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Apple Dictation",
          outro: " enabled, use the shortcut shown under System Settings → Keyboard → Dictation. Wait for the listening indicator, say “Bring the blue flags” and press Escape to stop. If Voice Control is active, use its Dictation mode instead."
        },
        "Replace “blue” with “yellow.” A voice clip won’t let you do that. Clear your practice line without sending. If the box stayed empty, repeat the dictation in a blank local note using the same method, including Voice Control if active. Copy the sentence once you’ve corrected it."
      ]
    },
    {
      label: "The real reply",
      title: "Read one message above yours",
      body: [
        "Open the dock group. Check its name and look for the question about supplies. If the conversation is about starting positions, go back and find the volunteers. When both clues match, re-dictate the corrected line or paste your checked note into an empty field.",
        "If you need to reply to a particular message, use its Reply action first and inspect the quoted text. An old draft in that chat may be worth keeping. Save it separately before replacing anything."
      ]
    }
  ],
  cta: [
    "Look for",
    "yellow.",
    "Read the color, the group name and any quoted question together. You can still change all three choices before sending."
  ],
  related: [
    "A004",
    "A056"
  ]
};
