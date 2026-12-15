import type { StorySource } from "./types";

export const story237: StorySource = {
  id: "A237",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Voice coding",
  headline: [
    "Voice coding tools",
    "for prompts and edits"
  ],
  summary: "For a spoken question in VS Code, use dictation. For selecting a particular token by voice, try Cursorless with a supported voice setup such as Talon. Check identifiers and parentheses character by character before treating a spoken edit as code.",
  cover: {
    type: "comparison",
    title: "Three jobs in a practice file",
    criterion: "Check",
    options: [
      {
        label: "Dictation and keyboard"
      },
      {
        label: "Cursorless with voice commands"
      }
    ],
    rows: [
      {
        label: "Prompt",
        values: [
          "Dictate the question into a draft.",
          "Use a separate dictation mode for prose."
        ]
      },
      {
        label: "Function call",
        values: [
          "Type the exact punctuation you need.",
          "Target the name. Verify the parentheses separately."
        ]
      },
      {
        label: "Edit",
        values: [
          "Select the intended occurrence by hand.",
          "Use the visible mark to select a token before replacing it."
        ]
      }
    ]
  },
  lead: "There are two calls to formatDate() on your screen. Only the second should become formatTime(). A good transcript of “change the second one” leaves both calls untouched.",
  chapters: [
    {
      label: "The question",
      title: "Start with an editable prompt",
      body: [
        {
          intro: "In a VS Code version with",
          link: "https://code.visualstudio.com/docs/configure/accessibility/voice",
          label: "built-in dictation",
          outro: ", use the chat input’s dictation microphone and ask “Which call formats the time in the second row?” Stop before submitting. If you prefer a desktop tool, hold your Sensay shortcut in a plain note, dictate the question and release. Hosted recognition sends audio over the network. Review it before pasting into chat."
        }
      ]
    },
    {
      label: "The symbols",
      title: "Work in an unsaved text buffer",
      body: [
        "Type formatDate() twice on separate lines. On a third line try dictating “format date open parenthesis close parenthesis”. Compare against the exact first line. Look for an unwanted space, a lowercase d and whether both parentheses survived. Type the punctuation manually if a word was inserted instead."
      ]
    },
    {
      label: "The edit",
      title: "Select a target before you change it",
      body: [
        {
          intro: "With Cursorless and its voice integration configured, look for the mark over the identifier in the second line. The",
          link: "https://www.cursorless.org/docs/",
          label: "Cursorless command guide",
          outro: " uses “take air” to select a token marked with a plain a. Use the spoken form for the actual mark, including its color or shape if present."
        },
        "Check the selection before typing formatTime. If the parentheses are selected too, include them in the replacement or refine the selection. With ordinary dictation, use the mouse or editor selection commands for this part. Speaking a prompt into Sensay won’t perform the edit.",
        "Keep basic dictation if most of your work is explaining intent. A targeting tool earns its setup when it saves you moving through repeated expressions."
      ]
    }
  ],
  cta: [
    "Compare the",
    "two calls.",
    "The first should still read formatDate() and the second formatTime(). Neither line needs to run."
  ],
  related: [
    "A026",
    "A027"
  ]
};
