import type { StorySource } from "./types";

export const story002: StorySource = {
  id: "A002",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Desktop text entry",
  headline: [
    "System-wide dictation",
    "across desktop apps"
  ],
  summary: "System-wide dictation can put speech into the field that has focus. Try it in a plain note and in each app you actually use. If a field rejects automatic insertion, check whether you can paste or type the text there yourself.",
  cover: {
    type: "comparison",
    title: "Where will the words appear?",
    criterion: "Check",
    options: [
      {
        label: "A separate dictation pad"
      },
      {
        label: "Direct entry"
      }
    ],
    rows: [
      {
        label: "Start",
        values: [
          "Record in the pad.",
          "Click inside the destination and start dictating."
        ]
      },
      {
        label: "Finish",
        values: [
          "Review, copy and paste into the target.",
          "Wait for words in that field and check them there."
        ]
      },
      {
        label: "If it fails",
        values: [
          "Keep the draft until you confirm the transfer.",
          "Look for a transcript before recording again."
        ]
      }
    ]
  },
  lead: "A repair shop keeps a parts list in a spreadsheet and a running commentary in a job ticket. The two entries look almost identical. Use a different hinge in each test so a sentence in the wrong field is easy to spot.",
  chapters: [
    {
      label: "The baseline",
      title: "Give each field a different hinge",
      body: [
        {
          intro: "Open a disposable note. On Windows 11 with English input, a working microphone and permission to use online recognition, press Win + H. Wait for Listening, say “The hinge is loose” and click the microphone on the panel to stop. See",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Microsoft’s voice typing instructions"
        },
        "Change “loose” to “bent” with the keyboard. Now you know what an editable result looks like. If nothing appeared in the note, solve that first."
      ]
    },
    {
      label: "The exceptions",
      title: "Try the cells you would actually fill",
      body: [
        "In a spare sheet, double-click an empty text cell so you can see the insertion point. Dictate “The top hinge is loose.” In an unsaved ticket description try “The bottom hinge is loose.” Wait for each result before moving on.",
        "Does the ticket have a separate Part field that only lets you choose from a list? Select an existing part there. A dictation tool can’t turn a fixed menu into a free-text box."
      ]
    },
    {
      label: "The choice",
      title: "Keep the successful route for each field",
      body: [
        "If both lines appeared in place, keep that shortcut. If only the note worked, try copying a harmless line from it into the ticket. Where paste is allowed, that may be all you need.",
        {
          intro: "To test",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " on a supported desktop, hold its recording shortcut while speaking and release it with the cursor still in the target. Microphone and insertion permissions matter. Hosted recognition needs a connection. Confirm the right hinge in each field before saving."
        }
      ]
    }
  ],
  cta: [
    "Check",
    "top and bottom.",
    "Find top in the spreadsheet and bottom in the ticket. A correct sentence in the wrong field still needs moving."
  ],
  related: [
    "A152",
    "A006"
  ]
};
