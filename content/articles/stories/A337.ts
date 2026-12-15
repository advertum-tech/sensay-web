import type { StorySource } from "./types";

export const story337: StorySource = {
  id: "A337",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Shared PCs",
  headline: [
    "Set up separate spaces",
    "for dictation on a shared PC"
  ],
  summary: "Give each person a Windows account and a separate sign-in for any service that syncs notes or history. Test preferences, recent documents and saved transcripts in both directions with harmless phrases. A different desktop alone can’t establish where the app stores its data.",
  cover: {
    type: "comparison",
    title: "A Windows 11 household test",
    criterion: "Check",
    options: [
      {
        label: "Jo’s account"
      },
      {
        label: "Kai’s account"
      }
    ],
    rows: [
      {
        label: "Preference to try",
        values: [
          "English input",
          "Spanish input"
        ]
      },
      {
        label: "Private test note",
        values: [
          "Blue kettle",
          "Taza roja"
        ]
      },
      {
        label: "Expected history if enabled",
        values: [
          "Jo’s phrase only",
          "Kai’s phrase only"
        ]
      },
      {
        label: "Warning sign",
        values: [
          "Kai’s phrase is visible",
          "Jo’s phrase is visible"
        ]
      }
    ]
  },
  lead: "Imagine two people taking turns at the kitchen computer. Kai opens the dictation app and recognizes Jo’s grocery list. The background picture has changed. The account inside the app still has Jo’s initials.",
  chapters: [
    {
      label: "Accounts",
      title: "Separate the two sign-ins",
      body: [
        {
          intro: "On a home PC you manage, go to Settings → Accounts → Other users → Add account. Follow",
          link: "https://support.microsoft.com/en-us/windows/security/identity-signin/manage-user-accounts-in-windows",
          label: "Microsoft’s instructions for adding a user",
          outro: ". Give each person their own sign-in. Use a standard account for everyday work where possible."
        },
        "In each session, check the name in the notes app and the dictation app if either requires a login. Avoid shared folders for private notes. If both languages are available, Jo can select English and Kai Spanish. Choose a different preference you can recognize if you use the same language."
      ]
    },
    {
      label: "A round trip",
      title: "Look for the other person’s words",
      body: [
        {
          intro: "Have Jo dictate “Blue kettle” into a new private note. Save it. If the tool keeps a transcript history, first confirm the line appears there. Save other work and",
          link: "https://support.microsoft.com/en-us/accounts-billing/security/user-account-access-in-windows",
          label: "sign out of Windows",
          outro: " through Start and the account picture."
        },
        "Kai signs in and checks the input preference, recent notes and any history for Jo’s phrase. Repeat with “Taza roja” from Kai’s account and look again from Jo’s. If a preference follows the device, plan to reset it each time.",
        "If either phrase crosses over, pause private use and check for a shared service login, synced folder or device-wide history. An empty list in both accounts tells you little if neither original was ever listed. This test covers what ordinary users can see in the places you checked."
      ]
    }
  ],
  cta: [
    "Compare the",
    "account names.",
    "Check which profile is active inside the notes app after the next Windows sign-in."
  ],
  related: [
    "A349",
    "A332"
  ]
};
