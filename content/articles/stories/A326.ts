import type { StorySource } from "./types";

export const story326: StorySource = {
  id: "A326",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Keyboard practice",
  headline: [
    "Dictate while you learn",
    "a new keyboard layout"
  ],
  summary: "Try typing and dictating the same short line. Compare each result with a written reference, then practice entering one difficult character yourself. Keep voice input for the stretches where finding keys slows you down.",
  cover: {
    type: "comparison",
    title: "A German door sign on a Mac",
    criterion: "Check",
    options: [
      {
        label: "New German layout"
      },
      {
        label: "German dictation"
      }
    ],
    rows: [
      {
        label: "Target",
        values: [
          "Die Tür ist offen.",
          "Die Tür ist offen."
        ]
      },
      {
        label: "First pass",
        values: [
          "Use Keyboard Viewer to locate letters, including ü.",
          "Speak the whole sentence and check Tür."
        ]
      },
      {
        label: "Correction",
        values: [
          "Find ü again without the viewer.",
          "If you get Tur, replace only u with ü."
        ]
      },
      {
        label: "What to compare",
        values: [
          "How often did you look up a key?",
          "How many characters needed manual repair?"
        ]
      }
    ]
  },
  lead: "The door is open. The sign needs four short German words. You can say them all without hesitation but have to stop in the middle of Tür to find a key.",
  chapters: [
    {
      label: "The typed line",
      title: "Locate the vowel on a Mac",
      body: [
        {
          intro: "With the German input source available, select it in the Input menu and choose",
          link: "https://support.apple.com/guide/mac-help/mchlp1015/mac",
          label: "Show Keyboard Viewer",
          outro: ". If that menu is hidden, open System Settings → Keyboard → Text Input → Edit and enable the Input menu in the menu bar."
        },
        "Type “Die Tür ist offen.” Use the on-screen layout to find ü and note each time you look away from the sign. Try typing Tür again with the viewer out of sight. A successful second attempt may settle which route you want for this short sign."
      ]
    },
    {
      label: "The spoken line",
      title: "Leave yourself one letter to practice",
      body: [
        "On a new line, dictate the same words with German recognition. Stop and inspect the middle of Tür. If the vowel is plain u, select it alone and use the key you found. If your draft is correct, practice replacing u in a separate copy of “Tur.”",
        {
          intro: "If you’re using a different Mac layout, some editors also offer an",
          link: "https://support.apple.com/guide/mac-help/mh27474/mac",
          label: "accent menu",
          outro: " when you hold u. Choose ü if present. If there’s no menu, copy the character from the reference."
        },
        "Compare the lookups with the corrections. You might keep typing short signs for practice and speak longer descriptions while you learn."
      ]
    }
  ],
  cta: [
    "Hide the",
    "keyboard guide.",
    "Enter “Tür” without looking up the vowel. Compare all three letters with the sign, including the capital T."
  ],
  related: [
    "A387",
    "A384"
  ]
};
