import type { StorySource } from "./types";

export const story162: StorySource = {
  id: "A162",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Abbreviations",
  headline: [
    "Say an acronym as a word",
    "or spell it out?"
  ],
  summary: "Try both pronunciations in the same sentence, then check the result against the spelling your reader expects. If neither works reliably, type the abbreviation. Expand an unfamiliar term on first use when the audience needs it.",
  cover: {
    type: "comparison",
    title: "Test an invented project name",
    criterion: "Check",
    options: [
      {
        label: "One word"
      },
      {
        label: "Individual letters"
      }
    ],
    rows: [
      {
        label: "Say",
        values: [
          "Open the lamp archive.",
          "Open the L A M P archive."
        ]
      },
      {
        label: "Possible result",
        values: [
          "Open the lamp archive.",
          "Open the L A M P archive."
        ]
      },
      {
        label: "Target",
        values: [
          "Replace lamp with LAMP.",
          "Remove the spaces to get LAMP."
        ]
      }
    ]
  },
  lead: "Our fictional lighting archive is called LAMP, short for Local Archive of Museum Photography. It also contains hundreds of pictures of lamps. A perfectly ordinary lowercase word can point people to the wrong collection.",
  chapters: [
    {
      label: "A controlled pair",
      title: "Leave room for the second take",
      body: [
        "In a scratch document, dictate the first sentence from the table. Stop and wait for the words. Start a new line and try the letter names individually. Keep the rest of the sentence identical.",
        "Compare both results with the project label LAMP. Check spaces and capitals as well as letters. If one version lands correctly, try it in another sentence, such as “The original is in LAMP.” A good result once can be an accident of context."
      ]
    },
    {
      label: "The reader",
      title: "Decide where to expand it",
      body: [
        "For a new volunteer, write “Open the Local Archive of Museum Photography (LAMP).” Type the parentheses and the short form if necessary. Later references can use LAMP alone.",
        "For an internal note about an actual lamp in the collection, keep that word lowercase. A document-wide replacement would turn every light fixture into an archive."
      ]
    }
  ],
  cta: [
    "Find the",
    "ordinary word.",
    "In “The lamp is listed in LAMP,” check that the object and its catalog still have different spellings."
  ],
  related: [
    "A170",
    "A166"
  ]
};
