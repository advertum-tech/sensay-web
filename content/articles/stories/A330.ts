import type { StorySource } from "./types";

export const story330: StorySource = {
  id: "A330",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Switch access",
  headline: [
    "Check dictation alongside",
    "Switch Control on a Mac"
  ],
  summary: "First use your switch to reach and edit a field. Then check whether you can start and stop dictation without losing that field. Test each action on your own Mac and switch before relying on the combination.",
  cover: {
    type: "comparison",
    title: "Entering a note on a Mac",
    criterion: "Check",
    options: [
      {
        label: "Switch Control"
      },
      {
        label: "Dictation"
      }
    ],
    rows: [
      {
        label: "Task",
        values: [
          "Scan to a field and select it.",
          "Enter a phrase in the focused field."
        ]
      },
      {
        label: "Proof",
        values: [
          "Insert a test letter using the scanning keyboard.",
          "Check that spoken words follow the letter."
        ]
      },
      {
        label: "Exit",
        values: [
          "Return to the field with your switch.",
          "Verify you can end listening independently."
        ]
      }
    ]
  },
  lead: "A scanning highlight reaches a text box. That may be enough to select it. A recording key that needs holding for the next ten seconds asks something very different of your switch.",
  chapters: [
    {
      label: "Navigation",
      title: "Leave a marker in the field",
      body: [
        {
          intro: "Use your existing",
          link: "https://support.apple.com/guide/mac-help/mh43607/mac",
          label: "Switch Control",
          outro: " setup. In an empty practice document, scan to the writing area and use your Select Item switch. From the Home panel, scan the Keyboard panel to enter an X and a space."
        },
        "If X appears elsewhere, return to the writing area and check selection. Keep the switch assignments that let you navigate. You’ll need them again after speaking."
      ]
    },
    {
      label: "Speech input",
      title: "Find an exit before starting",
      body: [
        {
          intro: "With Mac Dictation enabled, check whether you can reach",
          link: "https://support.apple.com/guide/mac-help/mh40584/mac",
          label: "Edit → Start Dictation",
          outro: " in this app. Plan how you’ll send Escape to stop. If that action is unavailable on your panel, arrange help for the trial or use another accessible stop method."
        },
        "Start dictation, wait for the listening cue and say “Morning shift.” Stop with Escape if available. Check that the words follow X. Use your switch to enter a final letter. This checks whether editing control returned to you.",
        "If you can navigate but can’t end speech independently, keep the scanning keyboard available. A momentary switch action may also be unsuitable for a sustained shortcut. We haven’t verified Sensay with your switch."
      ]
    }
  ],
  cta: [
    "Find the",
    "last letter.",
    "Check for the marker, the spoken words and the final switch entry in the same document, in that order."
  ],
  related: [
    "A322",
    "A321"
  ]
};
