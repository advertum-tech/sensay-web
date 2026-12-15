import type { StorySource } from "./types";

export const story072: StorySource = {
  id: "A072",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Mac updates",
  headline: [
    "Dictation broke",
    "after a macOS update"
  ],
  summary: "Compare the last working macOS and app versions with the current pair. Check the selected mic, then the settings for the voice feature you actually use. Change one thing at a time and retry in the original field.",
  cover: {
    type: "mind-map",
    title: "What changed since the last good sentence?",
    topic: "After the update",
    branches: [
      {
        label: "Versions",
        detail: "Record macOS and the dictation app, before and after if known."
      },
      {
        label: "Devices",
        detail: "Check the selected input and watch its level while speaking."
      },
      {
        label: "Access",
        detail: "Review the permissions the app documents. For Apple Dictation check Keyboard settings."
      }
    ]
  },
  lead: "Imagine a novelist whose usual shortcut stopped adding words after a Mac update. She also unplugged her desk microphone to make room for a backup drive. Both events went into the same evening’s work.",
  chapters: [
    {
      label: "The record",
      title: "Keep the last good pair",
      body: [
        {
          intro: "Save your draft. Find the current version under Apple menu →",
          link: "https://support.apple.com/en-ie/109033",
          label: "About This Mac",
          outro: ". Add the dictation app’s version from its About window if available. For built-in Dictation, the macOS version is enough."
        },
        "Use an earlier screenshot or support note for the old versions. If you only know “worked on Tuesday,” keep that wording. A change to both the app and macOS leaves two possible sources of trouble."
      ]
    },
    {
      label: "The microphone",
      title: "Repeat a line in the manuscript",
      body: [
        "In a safe copy, type and erase a letter in the same paragraph. If that fails, restore editing access first. Under System Settings → Sound → Input, watch the level as you say “The orchard was empty.” If your usual device is missing, reconnect it or select an available microphone.",
        "Try the line by voice back in that paragraph. If reconnecting the desk mic restores it, record that result alongside the two versions. You have a way to resume work and little reason to change permissions."
      ]
    },
    {
      label: "The listener",
      title: "Follow the setting for your tool",
      body: [
        {
          intro: "For Apple Dictation check System Settings → Keyboard → Dictation, including the shortcut and language. If Voice Control is on, it handles dictation.",
          link: "https://support.apple.com/en-gb/guide/mac-help/-mchlc480652b/mac",
          label: "Apple’s troubleshooting steps",
          outro: " also cover the connection needed for some setups."
        },
        {
          intro: "For a trusted third-party app check Privacy & Security →",
          link: "https://support.apple.com/en-gw/guide/mac-help/mchla1b1e1fe/mac",
          label: "Microphone",
          outro: ". If it produces text in its own history but cannot insert it, check Accessibility there only if the app requires it."
        },
        "Retry the orchard line after each change. If a new note works and the manuscript still fails, include that split, both version pairs and the last working date when contacting support. Leave the manuscript out."
      ]
    }
  ],
  cta: [
    "Finish the",
    "version note.",
    "Add one result from the manuscript field, such as “Speech returned when I reconnected the desk mic.”"
  ],
  related: [
    "A041",
    "A068"
  ]
};
