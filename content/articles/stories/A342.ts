import type { StorySource } from "./types";

export const story342: StorySource = {
  id: "A342",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Privacy",
  headline: [
    "Check a dictation app’s",
    "privacy claims before installing"
  ],
  summary: "Look up the exact feature, follow the recording and the resulting text separately, then check which settings control each destination. Record any missing answers before you install the app or give it real speech.",
  cover: {
    type: "flowchart",
    title: "Follow one sentence",
    steps: [
      {
        label: "Feature",
        detail: "Name the app, platform and mode you plan to use."
      },
      {
        label: "Policy",
        detail: "Find what leaves the device, who receives it and what they keep."
      },
      {
        label: "Settings",
        detail: "Match the documented route to the default and optional switches."
      },
      {
        label: "Decision",
        detail: "List unresolved questions before using real material."
      }
    ]
  },
  lead: "A product can say it stores no audio and still send every sentence to a server. Those two statements answer different questions. A purchasing note that just says “private” loses both answers.",
  chapters: [
    {
      label: "The fine print",
      title: "Find the verb",
      body: [
        "Search the product’s privacy notice and feature help for “send”, “retain”, “history” and “improve”. Record the date and feature beside each quote. Check whether a setting changes processing or just the use of samples for improvement.",
        {
          intro: "For example, the",
          link: "https://support.microsoft.com/en-us/word/dictate-your-documents-in-word-for-the-web",
          label: "Word for the web Dictate help",
          outro: " says speech goes to Microsoft for processing and the dictation service does not store audio or transcribed text. Your saved document has its own destination. Include it in the note."
        }
      ]
    },
    {
      label: "The route",
      title: "Read a server address as a destination",
      body: [
        {
          intro: "For",
          link: "https://www.sensay.app/facts",
          label: "Sensay on macOS and Linux",
          outro: ", hosted recognition sends the recording to a speech service. Local lets you specify a compatible server you run. An address on another machine still sends audio across a network. Ask who operates that machine and what its logs retain."
        },
        {
          label: "One feature per entry",
          template: "Product, platform, version, feature, mode and review date —\nAudio goes to —\nTranscript, cleanup and saved draft go to —\nRetention and deletion for each —\nSource, exact wording and setting checked —\nStill unknown —"
        }
      ]
    },
    {
      label: "The settings",
      title: "Leave blanks visible",
      body: [
        "Before installing, compare the setup guide with the policy. If the guide never shows the default, write “default unknown”. Ask the provider for that detail. If an evaluation is approved later, compare the installed settings with your note using a made-up sentence. A successful offline trial alone cannot tell you what gets sent after reconnecting."
      ]
    }
  ],
  cta: [
    "Circle one",
    "unanswered question.",
    "Can you name who receives audio when you turn on the optional cleanup feature? Check whether it takes text alone."
  ],
  related: [
    "A344",
    "A147"
  ]
};
