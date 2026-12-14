import type { StorySource } from "./types";

export const story316: StorySource = {
  id: "A316",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Browser forms",
  headline: [
    "Voice typing in a browser",
    "without an extension"
  ],
  summary: "Click in an editable web field and start your computer’s dictation shortcut. On Windows 11, use Win + H with an internet connection and online speech allowed. A site’s own voice button is a separate way to record and may request microphone access.",
  cover: {
    type: "comparison",
    title: "Who starts the microphone?",
    criterion: "Check",
    options: [
      {
        label: "System dictation"
      },
      {
        label: "A browser extension"
      }
    ],
    rows: [
      {
        label: "Start",
        values: [
          "Focus the field and use the OS shortcut.",
          "Use the installed extension’s controls on a supported page."
        ]
      },
      {
        label: "Access",
        values: [
          "Check the system’s speech and microphone settings.",
          "Check extension permissions and permissions for the site."
        ]
      },
      {
        label: "No installs allowed",
        values: [
          "Try the built-in tool if your policy permits it.",
          "Leave the extension uninstalled."
        ]
      }
    ]
  },
  lead: "The grant application has a big description box, a small search box and a microphone icon beside Search. You want to fill the description. Clicking the most visible microphone could start a completely different task.",
  chapters: [
    {
      label: "First try",
      title: "Put a word in the right box",
      body: [
        "In a disposable form, type “Project” in the description box. Leave the cursor after it and add a space. If you can’t type there, check that the form is open for editing.",
        {
          intro: "With a working microphone and English input, start",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows voice typing",
          outro: ". Wait for Listening, say “Community garden” and click the Windows microphone to stop."
        },
        {
          intro: "On a Mac with",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Apple Dictation",
          outro: " enabled, use the shortcut in Keyboard settings and stop with Escape. If Voice Control is running, use its Dictation mode instead."
        },
        "Check that the garden appears beside “Project” and Search is still empty. Keep the form unsent."
      ]
    },
    {
      label: "A permission prompt",
      title: "Which feature did you start?",
      body: [
        {
          intro: "The browser may ask about microphone access when a site wants to capture audio. See",
          link: "https://support.google.com/chrome/answer/2693767?hl=en",
          label: "Chrome’s microphone controls",
          outro: ". If you clicked the site’s Search microphone by mistake, cancel the request. If access was already granted and Search started listening, stop it with its own control. If you cannot confirm it stopped, close the practice page before speaking. You don’t need to give that page audio access just to try OS dictation."
        },
        "If the OS tool works in a plain note but the dictated words never appear after “Project”, return to that box and try typing again. If permitted, paste a short draft from the note. For a managed device, ask IT before changing restrictions or using online recognition for real grant details."
      ]
    }
  ],
  cta: [
    "Check",
    "the search box.",
    "It should still be empty. Delete the practice entry before opening the real application."
  ],
  related: [
    "A006",
    "A364"
  ]
};
