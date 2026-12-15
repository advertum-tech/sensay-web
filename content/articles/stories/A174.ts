import type { StorySource } from "./types";

export const story174: StorySource = {
  id: "A174",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Mixed input",
  headline: [
    "Combine keyboard edits",
    "with voice typing"
  ],
  summary: "Speak a complete thought, stop and wait for it to appear. Use the keyboard for names, formatting and precise edits. Before speaking again, move the cursor to the next empty spot and make sure no text is selected.",
  cover: {
    type: "flowchart",
    title: "A caption in two takes",
    steps: [
      {
        label: "Speak",
        detail: "Dictate the first sentence into a fresh note."
      },
      {
        label: "Correct",
        detail: "Wait for insertion and replace the artist’s name from the label."
      },
      {
        label: "Format",
        detail: "Put the title on its own line. Leave the first sentence intact."
      },
      {
        label: "Resume",
        detail: "Move to the end of the sentence and add a space before recording again."
      }
    ]
  },
  lead: "You’re writing a caption for a textile sample. The artist’s name needs an accent, the fabric needs a description and the title belongs on a line of its own. Your keyboard has a useful job between takes.",
  chapters: [
    {
      label: "First take",
      title: "Keep your hands still for one sentence",
      body: [
        {
          intro: "With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " in a blank note, hold the configured shortcut, say “Ines wove this strip from discarded cotton” and release. Keep the note active until the sentence appears. Add the period if needed."
        },
        "The sample label reads “Inés.” Select just the name, type the exact spelling and verify the accent. Move to the beginning of the note, type “Salvage” and press Return once in this plain text editor. Your original sentence should now be on line two."
      ]
    },
    {
      label: "Second take",
      title: "Leave the title behind",
      body: [
        "Click immediately after the period on line two. Clear any selection and leave one space. Hold the shortcut again, say “The blue thread comes from old shirts” and release. Wait for insertion before fixing spacing or punctuation.",
        "If the new line went into the title, stop. Save the draft, move the misplaced words to the end by hand and check the title before trying another take."
      ]
    }
  ],
  cta: [
    "Read the",
    "label aloud.",
    "The title should stand alone. Below it, find Inés, the cotton and the blue thread in that order."
  ],
  related: [
    "A159",
    "A161"
  ]
};
