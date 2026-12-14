import type { StorySource } from "./types";

export const story364: StorySource = {
  id: "A364",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Browser extensions",
  headline: [
    "Dictation extensions",
    "or a desktop app?"
  ],
  summary: "Choose a browser extension for supported websites in the browser where you can install it. For a workflow that crosses into a separate desktop program, try system dictation or an approved desktop app in both places. A browser-only extension cannot cover a separate native editor by itself.",
  cover: {
    type: "comparison",
    title: "What does one installation cover?",
    criterion: "Check",
    options: [
      {
        label: "Browser-only extension"
      },
      {
        label: "Desktop dictation"
      }
    ],
    rows: [
      {
        label: "Install",
        values: [
          "Enable it in the browser profile you use for work.",
          "Check OS support and the permission to run it on this computer."
        ]
      },
      {
        label: "Test",
        values: [
          "Try each allowed site and each kind of field.",
          "Try a web form and a separate native editor."
        ]
      },
      {
        label: "Boundary",
        values: [
          "A second profile may have different access.",
          "An app can accept typing but reject automatic paste."
        ]
      }
    ]
  },
  lead: "An auction catalog starts in a browser. The labels for the display cases come from a separate desktop program. The two windows sit side by side, and the same description has to fit in both.",
  chapters: [
    {
      label: "The browser",
      title: "Start with the work profile",
      body: [
        "Use a dummy lot, “Green glass vase.” Try the extension in the catalog’s description box and in the short title box. Check both results before you ask IT to roll it out.",
        {
          intro: "In Chrome,",
          link: "https://support.google.com/chrome_webstore/answer/2664769?hl=en",
          label: "extension settings",
          outro: " can limit which sites an extension may read or change. Verify the work profile and the exact site. Ask the administrator if access is managed. Don’t widen access just to get through a test."
        }
      ]
    },
    {
      label: "The label printer",
      title: "Follow the text out of the browser",
      body: [
        "Click in the native program’s editable label field. If an occasional label is the only exception, copying the finished title may be quicker than setting up anything else.",
        {
          intro: "For dozens of different labels, try the same system shortcut in each window. If you have",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " installed and approved, hold its recording key to dictate and release with the cursor still in the field. Check microphone and insertion permissions and the connection for hosted recognition."
        },
        "Change “glass” to “ceramic” on a test label. If neither ordinary typing nor editing works, you may be looking at a print preview. Find the source field before you buy another tool."
      ]
    }
  ],
  cta: [
    "Ask for",
    "the right coverage.",
    "Name the catalog site and the label program in your software request. Include which fields accepted the vase description."
  ],
  related: [
    "A155",
    "A366"
  ]
};
