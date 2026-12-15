import type { StorySource } from "./types";

export const story181: StorySource = {
  id: "A181",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Interview notes",
  headline: [
    "Dictate interview feedback",
    "from what you heard"
  ],
  summary: "Start with the interview question and the response you observed. In a separate sentence, describe how that evidence relates to the agreed criterion. Flag anything you didn’t ask about so it stays out of the conclusion.",
  cover: {
    type: "comparison",
    title: "What can another interviewer check?",
    criterion: "Check",
    options: [
      {
        label: "Observed response"
      },
      {
        label: "Interviewer’s interpretation"
      }
    ],
    rows: [
      {
        label: "Example",
        values: [
          "Asked which deadline was fixed before choosing a task.",
          "May check constraints before prioritizing."
        ]
      },
      {
        label: "Evidence limit",
        values: [
          "The exercise ended before the deadline changed.",
          "We haven’t seen how the person would revise the plan."
        ]
      },
      {
        label: "Equal deadlines",
        values: [
          "The exercise did not include two requests due today.",
          "How the person handles a tie is unknown."
        ]
      }
    ]
  },
  lead: "“Good under pressure” sounds like a compliment. In your notes you have a single question about a deadline. Another interviewer reading those words would have trouble reconstructing the exchange.",
  chapters: [
    {
      label: "The exercise",
      title: "Keep the question with the answer",
      body: [
        "Use your approved interview process. Dictate your own observations only where candidate information is allowed. Leave identifying details out of practice drafts. If the notes must stay in a restricted system with no approved voice input, type them there.",
        "In a fictional exercise, two requests arrive at once. The interviewer asks which should go first. The candidate asks whether either deadline is fixed and then chooses the request with the earlier fixed deadline. Record this as a paraphrase unless you have an exact quote."
      ]
    },
    {
      label: "The criterion",
      title: "Limit the interpretation",
      body: [
        "Suppose the rubric asks whether someone checks constraints before ordering tasks. Their question is evidence for that behavior in this exercise. It tells you little about how they handle a change of plan.",
        {
          label: "Feedback for this exercise",
          template: "Prompt — Two requests arrive at once. Which should go first?\nCriterion — checks constraints before prioritizing.\nObservation — asked which deadline was fixed, then chose the request with the earlier fixed deadline.\nInterpretation — checked timing before choosing in this exercise.\nOpen question — how would the order change if both requests became due today?"
        }
      ]
    },
    {
      label: "The review",
      title: "Remove the adjectives",
      body: [
        "Read the observation by itself. If you have only “confident” or “disorganized”, return to the example. If the notes contain no relevant answer, record that gap."
      ]
    }
  ],
  cta: [
    "Trace one",
    "conclusion.",
    "Point to the candidate’s action behind each claim. Leave any claim without an example out of the feedback."
  ],
  related: [
    "A182",
    "A344"
  ]
};
