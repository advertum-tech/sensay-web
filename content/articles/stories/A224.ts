import type { StorySource } from "./types";

export const story224: StorySource = {
  id: "A224",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Terminal chats",
  headline: [
    "Dictate a question",
    "for a terminal AI chat"
  ],
  summary: "Use an editable draft outside the terminal. Transfer a single checked line only if you can identify the chat input, confirm that pasting leaves it unsent and confirm the client cannot take actions in this mode. If any of those checks fails, keep the question in the draft.",
  cover: {
    type: "flowchart",
    title: "Where is the cursor?",
    steps: [
      {
        label: "Identify",
        detail: "Confirm a chat that cannot take actions and leaves pasted text unsent. Otherwise stay in the note."
      },
      {
        label: "Compose",
        detail: "Dictate one question in a separate note. Remove line breaks."
      },
      {
        label: "Recheck",
        detail: "Confirm chat and permissions again. Paste only into a known draft field."
      },
      {
        label: "Read",
        detail: "Check the full unsent line before choosing whether to send."
      }
    ]
  },
  lead: "The assistant has just said goodbye. There’s still a blinking cursor in the same window. It may now belong to a shell. The fact that you were chatting a second ago tells you very little about what will receive your next words.",
  chapters: [
    {
      label: "Before the handoff",
      title: "Give yourself a place to edit",
      body: [
        "Use your client’s help to check its input and permission modes. Choose a conversation where the client cannot take actions if you only want an explanation. A request to “just explain” is no substitute for that setting.",
        {
          intro: "Move to a fresh note outside the terminal. If you use Sensay in hold mode, focus the note, hold the recording shortcut, say “Why might two timestamps represent the same instant?” and release. Stay there until you can read the entire sentence. See the",
          link: "https://www.sensay.app/facts",
          label: "desktop dictation overview",
          outro: " for the gesture."
        }
      ]
    },
    {
      label: "At the boundary",
      title: "Read the prompt again",
      body: [
        "Copy just the question without a trailing newline. Check for the client’s chat label and the expected permission mode again. Only paste if the client documents a chance to edit before submission. Verify the last word and punctuation on screen before you send.",
        "If you see a shell prompt, a confirmation request or a disconnected session, leave the clipboard alone. Continue in an approved chat with a familiar draft box instead."
      ]
    }
  ],
  cta: [
    "Wait for the",
    "right field.",
    "If the agent has exited while you were speaking, keep the note. You can reopen the chat without repeating your question."
  ],
  related: [
    "A025",
    "A140"
  ]
};
