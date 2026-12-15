import type { StorySource } from "./types";

export const story415: StorySource = {
  id: "A415",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Teaching",
  headline: [
    "Save a spoken explanation",
    "without recording the lesson"
  ],
  summary: "Pause the demonstration and ask for a quiet moment. Dictate just your own explanation into a note, stop recording and return to the same point on screen. Save a small exercise that shows whether the explanation worked.",
  cover: {
    type: "flowchart",
    title: "A pause during a layout lesson",
    steps: [
      {
        label: "Freeze the example",
        detail: "Keep the narrow text box selected."
      },
      {
        label: "Save your explanation",
        detail: "Switch to a blank note and dictate “Widen the box to fit more words on a line without changing the type size.”"
      },
      {
        label: "Stop dictation",
        detail: "Check the sentence and close the recording control if needed."
      },
      {
        label: "Resume the lesson",
        detail: "Return to the box and let the learner predict what will happen."
      }
    ]
  },
  lead: "Suppose you’re showing a coworker how to fit a headline on one line. They reach for the font size again. You say, “Give the words more room.” Something clicks. You’d like to remember how you explained it.",
  chapters: [
    {
      label: "A quiet moment",
      title: "Make the note away from the learner’s voice",
      body: [
        "Tell your coworker you’d like to save your own explanation. Wait for a pause they’re comfortable with. Use a sample document and a speech service allowed for your setting. If others are talking nearby, jot down a cue and dictate later in private.",
        "Leave the narrow text box selected. Switch to a blank note and start dictation. Say the line you want to use next time, stop and check the words. Confirm the recorder is off before inviting any discussion.",
        {
          label: "Teaching note · Edited by hand",
          template: "Headline wraps to two lines in a fixed-size box.\nGive the words more room. Widen the box to fit more words on a line without changing the type size.\nTry it with automatic font resizing off."
        }
      ]
    },
    {
      label: "Back on screen",
      title: "Hand over the mouse",
      body: [
        "Return to the sample. Ask what will change if the right edge moves outward. Let your coworker widen the box until the headline fits. Compare the font size before and after.",
        "If the type grows, look for automatic resizing in that editor. Choose an example with a fixed type size or change the exercise. Save that condition with your explanation so the next lesson starts in the right state."
      ]
    }
  ],
  cta: [
    "Shrink the",
    "box again.",
    "Try the explanation in reverse. Can you make the headline wrap while keeping the letters the same size?"
  ],
  related: [
    "A217",
    "A236"
  ]
};
