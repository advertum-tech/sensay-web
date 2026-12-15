import type { StorySource } from "./types";

export const story311: StorySource = {
  id: "A311",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "LibreOffice on Linux",
  headline: [
    "Dictate a paragraph",
    "in LibreOffice Writer"
  ],
  summary: "Use a desktop dictation app in Writer’s body paragraph. On Linux, Sensay can try to paste the result automatically. If the paragraph is missing, check History and paste the finished text manually. Save as ODT and verify the style after reopening.",
  cover: {
    type: "comparison",
    title: "One paragraph below a heading",
    criterion: "Check",
    options: [
      {
        label: "Automatic insertion"
      },
      {
        label: "Manual recovery"
      }
    ],
    rows: [
      {
        label: "Position",
        values: [
          "Choose a body paragraph before speaking.",
          "Return to the same empty paragraph."
        ]
      },
      {
        label: "Text",
        values: [
          "Release. If still blank after 15 seconds, check History.",
          "Check for a late arrival before pasting from History."
        ]
      },
      {
        label: "After saving",
        values: [
          "Reopen the ODT and inspect the style.",
          "Check for a duplicate and a separate heading."
        ]
      }
    ]
  },
  lead: "“Storage” looks right in large bold letters. “Leave a gap behind the cabinet” looks rather strange in the same type.",
  chapters: [
    {
      label: "The style",
      title: "Start on a different paragraph",
      body: [
        "In Writer, create a practice document. Type Storage and apply Heading 1. Press Enter. Check the paragraph style in the toolbar. Choose a body style such as Body Text if the heading style carries over. Turn on formatting marks to see where each paragraph ends.",
        {
          intro: "For this exercise keep the same Linux session and microphone for both routes. In Sensay 0.2.1, open Settings and check the Activation key. If you choose a",
          link: "https://www.sensay.app/facts",
          label: "hosted recognition service",
          outro: ", stay online and use text suitable for sending to that service."
        }
      ]
    },
    {
      label: "Two routes",
      title: "Write the instruction once",
      body: [
        "Place the caret in the empty body paragraph, hold the key, say “Leave a gap behind the cabinet” and release. Keep Writer focused. If nothing appears after 15 seconds, check History even if there was no alert. In this Linux version, a result that comes back more than 15 seconds after release is kept in History without automatic insertion.",
        "In Sensay History, wait for a pending entry to finish. If you see “No text returned”, check the microphone before a new take. If you see a completed line with text, copy it. Return to Writer and make sure the line still hasn’t appeared. Paste at the caret. For a second trial after successful insertion, use a copy of the document with the body emptied first.",
        {
          intro: "Use",
          link: "https://help.libreoffice.org/latest/en-US/text/shared/guide/pasting.html?DbPAR=WRITER&System=WIN",
          label: "Paste Special → Unformatted Text",
          outro: " if pasted formatting interferes. Pasting plain text still uses the paragraph you chose. With no transcript in History, troubleshoot the recording before you change Writer settings."
        }
      ]
    },
    {
      label: "On disk",
      title: "Look for two paragraph marks",
      body: [
        "Save the practice file as ODT and reopen it. Storage should occupy the heading paragraph alone. Click in the instruction to see its style. A line that merely wraps on a narrow screen doesn’t count as a paragraph break."
      ]
    }
  ],
  cta: [
    "Make the",
    "window wider.",
    "Check that the instruction stays below Storage even when there’s enough room for both on one line."
  ],
  related: [
    "A102",
    "A139"
  ]
};
