import type { StorySource } from "./types";

export const story356: StorySource = {
  id: "A356",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Work and home",
  headline: [
    "Keep work and personal dictation",
    "separate on one computer"
  ],
  summary: "If your workplace allows both uses, give each its own computer login, speech service account where applicable and document storage. Check both histories with harmless phrases. Separate logins alone tell you little about a shared online account.",
  cover: {
    type: "comparison",
    title: "Two logins on a Mac where both uses are allowed",
    criterion: "Check",
    options: [
      {
        label: "Personal"
      },
      {
        label: "Work"
      }
    ],
    rows: [
      {
        label: "Computer user",
        values: [
          "Home",
          "Office"
        ]
      },
      {
        label: "Speech service",
        values: [
          "Personal account or device setup",
          "Approved work account and processing route"
        ]
      },
      {
        label: "History test",
        values: [
          "See the pear tart only",
          "See the paper order only"
        ]
      }
    ]
  },
  lead: "A recipe turns up in the list of recent dictations while you’re writing a work memo. You close the list. That night, can you see the memo from the kitchen?",
  chapters: [
    {
      label: "Before switching",
      title: "Name the destination of your voice",
      body: [
        "Check whether the device may hold personal files and whether your job permits the particular speech service for your material. If either answer is unclear, keep the affected activity off that setup.",
        {
          intro: "On a Mac, an administrator can use",
          link: "https://support.apple.com/en-gb/guide/mac-help/mchl3e281fc9/26/mac/26",
          label: "Users & Groups",
          outro: " to set up separate users. In each login, check the account in your editor and the destination folder as well as any sign-in inside the speech tool."
        },
        {
          intro: "With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hosted recognition sends recordings to a speech service. On Mac and Linux the Local option points to a server you supply. Verify who runs it and where it is. This example uses separate computer users, with no need for a profile switch inside Sensay."
        }
      ]
    },
    {
      label: "Two histories",
      title: "Visit Home twice",
      body: [
        "In Home, dictate “Bake the pear tart” in a personal test note. Look for that line in the tool’s recent entries. In Sensay on Mac, choose History from the menu bar menu. Save and close your work, then log out.",
        "In Office, check for the tart before dictating “Order more paper” in an approved practice document. Confirm the paper entry appears. Log back into Home and check for the paper order. Look in both the speech history and your editor’s recent files.",
        "If the paper turns up at home, pause work dictation and check for a shared account or synced folder. If neither phrase appears anywhere, this test tells you nothing about history separation. Even two clean lists leave service retention and device administration to verify separately."
      ]
    }
  ],
  cta: [
    "Trace the",
    "paper order.",
    "In your work login, find the account that owns the test document and the service that received your sample."
  ],
  related: [
    "A344",
    "A074"
  ]
};
