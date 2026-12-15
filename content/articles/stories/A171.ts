import type { StorySource } from "./types";

export const story171: StorySource = {
  id: "A171",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Editing speech",
  headline: [
    "Which filler words",
    "should you cut?"
  ],
  summary: "Remove a hesitation when the sentence makes the same claim without it. Keep words that express doubt, approximation or a change of position. Read both versions aloud before you trade the speaker’s caution for a firmer promise.",
  cover: {
    type: "before-after",
    title: "An editor trims the update",
    before: {
      label: "Spoken",
      text: "Um, I think we can fit, you know, about eight bikes in the van."
    },
    after: {
      label: "Edited by hand",
      text: "I think we can fit about eight bikes in the van.",
      highlight: "about eight"
    }
  },
  lead: "“Eight bikes fit in the van” would make a lovely short message. It might also persuade someone to leave the trailer at home. Have you actually loaded the van?",
  chapters: [
    {
      label: "The deletion test",
      title: "Try one cut at a time",
      body: [
        "Work on a copy of your own update. Take out “um” and read the rest. The estimate hasn’t changed. Remove “you know” with its surrounding commas and read it again. In this example you’re still making a guess about the same van.",
        "Now remove “about.” Eight sounds like a precise count. Take out “I think” as well and the reader may assume you measured the space. Restore those words unless you have evidence for a stronger statement."
      ]
    },
    {
      label: "A word with two jobs",
      title: "Listen to the comparison",
      body: [
        "Consider “It’s like, like a small garage in there.” The first “like” can go. The second introduces the comparison. Deleting every match would turn the van into a garage.",
        "If you use an approved editing assistant, ask it to remove hesitations while keeping estimates and uncertainty. Compare its revision with your original before sending. You still decide which words carry weight."
      ]
    }
  ],
  cta: [
    "Answer the",
    "driver.",
    "Could the driver safely promise exactly eight places on the strength of your message? If the count is untested, the answer should still be no."
  ],
  related: [
    "A176",
    "A160"
  ]
};
