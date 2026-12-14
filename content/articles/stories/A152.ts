import type { StorySource } from "./types";

export const story152: StorySource = {
  id: "A152",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Editor troubleshooting",
  headline: [
    "When dictation fails",
    "in just one app"
  ],
  summary: "Use the same dictation tool and sentence in a plain editor and the problem field. Check that you can type there and, where allowed, paste ordinary text. If only automatic insertion fails, report that difference along with the focus and permission settings.",
  cover: {
    type: "comparison",
    title: "Keep one test sentence constant",
    criterion: "Check",
    options: [
      {
        label: "Plain editor"
      },
      {
        label: "Problem field"
      }
    ],
    rows: [
      {
        label: "Keyboard",
        values: [
          "Type one character in a blank document. Clear it.",
          "Use a disposable draft. If typing fails, check edit mode and access."
        ]
      },
      {
        label: "Dictation",
        values: [
          "Speak “Seat by the window.” Wait for the text.",
          "Use the same tool and sentence. Keep the cursor in the field until the attempt finishes."
        ]
      },
      {
        label: "Manual paste",
        values: [
          "Copy the checked line. Paste into an empty line to verify it.",
          "Where permitted, paste once into a fresh field and compare the result."
        ]
      }
    ]
  },
  lead: "A floor plan editor lets you drag a label around the room. When you dictate its new name, nothing changes. Is the text cursor actually inside the label?",
  chapters: [
    {
      label: "The field",
      title: "Make one letter appear",
      body: [
        "Save the original plan. In a disposable copy, select a spare label. Look for its text editing command or an editable properties field. Try adding an X to the name. If the editor runs a command instead, stop and check its editing instructions.",
        "When only the outline of the object is selected, the next key may move or delete the object. If a typed X appears, clear it and leave a blinking caret ready for the test."
      ]
    },
    {
      label: "The comparison",
      title: "Repeat the same four words",
      body: [
        "In a blank plain text document, type and clear a letter. Dictate “Seat by the window.” Wait for the result, then repeat in the editable label using the same shortcut and microphone. Don’t click the canvas while you wait.",
        "If both fail, the test hasn’t isolated one editor. If only the label stays empty, check whether the tool captured the words. Where ordinary paste is permitted, copy the line from the plain document. Verify it pastes on a new line there. Try Paste in a fresh label."
      ]
    },
    {
      label: "The report",
      title: "Describe the boundary",
      body: [
        "If ordinary paste also fails in the label, check the field’s restrictions with the editor provider. If it works, review the dictation app’s input permissions and any managed restrictions. Keep protections in place.",
        "A useful report might read “In version 4 of our plan editor, typing and Paste work in a new label’s Name field. Dictation records the phrase but leaves Name empty. The same shortcut inserts all four words in TextEdit.” Add your actual versions and OS. Say where the caret was after the shortcut, which permissions you checked and which settings you couldn’t inspect."
      ]
    }
  ],
  cta: [
    "Send the",
    "smallest example.",
    "Reproduce on an empty plan. Include the field name and the three results. Leave the client’s floor plan out of the report."
  ],
  related: [
    "A032",
    "A058"
  ]
};
