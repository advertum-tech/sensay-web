import type { StorySource } from "./types";

export const story084: StorySource = {
  id: "A084",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Windows permissions",
  headline: [
    "Can dictation type into",
    "an administrator window?"
  ],
  summary: "Sometimes. Windows can block simulated keystrokes from a regular app into a higher-privilege window. Compare two permitted, editable fields. If only the elevated one fails, use the approved manual input method there and keep your dictation app at its usual privilege level.",
  cover: {
    type: "comparison",
    title: "Testing an ordinary description field",
    criterion: "Check",
    options: [
      {
        label: "Regular window"
      },
      {
        label: "Already elevated window"
      }
    ],
    rows: [
      {
        label: "Manual typing",
        values: [
          "Check that you can type and erase a letter",
          "Check only in an authorized test field"
        ]
      },
      {
        label: "Simulated input",
        values: [
          "May arrive if the app and field allow it",
          "May be blocked across privilege levels"
        ]
      },
      {
        label: "If blank",
        values: [
          "Check the field and the speech result",
          "Record the difference and use approved manual entry"
        ]
      }
    ]
  },
  lead: "An inventory editor has a description box in both its ordinary view and its administrator view. You can type “Spare monitor” into either. Only one accepts that same phrase by voice.",
  chapters: [
    {
      label: "The comparison",
      title: "Use the same harmless description",
      body: [
        "If you already have permission to edit both views, use disposable records in the same application. Leave passwords, consent prompts and command boxes out of the test. If you only have a regular window, keep the test there and ask your administrator about the other one.",
        "Type a letter and erase it in each field. Dictate “Spare monitor” in the regular view and wait for the words. Repeat in the authorized elevated field without changing your dictation tool. If it offers a transcript, check whether you have two successful results."
      ]
    },
    {
      label: "The boundary",
      title: "Where did the second phrase stop?",
      body: [
        "A second transcript alongside a blank box puts the problem after recognition. A failed manual typing test points back to the field itself. And if both speech attempts fail, fix ordinary dictation first.",
        {
          intro: "Microsoft documents an integrity check for",
          link: "https://learn.microsoft.com/windows/win32/api/winuser/nf-winuser-sendinput",
          label: "SendInput",
          outro: ", a Windows method for simulating keys. An app using it is ordinarily limited to targets at its own integrity level or lower. The failure alone won’t prove that protection was the cause."
        },
        {
          intro: "Some assistive software has specific",
          link: "https://learn.microsoft.com/en-us/windows/security/threat-protection/security-policy-settings/user-account-control-allow-uiaccess-applications-to-prompt-for-elevation-without-using-the-secure-desktop",
          label: "UIAccess requirements",
          outro: ". Ask IT about the approved build if voice entry is essential. Leave security policy in place and type the description by hand if permitted."
        }
      ]
    }
  ],
  cta: [
    "Compare the",
    "two boxes.",
    "Note whether each accepted a typed letter and a spoken description. Give support those results without sharing the inventory record."
  ],
  related: [
    "A152",
    "A139"
  ]
};
