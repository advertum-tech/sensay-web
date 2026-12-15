import type { StorySource } from "./types";

export const story277: StorySource = {
  id: "A277",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Meeting archives",
  headline: [
    "Build meeting notes",
    "you can find after a rename"
  ],
  summary: "Give each record a stable project name, a sortable meeting date and a short topic. Include former names and the participants people will remember. Test the archive with a search that doesn’t use the exact title.",
  cover: {
    type: "mind-map",
    title: "An archive entry for a renamed project",
    topic: "Meeting record",
    branches: [
      {
        label: "Project",
        detail: "Harbor path, formerly Canal walk"
      },
      {
        label: "Date",
        detail: "2026-04-16"
      },
      {
        label: "People",
        detail: "Mara Chen and Eli Ford"
      },
      {
        label: "Topic",
        detail: "Bench placement at the east gate"
      },
      {
        label: "Evidence",
        detail: "Decision at 18:20 in the restricted transcript"
      }
    ]
  },
  lead: "“Mara was there. It was around Easter. Back then we called it the canal thing.” That’s the search request your beautifully numbered folder of meeting records has to answer.",
  chapters: [
    {
      label: "The entry",
      title: "Give future readers another way in",
      body: [
        "Use an approved notes app or shared document library that searches the body of a note. Put the date and topic in the title. Keep a project alias in searchable text so a change of name won’t split the record in two.",
        {
          label: "Example archive entry",
          template: "2026-04-16 — Harbor path — East gate benches\nAlso known as Canal walk\nPresent — Mara Chen, Eli Ford\nDecision — Place two benches inside the east gate.\nEvidence — 18:20 in [restricted transcript link]\nReplaces — [earlier proposal link]"
        },
        "Replace the bracketed lines with working links, or remove a line if no earlier proposal exists. Check that the summary and the linked material each have the intended audience. Use role labels instead of names where the archive requires them."
      ]
    },
    {
      label: "The retrieval test",
      title: "Ask a colleague who missed the meeting",
      body: [
        "Give an authorized colleague only the old name, Mara’s name and the month. Have them search for “Canal walk” and “Mara”, then narrow to April 2026. Can they find the decision and tell it apart from the earlier proposal?",
        "If the search fails, test a distinctive word inside the note. A library that indexes only titles may need the alias in the title or a separate searchable index."
      ]
    }
  ],
  cta: [
    "Rename the",
    "project again.",
    "Add “Riverside route” to the aliases. Search with the oldest name and verify that the same decision still opens."
  ],
  related: [
    "A275",
    "A271"
  ]
};
