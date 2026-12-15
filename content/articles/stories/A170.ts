import type { StorySource } from "./types";

export const story170: StorySource = {
  id: "A170",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  topic: "Specialist vocabulary",
  headline: [
    "Get technical terms right",
    "in a dictated handover"
  ],
  summary: "Prepare a short list of exact terms from the project. Test the most troublesome one in a realistic sentence, then compare the transcript with your list. Use a manual correction for precise spelling or symbols that speech keeps losing.",
  cover: {
    type: "flowchart",
    title: "From a glossary to a handover",
    steps: [
      {
        label: "Collect",
        detail: "Copy the exact terms from the project’s own labels."
      },
      {
        label: "Test",
        detail: "Say one sentence that makes the intended meaning clear."
      },
      {
        label: "Compare",
        detail: "Check spelling, case and symbols against the list."
      },
      {
        label: "Repeat",
        detail: "Try a second context. Type persistent trouble spots."
      }
    ]
  },
  lead: "“The cash is warm.” In a bakery that might merit a question. In a software handover, it’s a good reason to reopen the project glossary before passing the note to the next shift.",
  chapters: [
    {
      label: "Three entries",
      title: "Write down the differences",
      body: [
        "Imagine a project with a cache, a component named CacheBox and an internal label cache_v2. Copy the three forms from the project. Add a plain description next to each so you know which one belongs in the sentence.",
        "In a separate note, dictate “The image cache is warm after the first request.” Finish recording. If it says “cash,” correct that occurrence. Keep the saved spelling list beside the note. Writing a glossary for yourself doesn’t establish that your app has learned it."
      ]
    },
    {
      label: "A different context",
      title: "Test the useful part",
      body: [
        "Try “Clear the cache before comparing the two thumbnails.” Count which uses need correction. If your app offers another compatible model and both are approved for the text, select the second model for a trial. Repeat both sentences in the same conditions. Compare how often you had to correct “cache” on each model before deciding which to keep.",
        "Now write “CacheBox reads cache_v2.” Paste the exact identifiers from the project and dictate the surrounding explanation if you have one. For a line this short, you may finish faster with the keyboard.",
        {
          intro: "If the handover also mentions “RAM usage,” try",
          storyId: "A162",
          label: "saying the acronym as a word and as separate letters",
          outro: ". Keep the version that produces the exact label your teammate will see."
        }
      ]
    }
  ],
  cta: [
    "Check the",
    "handover.",
    "Can you tell which term names the component and which names its internal label? Compare both forms with the project before handing over the note."
  ],
  related: [
    "A166",
    "A373"
  ]
};
