import type { StorySource } from "./types";

export const story212: StorySource = {
  id: "A212",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Personal knowledge bases",
  headline: [
    "Organize dictated notes",
    "so you can find them twice"
  ],
  summary: "Split a saved voice draft where the subject changes. Give each note a title you’d search for and link it from a broader note in your usual knowledge base. Test both the title search and the link after you close the originals.",
  cover: {
    type: "mind-map",
    title: "A cabinet restoration notebook",
    topic: "Hall cabinet",
    branches: [
      {
        label: "Finish samples",
        detail: "Hall cabinet finish — the underside sample dried darker."
      },
      {
        label: "Hardware",
        detail: "Hall cabinet hinges — the top hinge takes the shorter screws."
      },
      {
        label: "Source",
        detail: "Hall cabinet inspection — the original dated observation."
      }
    ]
  },
  lead: "You remember dictating something about short screws. Your notebook has a dozen entries called “Cabinet” and three of them describe the kitchen. The useful word may be “hall.”",
  chapters: [
    {
      label: "The split",
      title: "Start with the saved observation",
      body: [
        "Imagine a voice draft already saved in an external notes app. “The finish dried darker underneath. I used the shorter screws for the top hinge.” Keep that original under “Hall cabinet inspection” with the date of the inspection.",
        "Create “Hall cabinet finish” and “Hall cabinet hinges.” Put the color observation in the first and the screw detail in the second. Link each back to the inspection so you can check what you originally said. Mark any uncertainty before turning the observation into a general instruction."
      ]
    },
    {
      label: "The links",
      title: "Give the cabinet its own page",
      body: [
        {
          intro: "In Obsidian, open or create “Hall cabinet.” In Editing view, type two opening square brackets and choose the existing hinges note from the",
          link: "https://help.obsidian.md/links",
          label: "internal link",
          outro: " suggestions. Repeat for the finish and inspection notes. Check each destination in Reading view."
        },
        {
          intro: "Close the detail notes. With",
          link: "https://help.obsidian.md/plugins/quick-switcher",
          label: "Quick switcher",
          outro: " enabled, press Ctrl + O or Command + O on Mac. Search for “Hall cabinet hinges.” Select the existing match before pressing Enter. If there’s no match, check the title first to avoid creating an empty note."
        },
        "Go back to “Hall cabinet” and follow the hinges link. If either route opens a blank page, repair the link or title against the note that actually contains “shorter screws.”"
      ]
    }
  ],
  cta: [
    "Start with",
    "the color.",
    "Find the finish note by name, then through the cabinet page. Both routes should tell you where the darker sample was."
  ],
  related: [
    "A198",
    "A030"
  ]
};
