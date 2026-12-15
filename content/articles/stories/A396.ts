import type { StorySource } from "./types";

export const story396: StorySource = {
  id: "A396",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Second-language writing",
  headline: [
    "Write in a second language",
    "one spoken sentence at a time"
  ],
  summary: "Dictate a sentence you’ve composed in the language you’re learning. Check that the transcript matches what you said, then look up one expression and edit it yourself. Accurate recognition alone can leave a grammar mistake intact.",
  cover: {
    type: "before-after",
    title: "An invitation to discuss a trip",
    before: {
      label: "The writer’s own first draft",
      text: "Can we discuss about the trip tomorrow?",
      highlight: "discuss about"
    },
    after: {
      label: "Edited by hand after a usage check",
      text: "Can we discuss the trip tomorrow?",
      highlight: "discuss"
    }
  },
  lead: "You’ve just read “Can we discuss about the trip tomorrow?” back to yourself. It’s exactly what you said. That’s useful evidence when deciding what to do next.",
  chapters: [
    {
      label: "The recording",
      title: "Start with the sentence you have",
      body: [
        "Use English recognition for this example. Put the cursor in a draft and say the invitation as you would to a friend. Stop and compare the text with the words you meant to speak. If “trip” came back as “trick,” restore the intended word first.",
        "Now mark the expression you’re unsure about. Here the writer remembers hearing “talk about the trip” and wonders if discuss works the same way. Keep a copy of the spoken version until you’ve checked."
      ]
    },
    {
      label: "The usage check",
      title: "Look up the verb with its object",
      body: [
        {
          intro: "The",
          link: "https://downloads.bbc.co.uk/worldservice/learningenglish/quiznet/pdfs/48_verb_prep.pdf#page=3",
          label: "BBC Learning English answer key on page 3",
          outro: " shows the topic directly after the verb. Delete about and its following space. Read “Can we discuss the trip tomorrow?” If you prefer “Can we talk about the trip tomorrow?” keep about with talk."
        },
        "Write one more invitation with the same pattern. “Can we discuss the budget on Thursday?” Compare the topic and day with what you meant. If you need someone to produce a version in another language, that calls for a separate translation request."
      ]
    }
  ],
  cta: [
    "Change the",
    "verb back.",
    "Replace “discuss” with “talk” in the budget invitation. Check which small word you now need before “the budget.”"
  ],
  related: [
    "A209",
    "A250"
  ]
};
