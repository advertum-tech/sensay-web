import type { StorySource } from "./types";

export const story399: StorySource = {
  id: "A399",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Writing tasks",
  headline: [
    "Which parts of a job",
    "should you dictate?"
  ],
  summary: "Use voice for explanations you can say naturally. Type or copy exact strings and set up the structure yourself. For a mixed document, decide separately for each part. Leave sensitive material out of speech wherever it could be overheard or sent somewhere inappropriate.",
  cover: {
    type: "decision-tree",
    title: "One job, several input choices",
    question: "Does this part need exact characters or a fixed structure?",
    yes: {
      label: "Use the keyboard first",
      detail: "Enter the code or prepare the field. Dictate free text separately only if appropriate."
    },
    no: {
      label: "Try speaking",
      detail: "If appropriate, explain the idea aloud. Check the result before using it."
    }
  },
  lead: "The long part of a return form is a serial number. The short part is “The lid won’t close.” If you pick an input method by character count, the serial number gets the microphone.",
  chapters: [
    {
      label: "One return form",
      title: "Work across the fields",
      body: [
        "Use an unsent practice form with fictional details. Copy the sample identifier RT-0042-UX-0108-PQ-7345-99 from your source. Check the leading zeros in 0042 and 0108. Choose “Damaged” from the reason menu yourself if it fits. A dictation tool that produces text may have no way to select that option.",
        "Click into the explanation field. If it’s appropriate to speak, dictate “The lid won’t close after the first use. The latch moves but won’t catch.” Finish the take and make sure both negatives survived."
      ]
    },
    {
      label: "A change of setting",
      title: "Keep the useful split",
      body: [
        "At a busy service counter you might type the description too. At home, with a longer explanation, you might draft the entire paragraph by voice before opening the form.",
        "If inserting prose directly interferes with the form, prepare it in an approved note and paste only the checked text. Verify the destination after the paste. A saved paragraph is little help in the serial number box."
      ]
    }
  ],
  cta: [
    "Try the",
    "reverse order.",
    "Write the explanation first. Can you still identify the three separate jobs of entering a code, choosing a reason and explaining a fault?"
  ],
  related: [
    "A165",
    "A173"
  ]
};
