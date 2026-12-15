import type { StorySource } from "./types";

export const story235: StorySource = {
  id: "A235",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Interface writing",
  headline: [
    "Dictate two button labels",
    "and check what fits"
  ],
  summary: "Speak one version at a time, then count the actual characters you received, including spaces and punctuation. Check the words against the button’s action. A label that fits can still promise the wrong thing.",
  cover: {
    type: "comparison",
    title: "Date picker limits — 12 for the button, 24 for the error",
    criterion: "Check",
    options: [
      {
        label: "First take"
      },
      {
        label: "Second take"
      }
    ],
    rows: [
      {
        label: "Button",
        values: [
          "Choose a date",
          "Choose date"
        ]
      },
      {
        label: "Button length",
        values: [
          "13 characters, one over",
          "11 characters, fits"
        ]
      },
      {
        label: "Error message",
        values: [
          "Choose a date after today.",
          "Pick a date after today."
        ]
      },
      {
        label: "Error length",
        values: [
          "26 characters",
          "24 characters"
        ]
      }
    ]
  },
  lead: "The interface has room for 12 characters on a button and 24 in a validation message. Both came back from dictation with the word “a”. Removing “a” works on the button. In the error message, changing the verb saves just enough space.",
  chapters: [
    {
      label: "The button",
      title: "Say what the click does",
      body: [
        {
          intro: "The button opens a calendar. It doesn’t book anything yet. Say “Choose a date”, stop and remove any automatic period. Paste the result in cell A1 of a blank Excel sheet. Enter",
          link: "https://support.microsoft.com/en-us/excel/functions/len-function",
          label: "=LEN(A1)",
          outro: " in B1 to count the characters. For the English examples here, each letter, space and period counts once."
        },
        "“Choose a date” takes 13 characters. “Choose date” takes 11. “Book now” would fit too, but the click would disappoint someone expecting a confirmed booking."
      ]
    },
    {
      label: "The error",
      title: "Preserve the boundary",
      body: [
        "The earliest allowed date is tomorrow. Dictate “Choose a date after today.” Keep the period this time. The length is 26. Replace “Choose” with “Pick” and the count drops to 24.",
        "Put the accepted pair in the actual layout. Wider letters can still force a wrap. Try today in the picker and check that the message tells you how to recover."
      ]
    }
  ],
  cta: [
    "Add one",
    "extra space.",
    "Put a trailing space after the shorter error in the counting cell. If the count rises to 25, remove it before handing over the copy."
  ],
  related: [
    "A187",
    "A221"
  ]
};
