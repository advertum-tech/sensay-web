import type { StorySource } from "./types";

export const story224: StorySource = {
  id: "A224",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  updatedAt: "2026-12-15T16:22:09Z",
  topic: "Terminal chats",
  headline: [
    "Voice input for Claude Code",
    "and other terminal chats"
  ],
  summary: "In Claude Code on Mac, use /voice hold in the chat prompt and check that autoSubmit is off. Hold Space to speak and release to review. If you cannot identify the prompt or confirm what release does, dictate into a note first.",
  cover: {
    type: "flowchart",
    title: "Moving a question from a note into a terminal chat",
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
      label: "Claude Code",
      title: "Dictate into Claude Code on a Mac",
      body: [
        "Find the Claude Code conversation and its message input. A shell waiting for a command can have a very similar cursor. If the conversation has closed, keep the question in a note. Only use the following slash command inside Claude Code.",
        {
          intro: "For",
          link: "https://code.claude.com/docs/en/voice-dictation",
          label: "Claude Code voice dictation",
          outro: ", use a local terminal signed in with a Claude.ai account. Audio goes to Anthropic for transcription. In the prompt, enter /voice hold. Check microphone access for your terminal on macOS. An SSH session or a direct API key won’t work for this feature."
        },
        "Before speaking, confirm that automatic submission is off in your voice settings. Tap mode and the autoSubmit option can send a prompt when recording ends. If you need a review step and cannot confirm the setting, use the separate note below.",
        "With the default hold binding, hold Space until the listening indicator appears. Say “Why do these timestamps represent the same instant in” and release. Type the file path and question mark yourself. Your draft should read like this.",
        {
          label: "One unsent line",
          template: "Why do these timestamps represent the same instant in src/time/format.ts?"
        },
        "Check both slashes in the path, the .ts extension and the final question mark. Keep it on one logical line without a trailing Return. Leave the draft unsent until you have checked what the client is allowed to do."
      ]
    },
    {
      label: "Before the handoff",
      title: "Use a separate note when the controls are uncertain",
      body: [
        "Use your client’s help to check its input and permission modes. Choose a conversation where the client cannot take actions if you only want an explanation. A request to “just explain” is no substitute for that setting.",
        {
          intro: "Move to a fresh note outside the terminal. If you use Sensay in hold mode, focus the note, hold the recording shortcut, say “Why do these timestamps represent the same instant in” and release. Wait for the words, then type the path and question mark from the example. See the",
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
    "A026",
    "A228"
  ]
};
