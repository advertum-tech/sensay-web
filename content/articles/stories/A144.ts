import type { StorySource } from "./types";

export const story144: StorySource = {
  id: "A144",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Crash recovery",
  headline: [
    "Can you recover dictated text",
    "after an app crash?"
  ],
  summary: "Save a copy of the destination document first. Look for an inserted passage, a matching transcript or saved audio, in that order. An interrupted entry may be recoverable. A crash before anything was saved can leave no usable copy.",
  cover: {
    type: "decision-tree",
    title: "After saving the draft",
    question: "Does History contain matching text or usable audio?",
    yes: {
      label: "Copy or retry",
      detail: "Copy existing text first. Only retry clearly identified audio with an approved service."
    },
    no: {
      label: "Look for a backup",
      detail: "Check the writing app’s saved versions. Reconstruct only the missing part."
    }
  },
  lead: "You’ve written a recipe and corrected “teaspoons” to “tablespoons.” The dictation app quits halfway through the method. Restoring the whole document from an earlier version could quietly change the ingredients back.",
  chapters: [
    {
      label: "Protect the latest words",
      title: "Find the last complete instruction",
      body: [
        "Save the working document under a new name. If the writing app quit too, preserve any recovered draft it offers as a separate copy before comparing versions. Look for the last phrase you remember, including a partial line where the cursor stood.",
        "In this example, the method ends with “fold in the oats.” You also remember dictating “let the dough rest.” Search the copy for “rest” before assuming those words are gone."
      ]
    },
    {
      label: "Reopen the dictation app",
      title: "See what reached storage",
      body: [
        "In Sensay for Mac 0.3.1, reopen History after restarting the app. Saved entries that were queued, sending or being transcribed at shutdown are marked “Interrupted.” They aren’t automatically resubmitted. Use the day, time, status and surrounding entries to identify the attempt. Duration is not shown. If several rows are indistinguishable, leave the recordings alone and check saved document versions.",
        {
          intro: "If there’s a transcript, copy it into a separate note. If only audio remains, check that the current service may receive it and follow",
          storyId: "A145",
          label: "the retry steps",
          outro: ". If text appears in History, copy it yourself. If you see “No text returned” or another failure, keep the recording and check saved document versions."
        },
        "With no matching material, check any earlier saved versions in the writing app without replacing the new copy. If the sentence never reached either app’s storage, reconstruct it from memory and mark uncertain details."
      ]
    }
  ],
  cta: [
    "Compare the",
    "two changes.",
    "Check that the oats appear once, the resting step follows and your corrected unit is still “tablespoons.”"
  ],
  related: [
    "A146",
    "A139"
  ]
};
