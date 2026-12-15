import type { StorySource } from "./types";

export const story404: StorySource = {
  id: "A404",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Task lists",
  headline: [
    "Turn one spoken note",
    "into three tasks"
  ],
  summary: "Dictate into a temporary note, resolve any spoken correction and split the actions by hand. Create a separate task for each line and set its due date in the task manager. A multiline paste can still leave you with one checkbox.",
  cover: {
    type: "before-after",
    title: "A June 2027 packing list",
    before: {
      label: "Spoken example",
      text: "Book the van June 3, actually June 4. Pack the lights June 5. Return the keys June 7.",
      highlight: "June 3, actually"
    },
    after: {
      label: "Edited by hand",
      text: "Book the van — 4 Jun 2027\nPack the lights — 5 Jun 2027\nReturn the keys — 7 Jun 2027",
      highlight: "4 Jun 2027"
    }
  },
  lead: "The van booking has moved by a day. The lights and the keys haven’t. A calendar that shifts everything forward would introduce two new mistakes.",
  chapters: [
    {
      label: "The correction",
      title: "Which date did you take back?",
      body: [
        "Suppose you’re arranging a move in June 2027. Open a plain note, start your usual dictation tool and say “Book the van June third, actually June fourth. Pack the lights June fifth. Return the keys June seventh.” Stop.",
        "Underline the three verbs. The correction belongs to “book”. Delete June 3 and keep June 4. Leave the other two dates alone. If the transcript dropped the correction, restore it from your calendar before splitting the note."
      ]
    },
    {
      label: "Three entries",
      title: "Make the dates real",
      body: [
        "Create a task called “Book the van”. Set its due date with the date picker to June 4, 2027. Create “Pack the lights” for June 5 and “Return the keys” for June 7. If your manager offers a choice when you paste multiple lines, choose separate tasks and still inspect each date field.",
        "Typing a date in the title may leave the due date empty. Check the scheduled view. If the app chose this year instead of 2027, correct the year in the date picker."
      ]
    },
    {
      label: "The count",
      title: "Test one checkbox",
      body: [
        "In a disposable copy, mark only the van task complete. The lights and keys should remain open. If one click clears the entire list, undo it and rebuild the entries one at a time."
      ]
    }
  ],
  cta: [
    "Look at",
    "June 3.",
    "Make sure the old van booking hasn’t survived as a fourth reminder."
  ],
  related: [
    "A164",
    "A160"
  ]
};
