import type { StorySource } from "./types";

export const story193: StorySource = {
  id: "A193",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Application forms",
  headline: [
    "Dictate a long answer",
    "before it goes in the form"
  ],
  summary: "Save a separate draft for each question. Check whether the form limits words or characters, then paste a shorter copy and inspect the last sentence. Keep the original until you know the form saved the whole answer.",
  cover: {
    type: "flowchart",
    title: "An answer that fits",
    steps: [
      {
        label: "Read",
        detail: "Copy the question and its limit into a permitted note."
      },
      {
        label: "Draft",
        detail: "Dictate the full example and save it outside the form."
      },
      {
        label: "Trim",
        detail: "Shorten a copy using the unit the form counts."
      },
      {
        label: "Transfer",
        detail: "Paste into the right box and check the ending."
      },
      {
        label: "Confirm",
        detail: "Use the form’s save or review step if available."
      }
    ]
  },
  lead: "A grant application asks for one example of work you did at a community garden. There are four large text boxes. The one about your experience allows just 75 characters, including spaces.",
  chapters: [
    {
      label: "The long version",
      title: "Let the first take run over",
      body: [
        {
          intro: "In a separate document, use the question as a heading. With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", click on the blank line below it, hold your shortcut, speak and release. Save the document wherever the application information is allowed to live."
        },
        "Here’s an 83-character draft, counting the period and spaces inside the sentence.",
        {
          label: "First take",
          template: "I matched 42 plant labels to the garden map by hand and flagged six missing labels."
        }
      ]
    },
    {
      label: "Eight characters too many",
      title: "Protect the evidence",
      body: [
        "Keep the quantity and the finding. Drop “by hand” and use a second short sentence. The version below takes 74 characters. Copy just the answer, without the heading or a trailing line break.",
        {
          label: "Short version",
          template: "I matched 42 plant labels to the garden map. I flagged six missing labels."
        }
      ]
    },
    {
      label: "The destination",
      title: "Read the question again",
      body: [
        "Paste into the experience box. Check the form’s own count and the last words. A site may truncate pasted text or flag it only when you continue. If the count differs, look for extra spaces and breaks. Use Save draft or a review page if offered. Avoid reloading an unsaved form.",
        "Keep the longer version. If you later apply for a garden job, the detail about matching labels by hand may be the strongest evidence in your cover letter."
      ]
    }
  ],
  cta: [
    "Find all",
    "six labels.",
    "Locate “six missing labels.” in the form and compare the number with the saved answer before moving on."
  ],
  related: [
    "A194",
    "A075"
  ]
};
