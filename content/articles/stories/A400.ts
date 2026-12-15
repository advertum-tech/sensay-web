import type { StorySource } from "./types";

export const story400: StorySource = {
  id: "A400",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Microsoft 365",
  headline: [
    "Where to find Dictate",
    "in Microsoft 365"
  ],
  summary: "With a Microsoft 365 subscription, look on Home in Word and PowerPoint and on Message in an Outlook draft. Check each app separately in the browser and on your computer. An editable file and the right signed-in account matter even when the icon is visible.",
  cover: {
    type: "comparison",
    title: "Where to look with a Microsoft 365 subscription",
    criterion: "Check",
    options: [
      {
        label: "Windows desktop"
      },
      {
        label: "Web in Edge"
      }
    ],
    rows: [
      {
        label: "Word",
        values: [
          "Home → Dictate in a document.",
          "Editing mode, then Home → Dictate."
        ]
      },
      {
        label: "Outlook",
        values: [
          "New mail → body → Message → Dictate.",
          "Open a draft. Check Message and its overflow menu."
        ]
      },
      {
        label: "PowerPoint",
        values: [
          "Click a placeholder. Check Home → Dictate.",
          "Click a placeholder. Check Home → Dictate."
        ]
      }
    ]
  },
  lead: "You dictate a report in a browser. Ten minutes later, the same blue microphone seems to have disappeared from your email window. There are two things to compare before changing any microphone settings.",
  chapters: [
    {
      label: "The account",
      title: "Fix the variables first",
      body: [
        "Connect to the internet before you start. All six Dictate tests require a working connection. Use one Microsoft 365 account licensed for the web and Windows desktop apps, including an Outlook mailbox. Check the profile in each window. Write down the plan name, desktop product and build from Account or About, and Edge version. A standalone purchase of Office doesn’t establish subscription access.",
        "The table shows where to look based on Microsoft’s documentation checked December 15, 2026. A particular organization can restrict connected experiences. Mark any surface you can’t open as unavailable to test."
      ]
    },
    {
      label: "Six fields",
      title: "Use a different destination each time",
      body: [
        {
          intro: "In",
          link: "https://support.microsoft.com/en-us/word/dictate-your-documents-in-word-for-the-web",
          label: "Word",
          outro: ", open an editable document. In the browser, switch from Viewing to Editing if permitted. Click below a heading and use Home → Dictate."
        },
        {
          intro: "In",
          link: "https://support.microsoft.com/en-us/accessibility/outlook/dictate-your-emails-in-outlook?nochrome=true",
          label: "Outlook",
          outro: ", create an unaddressed draft and click inside the message body. Look under Message, including hidden ribbon commands. Receiving an email doesn’t put you in a compose window."
        },
        {
          intro: "In",
          link: "https://support.microsoft.com/en-us/powerpoint/dictate-your-presentations-and-slide-notes-in-powerpoint",
          label: "PowerPoint",
          outro: ", click inside a text placeholder until you see a caret. On Home look for Dictate. A selected slide thumbnail gives the words nowhere to go."
        }
      ]
    },
    {
      label: "The result",
      title: "A button and a working microphone are different findings",
      body: [
        "In each app, start Dictate if available, grant microphone access only to the intended app or site and say “Packing list complete.” Stop. Check that you can edit “complete”. Repeat in the other version.",
        "If only the browser fails to hear you, inspect site permissions. If a button is missing, check account and editing mode first. On Windows 11 you can also try Win + H online in the editable field. Record that separately so a successful Windows test doesn’t get counted as Office Dictate."
      ]
    }
  ],
  cta: [
    "Compare two",
    "Outlook drafts.",
    "Leave both unsent. Record whether each has a Dictate button and whether it inserted editable words."
  ],
  related: [
    "A403",
    "A308"
  ]
};
