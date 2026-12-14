import type { StorySource } from "./types";

export const story021: StorySource = {
  id: "A021",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Markdown notes",
  headline: [
    "Voice typing",
    "in Obsidian"
  ],
  summary: "For live dictation, switch the note to Editing view and use a desktop speech-to-text shortcut in its body. If you already have an audio file, look for a transcription tool or plugin that explicitly accepts that format. Obsidian’s Audio recorder saves audio in a note.",
  cover: {
    type: "comparison",
    title: "What are you starting with?",
    criterion: "Check",
    options: [
      {
        label: "A thought you can speak now"
      },
      {
        label: "An existing audio file"
      }
    ],
    rows: [
      {
        label: "Input",
        values: [
          "Place the cursor in an editable note and start dictation.",
          "Choose a transcription plugin or other tool that accepts the recording."
        ]
      },
      {
        label: "Check",
        values: [
          "Can you change one word in the Markdown text?",
          "Can you check the output against the original audio?"
        ]
      },
      {
        label: "Finish",
        values: [
          "Add links and formatting by hand.",
          "Place the reviewed transcript in your note and identify its source."
        ]
      }
    ]
  },
  lead: "Your vault has a note called “Winter walks.” Some observations are in your head. One is buried in a recorder file from last February. You’d like both to be searchable as ordinary words.",
  chapters: [
    {
      label: "Live speech",
      title: "Keep the brackets intact",
      body: [
        {
          intro: "Open a practice note and use the view switcher to enter",
          link: "https://obsidian.md/help/edit-and-read",
          label: "Editing view",
          outro: ". Live Preview and Source mode both let you edit. Source mode makes the raw Markdown easy to inspect."
        },
        "Type a heading for the path and put the cursor on a blank line below it. On a Mac with Apple Dictation enabled, start the shortcut shown in Keyboard settings. Say “The footbridge was closed after the frost” and press Escape. If Voice Control is running, use its Dictation mode instead.",
        {
          intro: "Find the exact name of the target note in your vault. If it’s “North footbridge,” replace the entire word “footbridge” with a link to that note. Delete the selected word, type two opening square brackets and choose North footbridge from the suggestions. Open the resulting link and check the title of the note it takes you to. Obsidian can use either",
          link: "https://obsidian.md/help/links",
          label: "Wikilinks or Markdown links",
          outro: ", so the punctuation in Source mode can vary."
        }
      ]
    },
    {
      label: "Recorded speech",
      title: "Try a ten-second excerpt",
      body: [
        {
          intro: "The core",
          link: "https://obsidian.md/help/plugins/audio-recorder",
          label: "Audio recorder",
          outro: " lets you add a recording to a note. An embedded player alone gives you no paragraph to edit."
        },
        "For a saved file, review a transcription plugin’s supported inputs, permissions and processing location before enabling it. Check that you can use the recording with that service. Test with a harmless clip first. If your vault rules prohibit plugins, use an approved external transcription tool and paste the checked text."
      ]
    }
  ],
  cta: [
    "Find the",
    "bridge.",
    "Search the note for footbridge. Open its link and make sure it points to the right path before adding the February transcript."
  ],
  related: [
    "A004",
    "A002"
  ]
};
