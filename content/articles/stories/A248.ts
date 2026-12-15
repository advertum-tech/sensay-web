import type { StorySource } from "./types";

export const story248: StorySource = {
  id: "A248",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Learning prompts",
  headline: [
    "Dictate a request for",
    "a beginner’s explanation"
  ],
  summary: "Tell the assistant what you already understand and give it a small example to work through. Ask for one unfamiliar idea at a time. Save a second example for yourself so you can test what you learned.",
  cover: {
    type: "before-after",
    title: "A first lesson in the median",
    before: {
      label: "Loose question",
      text: "Explain the median to me."
    },
    after: {
      label: "Question with a starting point",
      text: "I know how to find an average. Use the waits 9, 2 and 4 minutes to explain the median. Show the order and tell me which value sits in the middle. Stop after this odd-sized example.",
      highlight: "Show the order"
    }
  },
  lead: "The café’s last three customers waited 9, 2 and 4 minutes. A friend says the median wait was four minutes. Looking at the slip, you see a two right in the middle.",
  chapters: [
    {
      label: "The learner",
      title: "Tell the microphone where you got stuck",
      body: [
        "Say that you can add the three numbers and divide by three. That gives five, the arithmetic mean. Ask why someone reporting the same waits might use four. One sentence about your confusion gives the assistant a more useful starting point than a request for an easier explanation.",
        {
          label: "Voice prompt for a short lesson",
          template: "I can calculate the arithmetic mean. My wait times in minutes were 9, 2 and 4 in arrival order. Why is the median 4 when the middle entry on my slip is 2? Show one rearrangement and explain it in two sentences. Stick to three observations. Leave me one unsolved practice question."
        }
      ]
    },
    {
      label: "The check",
      title: "Change the longest wait",
      body: [
        "Sort the slips yourself. In the order 2, 4, 9 there’s one wait below four and one above. That’s the middle you were looking for.",
        "Replace nine with thirty. The mean is now twelve. The median stays at four because the new longest wait is still above four. If an explanation says both values must rise, point to the ordered slips."
      ]
    }
  ],
  cta: [
    "Try a",
    "shorter wait.",
    "Replace nine with one instead. Sort all three slips before checking your answer. The new middle value should be two."
  ],
  related: [
    "A254",
    "A243"
  ]
};
