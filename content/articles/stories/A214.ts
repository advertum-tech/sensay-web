import type { StorySource } from "./types";

export const story214: StorySource = {
  id: "A214",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Personal writing",
  headline: [
    "Dictate a short biography",
    "from milestones you can date"
  ],
  summary: "Tell your story in stages. Dictate a sentence about each turning point, then check every name and year against a dated source. Keep a relative phrase like “later” when you know the order but lack an exact date.",
  cover: {
    type: "flowchart",
    title: "An exhibition bio for a printmaker",
    steps: [
      {
        label: "Recall the stages",
        detail: "First class, then a group show."
      },
      {
        label: "Speak from memory",
        detail: "“I took a class with Anna Lee in 2018 and showed my work a year later.”"
      },
      {
        label: "Consult the records",
        detail: "The class receipt says Ana Lee, 2018. The show catalog says 2020."
      },
      {
        label: "Edit by hand",
        detail: "“I studied with Ana Lee in 2018 and exhibited in a group show in 2020.”"
      }
    ]
  },
  lead: "Suppose you’re writing the paragraph that will hang beside your prints. Your clearest memory of the first show is carrying a frame across town in the rain. Was that one year after your first class or two?",
  chapters: [
    {
      label: "Milestones",
      title: "Give the frame a place in the story",
      body: [
        "In a note, type two headings, “First class” and “Group show.” Click under each heading and dictate what changed. You learned to cut a printing block in class. For the show, you finally made an edition big enough to sell.",
        "Try a spoken bridge between them. “I took a class with Anna Lee in 2018 and showed my work a year later.” Leave that line in the draft while you check the records."
      ]
    },
    {
      label: "Evidence",
      title: "Check the little words that imply dates",
      body: [
        "In this example the 2018 receipt lists the teacher as Ana Lee. A catalog lists your work in the 2020 group show. Correct the spelling by hand. Changing “2019” to “2020” won’t help if the draft still says “a year later.”",
        {
          label: "Exhibition bio · Edited by hand",
          template: "I learned to cut my first printing block in Ana Lee’s class in 2018. In 2020 I exhibited in a group show with an edition large enough to sell."
        },
        "If all you have is an undated picture of yourself at the show, you can still write “I later exhibited in a group show” if you remember that sequence. Leave “first” out of the exhibition claim unless you can support it."
      ]
    }
  ],
  cta: [
    "Find a",
    "hidden date.",
    "Search your draft for “next,” “later” and “since.” Check one interval against the records for both events."
  ],
  related: [
    "A411",
    "A161"
  ]
};
