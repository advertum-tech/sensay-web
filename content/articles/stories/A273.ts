import type { StorySource } from "./types";

export const story273: StorySource = {
  id: "A273",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Meeting follow-up",
  headline: [
    "Write a meeting recap",
    "without a recording"
  ],
  summary: "Reconstruct the discussion from memory and any written traces you have. Label what each source supports, keep disputed decisions open and ask for confirmation before anyone acts on them. Add later corrections with their source.",
  cover: {
    type: "mind-map",
    title: "Was the evening class approved?",
    topic: "A meeting without a recording",
    branches: [
      {
        label: "Remembered",
        detail: "We discussed adding an evening class."
      },
      {
        label: "Written evidence",
        detail: "The agenda says “Consider Thursday.” The booking calendar is empty."
      },
      {
        label: "Still open",
        detail: "Was Thursday approved or only proposed?"
      },
      {
        label: "Question for the chair",
        detail: "Should we publish the class or wait for a decision?"
      }
    ]
  },
  lead: "You remember three people nodding about a Thursday class. The calendar has an empty Thursday evening. A colleague is about to print the timetable.",
  chapters: [
    {
      label: "Two accounts",
      title: "Record the disagreement while it’s fresh",
      body: [
        "Imagine your recollection is “We agreed on Thursday.” A colleague remembers a plan to check teacher availability. Read the meeting agenda and check any written follow-up. “Consider Thursday” establishes that the idea was on the agenda. A free room tells you there might be space.",
        "Put the two accounts side by side. Neither nods nor an open slot settle the disagreement. Avoid putting a sentence in quotation marks as if someone had recorded it."
      ]
    },
    {
      label: "A recap to circulate",
      title: "Give the printer a usable instruction",
      body: [
        {
          intro: "If your workplace permits the speech service, you can use",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " after the call to dictate your own recollection into a note. Mark it as memory while you still know which details came from you. Add the written evidence by hand."
        },
        {
          label: "Recap for confirmation",
          template: "We discussed a Thursday evening class. I remember agreement on Thursday, but another participant recalls a teacher availability check first. The agenda lists Thursday for discussion.\n\nPlease hold the timetable. Could the chair confirm whether the class was approved for publication or whether availability still needs checking?"
        }
      ]
    },
    {
      label: "The correction",
      title: "Show what changed afterward",
      body: [
        "Suppose the chair replies in writing that the teacher still needs to confirm. Add a dated update pointing to that reply. Edited by hand, it reads “May 8, chair’s reply — Teacher availability pending. Keep Thursday off the published timetable.” Keep the earlier account labeled as recollection.",
        "If the chair instead confirms publication, replace the hold instruction in the current version and tell the printer which version to use. No answer leaves the question open."
      ]
    }
  ],
  cta: [
    "Find the",
    "printing instruction.",
    "Read the recap without your memory of the meeting. Would the printer know what to do while the chair is unavailable?"
  ],
  related: [
    "A272",
    "A276"
  ]
};
