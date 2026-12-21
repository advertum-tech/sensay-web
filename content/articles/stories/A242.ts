import type { StorySource } from "./types";

export const story242: StorySource = {
  id: "A242",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-21T15:18:30Z",
  topic: "Claude Desktop",
  headline: [
    "Dictate and edit a prompt",
    "in Claude Desktop"
  ],
  summary: "On macOS 14 or later, Claude Desktop’s quick entry can take dictation through an optional Caps Lock shortcut. Stop recording before editing. On Windows 11, try Win + H in Claude’s regular message box. Review the recipient in the prompt before sending. Dictating into Claude Code in a terminal has its own guide, linked at the start of the steps.",
  cover: {
    type: "flowchart",
    title: "A Mac quick entry draft",
    steps: [
      {
        label: "Start",
        detail: "Enable quick entry and voice input. Double-tap Option with the default binding."
      },
      {
        label: "Speak",
        detail: "Press Caps Lock once. Ask for a shorter email."
      },
      {
        label: "Edit",
        detail: "Press Caps Lock again. Change the audience in the prompt."
      },
      {
        label: "Send",
        detail: "Read the edited request and use the send arrow only when ready."
      }
    ]
  },
  lead: "You’re about to ask Claude to shorten an email for the trustees. This version is actually going to volunteers who have never seen the building.",
  chapters: [
    {
      label: "Mac shortcut",
      title: "Keep the prompt open",
      body: [
        "The steps in this section and the next are for the Claude Desktop app on a Mac. For Windows 11, see the last section.",
        {
          intro: "If you dictate into Claude Code in a terminal rather than the desktop app, follow",
          storyId: "A224",
          label: "voice input for Claude Code and other terminal chats",
          outro: " instead."
        },
        {
          intro: "Follow",
          link: "https://support.claude.com/en/articles/12626668-use-quick-entry-with-claude-desktop-on-mac",
          label: "Anthropic’s quick entry instructions",
          outro: " for Claude Desktop on Mac. Open Settings → Desktop app, or Settings → System under This computer in older layouts. Enable quick entry and opt into Caps Lock voice input. This changes how that key works."
        },
        "Double-tap Option unless you changed the shortcut. Press Caps Lock once. Say “Shorten this email to two sentences for the trustees. Keep the entrance directions.” Press Caps Lock again to stop. If microphone access is requested, grant it only if appropriate and confirm the text appears."
      ]
    },
    {
      label: "The correction",
      title: "Replace the reader before you attach the email",
      body: [
        "Select “the trustees” in the draft and type “first-time volunteers”. If Claude captured a different phrase, replace the whole audience description. Add the source text after the instructions using paste.",
        {
          label: "Practice email",
          template: "Work on the main lobby starts this week. Please use the side entrance on Alder Street. The desk inside that door will be staffed from nine."
        },
        "Read the prompt and the email together. If the audience and street are right, click the send arrow when you want an answer. This submits a request to Claude. You still decide what to put in the email."
      ]
    },
    {
      label: "Other keyboards",
      title: "Use the regular message field",
      body: [
        {
          intro: "The quick entry steps above are for Mac. On Windows 11, click inside a new Claude message, use",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Win + H",
          outro: " while online and stop with the microphone control. On a Mac where you want to keep Caps Lock, click in the message box, press the Dictation shortcut shown in System Settings → Keyboard → Dictation and stop with Escape."
        },
        "Verify the prompt is editable before adding the source. If the box stays empty, try the same words in a blank note and paste the checked request."
      ]
    }
  ],
  cta: [
    "Read it as",
    "a volunteer.",
    "Can a first-time visitor still find the Alder Street entrance in the shortened version?"
  ],
  related: [
    "A240",
    "A152"
  ]
};
