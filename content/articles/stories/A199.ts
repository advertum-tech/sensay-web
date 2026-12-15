import type { StorySource } from "./types";

export const story199: StorySource = {
  id: "A199",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Chapter summaries",
  headline: [
    "Retell a book chapter",
    "in your own words"
  ],
  summary: "Close the chapter and dictate its main point, the example that supports it and any limits you remember. Reopen the text and check each part. Rewrite the summary if the example made you remember a stronger claim than the author made.",
  cover: {
    type: "flowchart",
    title: "A fictional chapter on market stalls",
    steps: [
      {
        label: "Read",
        detail: "The author says moving the bread stall shortened the entrance line. Total waiting time wasn’t measured."
      },
      {
        label: "Retell",
        detail: "A reader recalls “Moving the bread stall made shopping faster.”"
      },
      {
        label: "Verify",
        detail: "Narrow the claim to the entrance line. Keep the missing total in the summary."
      }
    ]
  },
  lead: "A baker rolls a cart away from the market gate. The crowd thins. That’s the image you’re likely to carry away from this imaginary chapter. A queue at the checkout is less memorable because it never appears in the story.",
  chapters: [
    {
      label: "The retelling",
      title: "Close the book before you speak",
      body: [
        "Use this short passage as a stand-in for the chapter. “Moving stalls can change where customers wait. After the baker moved to the far wall, the line at the entrance was shorter. We didn’t track customers beyond the gate.”",
        {
          intro: "Look away. In a blank note, dictate what the author wants you to understand and one detail that convinced you. With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold the recording shortcut while speaking and release to enter your own recollection. Keep the book closed until you have a complete thought."
        }
      ]
    },
    {
      label: "The check",
      title: "Find the claim that grew",
      body: [
        "Suppose you said “Moving the bread stall made shopping faster.” Open the passage again. The author observed a shorter line at one place. A shopper could have spent just as long waiting elsewhere.",
        {
          label: "Summary, edited by hand",
          template: "Changing the layout can shift where shoppers wait. In the example, the entrance line shortened after the bread stall moved. The author didn’t measure the time people spent waiting across the market."
        },
        "For a full chapter, match each sentence of your summary to a passage. Keep page references beside any detail you plan to use later. If the example is the only part you remember, go back to the paragraph where the author explains it."
      ]
    }
  ],
  cta: [
    "Hide the",
    "bread stall.",
    "Read just the first and last sentences of the summary. Can you still explain the chapter’s idea and the limit on its evidence?"
  ],
  related: [
    "A198",
    "A200"
  ]
};
