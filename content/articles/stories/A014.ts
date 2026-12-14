import type { StorySource } from "./types";

export const story014: StorySource = {
  id: "A014",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Outlook drafts",
  headline: [
    "Dictate an email",
    "in Outlook"
  ],
  summary: "In a new Outlook message or reply, click in the body and look for Message → Dictate. Use it with a supported account, a working microphone and internet access. If the button is unavailable, try your computer’s approved dictation tool in the same field.",
  cover: {
    type: "comparison",
    title: "Where is Outlook running?",
    criterion: "Check",
    options: [
      {
        label: "Outlook on the web"
      },
      {
        label: "Outlook for Windows"
      }
    ],
    rows: [
      {
        label: "Find the control",
        values: [
          "In a draft, check the Message tab for Dictate.",
          "Check Message in a new email or reply in new or classic Outlook."
        ]
      },
      {
        label: "If silent",
        values: [
          "Check site microphone access and the browser’s system permission.",
          "Check the Windows input and Outlook’s microphone access."
        ]
      },
      {
        label: "Fallback",
        values: [
          "Test OS dictation in the body.",
          "Test OS dictation in the body."
        ]
      }
    ]
  },
  lead: "The venue has agreed to lend you six tables. The email you owe the organizer is a question about collection. The supplier’s original reply includes a long list of other people, none of whom needs your question.",
  chapters: [
    {
      label: "The draft",
      title: "Start with an empty address line",
      body: [
        "Open a new message in the right mailbox. Type “Table collection” as the subject. Leave To empty during practice. Click in the body so your first sentence won’t become part of the subject.",
        {
          intro: "",
          link: "https://support.microsoft.com/en-us/accessibility/outlook/dictate-your-emails-in-outlook",
          label: "Microsoft’s Outlook instructions",
          outro: " cover multiple clients. Availability depends on your account and version. Check that you’re signed in with the right Microsoft 365 account and that your organization permits online dictation."
        }
      ]
    },
    {
      label: "The microphone",
      title: "Ask about the pickup",
      body: [
        "Select Dictate under Message where available. In a browser, allow microphone access for the intended site only if permitted. Wait for Outlook to listen. Say “Can I collect the six tables on Thursday afternoon?” Stop using the active microphone control.",
        "If you don’t have Dictate, leave Outlook’s microphone off. On a connected Windows 11 PC with English input and online recognition allowed, press Win + H in the body. Wait for Listening, say the question and stop with the Windows mic. Avoid running two listeners.",
        {
          figure: {
            type: "flowchart",
            title: "Before you send a collection request",
            steps: [
              {
                label: "Body",
                detail: "Check that Thursday afternoon is a question and the quantity is six."
              },
              {
                label: "Subject",
                detail: "Keep the pickup topic separate from the body."
              },
              {
                label: "Audience",
                detail: "Check the sending account and every address, including Cc and Bcc. Leave the exercise unsent."
              }
            ]
          }
        }
      ]
    },
    {
      label: "The reader",
      title: "Who can answer?",
      body: [
        "For the real message, look up the organizer’s address and compare the full address with the selected contact. If you choose to reply instead, check for extra recipients carried over from the thread and make sure your sentence sits above the quoted text."
      ]
    }
  ],
  cta: [
    "Read it",
    "as the organizer.",
    "You should see one pickup question for six tables. Verify the recipient before deciding whether to send."
  ],
  related: [
    "A028",
    "A316"
  ]
};
