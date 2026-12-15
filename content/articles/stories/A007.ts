import type { StorySource } from "./types";

export const story007: StorySource = {
  id: "A007",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  updatedAt: "2026-12-15T16:22:09Z",
  topic: "Windows 10",
  headline: [
    "Set up dictation",
    "on Windows 10"
  ],
  summary: "Windows 10 includes free online dictation. Click in Notepad, press Win + H and speak. With US English input, say “Stop dictation” to finish. On an x64 PC, Wispr Flow Free offers a hold shortcut with a weekly allowance.",
  cover: {
    type: "flowchart",
    title: "A Windows 10 test with US English input",
    steps: [
      {
        label: "Version",
        detail: "Run winver and check for Windows 10."
      },
      {
        label: "Speech",
        detail: "Check Privacy → Speech, a working microphone and internet access."
      },
      {
        label: "Record",
        detail: "Click in Notepad, press Win + H and wait for the toolbar to listen before speaking."
      },
      {
        label: "Stop",
        detail: "Say “Stop dictation” and edit a word in the note."
      }
    ]
  },
  lead: "The help page in the next tab says “Privacy & security.” Your PC only has “Privacy.” Before looking for a missing feature, check which version those instructions describe.",
  chapters: [
    {
      label: "The right settings",
      title: "Confirm the system and language",
      body: [
        "Press Win + R, type winver and press Enter. Close the version window after reading it. For Windows 11, use the separate Windows 11 guide below.",
        {
          intro: "On Windows 10, open Start → Settings → Privacy → Speech. Check",
          link: "https://support.microsoft.com/en-us/windows/privacy/speech-voice-activation-inking-typing-and-privacy",
          label: "Online speech recognition",
          outro: ". Enable it only if permitted. If it’s locked or your work cannot go to an online service, stop and ask for an approved alternative."
        },
        "Under Settings → System → Sound, check the selected input and test your microphone. Pick English (United States) in the taskbar input selector for this exercise. If needed, check which input languages are installed first."
      ]
    },
    {
      label: "The toolbar",
      title: "Make a packing list",
      body: [
        {
          intro: "In an empty Notepad file press Win + H. When the toolbar is listening, say “Pack the folding table” and then “Stop dictation.” Confirm the microphone is no longer listening. See the Windows 10 section of",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Microsoft’s dictation instructions",
          outro: " for other supported languages and commands."
        },
        "Replace “folding” with “round.” If the toolbar opened but nothing arrived, check the connection, the input test and microphone access under Privacy → Microphone. If the panel never opened, check the version, keyboard and whether your administrator allows online speech."
      ]
    },
    {
      label: "Free options",
      title: "Which free option fits this PC?",
      body: [
        "Win + H comes with Windows 10 and needs an internet connection. You can try it without signing up for a dictation plan. Microsoft lists several input languages, including French and Spanish. The Windows 10 voice commands in its guide require US English.",
        {
          intro: "For a hold shortcut, check System type under Settings → System → About.",
          link: "https://docs.wisprflow.ai/articles/1036674442-supported-devices-and-system-requirements",
          label: "Wispr Flow for Windows",
          outro: " lists Windows 10 on x64. If that matches your PC, use the same Notepad file. Hold your Flow shortcut, repeat “Pack the folding table” and release. Check the last word before you edit the shape."
        },
        {
          intro: "Flow also needs",
          link: "https://docs.wisprflow.ai/articles/4048537120",
          label: "an internet connection",
          outro: " and supports dictation in over 100 languages. Check that yours is listed and try a real item name before switching."
        },
        {
          intro: "After any trial, check the",
          link: "https://docs.wisprflow.ai/articles/4760791189-free-tier-weekly-word-cap-and-bonus-words-remove-desktop-trial-experiment",
          label: "Flow Free weekly allowance",
          outro: " in your account. For occasional lists, either route may cover the job. For a week of long reports, count the drafts too. If you need to work offline, look for a tool with a downloaded model and test it after disconnecting."
        }
      ]
    },
    {
      label: "Another program",
      title: "Take the list with you",
      body: [
        "When the note works, try a spare line in your actual packing document. If only that field fails, keep the note and copy it where allowed. Check OS support and publisher details before installing any separate dictation software on a legacy PC."
      ]
    }
  ],
  cta: [
    "Change the",
    "table shape.",
    "Make sure the final packing list calls for one round table and contains no spoken stop command."
  ],
  related: [
    "A006",
    "A088"
  ]
};
