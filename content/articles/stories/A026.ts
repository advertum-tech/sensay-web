import type { StorySource } from "./types";

export const story026: StorySource = {
  id: "A026",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Developer tools",
  headline: [
    "Dictation in VS Code",
    "and across desktop apps"
  ],
  summary: "Try VS Code’s built-in dictation if your version, platform and AI settings support it. For the same recording gesture in VS Code and another app, test a desktop tool in both fields. Check that you can edit the words in each place.",
  cover: {
    type: "comparison",
    title: "Where do you need the words?",
    criterion: "Check",
    options: [
      {
        label: "VS Code dictation"
      },
      {
        label: "Desktop tool such as Sensay"
      }
    ],
    rows: [
      {
        label: "Availability",
        values: [
          "Check AI features, dictation.enabled and platform support. Allow the initial model download.",
          "Check installation approval, microphone access and insertion permissions."
        ]
      },
      {
        label: "Start",
        values: [
          "In a writable editor run Voice: Start Dictation in Editor.",
          "Focus a text field and hold the configured recording shortcut."
        ]
      },
      {
        label: "Finish",
        values: [
          "Stop with the editor microphone and check the text.",
          "Release and wait. Test each destination separately."
        ]
      }
    ]
  },
  lead: "Your release note starts in a Markdown file. The next sentence belongs in an email to the people who will try the release. You can learn quite a lot about your setup by giving each sentence a different verb.",
  chapters: [
    {
      label: "In the editor",
      title: "Write the change",
      body: [
        "Open a new writable text file. In the Command Palette, look for “Voice: Start Dictation in Editor.” Grant microphone access if appropriate. When listening starts, say “The preview now keeps your zoom level.” Stop with the microphone control. Replace “keeps” with “remembers.”",
        {
          intro: "The",
          link: "https://code.visualstudio.com/docs/configure/accessibility/voice",
          label: "VS Code voice guide",
          outro: " describes built-in dictation with AI features enabled and dictation.enabled on. The desktop model needs a first download. Its listed platforms include Windows x64 and Arm64, Apple silicon Macs and Linux x64 and Arm64 with glibc 2.34 or later."
        },
        "If the command is missing, check those conditions and your installed version. For Intel Macs, 32-bit or Arm32 systems and musl Linux, Microsoft points to the VS Code Speech extension. Check that the extension supports your version before installing it. Voice Mode is for talking with an agent."
      ]
    },
    {
      label: "Across the desk",
      title: "Ask for a check",
      body: [
        {
          intro: "If you already use",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", leave the editor mic off. Repeat the first line with its hold shortcut in a fresh document. Wait for insertion, then open a blank email draft without recipients."
        },
        "Click in the email body. Hold the shortcut and dictate “Please check the zoom after reopening a preview.” Release it and keep the draft active until the words appear. Replace “a preview” with “the preview” there.",
        "If either field stays empty, look for the matching transcript in History if available. Copy it before using Paste where allowed. Check for a late arrival first. Count this as a manual transfer when comparing the two tools."
      ]
    }
  ],
  cta: [
    "Keep or",
    "switch?",
    "If you only need the release note and can edit “remembers,” you’re done. For daily email too, check that the second line starts with “Please” in the draft."
  ],
  related: [
    "A002",
    "A014"
  ]
};
