import type { StorySource } from "./types";

export const story033: StorySource = {
  id: "A033",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Technical writing",
  headline: [
    "Write documentation",
    "as you talk through a task"
  ],
  summary: "Dictate the decisions and visible results of a real walkthrough. Copy interface labels and commands exactly. Test the instructions again from a fresh starting state, including the step you usually do from memory.",
  cover: {
    type: "comparison",
    title: "What goes into the guide?",
    criterion: "Check",
    options: [
      {
        label: "Say in your own words"
      },
      {
        label: "Copy and check"
      }
    ],
    rows: [
      {
        label: "Starting point",
        values: [
          "Start in a project you can edit.",
          "The exact name of the project menu."
        ]
      },
      {
        label: "Choice",
        values: [
          "Choose an export that keeps the layers separate.",
          "The format label in this version."
        ]
      },
      {
        label: "Finish",
        values: [
          "Open the result and count the layers.",
          "The name of the panel showing them."
        ]
      }
    ]
  },
  lead: "My favorite missing step is the one the writer completed last Tuesday. It’s still selected on their computer. A new reader follows every word and gets a flat image.",
  chapters: [
    {
      label: "The walkthrough",
      title: "Catch a remembered setting",
      body: [
        "Imagine a drawing app that remembers the last export format. Open a sample drawing with two visible layers. Begin a draft beside it. Say “Open the project menu and export a copy so you can edit both layers later.” Stop dictation and wait until the entire sentence appears in your draft before moving back into the app.",
        "Read the selected format. In our example the choices are “Flat image” and “Layered copy.” Type the exact second label into the draft after the menu action. For a command-line guide, copy the verified command from the matching version and check each flag before including it."
      ]
    },
    {
      label: "A fresh start",
      title: "Prove the step earns its place",
      body: [
        "Select “Flat image” as the starting choice in the sample app. Follow your draft literally. Reopen the exported copy separately and look in its Layers panel. Can you hide one layer while the other stays visible?",
        "If the guide works only when “Layered copy” is already selected, move that instruction before the final Export button. Include the two-layer check in the published steps. Readers need a way to recognize success on their own machines."
      ]
    }
  ],
  cta: [
    "Reset one",
    "preference.",
    "Start with the unhelpful default. Mark the first instruction that gets you back to a layered drawing."
  ],
  related: [
    "A029",
    "A213"
  ]
};
