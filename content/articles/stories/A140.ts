import type { StorySource } from "./types";

export const story140: StorySource = {
  id: "A140",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Wrong destination",
  headline: [
    "Why dictation landed",
    "in the wrong window"
  ],
  summary: "Some dictation tools insert text into whichever field is active when the result arrives. If your sentence went elsewhere, pause before dictating again. Check both windows, preserve a safe copy when appropriate and move only the missing words.",
  cover: {
    type: "flowchart",
    title: "Where was the cursor?",
    steps: [
      {
        label: "Recording",
        detail: "Compare the intended field with where the cursor actually was at the start."
      },
      {
        label: "Waiting",
        detail: "Recall the last click or window change after you stopped speaking."
      },
      {
        label: "Insertion",
        detail: "Find the actual words and check whether the other field saved or sent them."
      },
      {
        label: "Recovery",
        detail: "Compare both places. Transfer only text that’s missing, once."
      }
    ]
  },
  lead: "You dictate “Use the west staircase” into a building guide. You click a file search box to check a floor plan. Suddenly the computer is looking for a file called “Use the west staircase.”",
  chapters: [
    {
      label: "Containment",
      title: "Find the sentence before tidying up",
      body: [
        "Stop recording if the microphone is still active. Wait for any pending result. Think back to where the cursor was when you began. If it was already in search, the wrong field had focus from the start. Look at the original paragraph, the search field and the last window you touched. In the example, leave the search unsubmitted.",
        "A shared document can autosave. A search box may send suggestions as you type. If the line was sensitive, check who could have received it and follow your organization’s incident process. Clearing a field won’t retract a message. Avoid putting restricted text on a shared clipboard."
      ]
    },
    {
      label: "Recovery",
      title: "Count what’s already there",
      body: [
        "For this harmless example, check the guide first. If the whole sentence is there, remove only the stray words from the search box. If the guide ends at “Use the west,” you need just “staircase.”",
        "If the entire sentence is missing, copy it from the search field, place the cursor after the correct paragraph and paste once. Confirm the result before deleting the stray text. Avoid a blind Undo in either window. It might reverse an unrelated edit."
      ]
    },
    {
      label: "Retest",
      title: "Use two disposable drafts",
      body: [
        "Open two blank local documents. In the first, dictate “Blue landing” and stay there until the text appears. Repeat with “Green landing” and the second document as your starting point. Check that each line appears once in its own file.",
        "If either sentence crosses windows while you keep the cursor still, note which app was active at each step. A focus change is one explanation. Your tool’s delivery settings may need a closer look."
      ]
    }
  ],
  cta: [
    "Read the",
    "guide once.",
    "The visitor should see one instruction about the west staircase, and your search box should be back to its previous contents."
  ],
  related: [
    "A065",
    "A152"
  ]
};
