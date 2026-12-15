import type { StorySource } from "./types";

export const story318: StorySource = {
  id: "A318",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Alternative input",
  headline: [
    "When typing is uncomfortable,",
    "try dictating two form fields"
  ],
  summary: "Choose two fields you fill often. Test each one from the first word through a small correction. Keep dictation where it reduces the typing you find uncomfortable and leaves you a manageable way to finish.",
  cover: {
    type: "flowchart",
    title: "A return form in a practice note",
    steps: [
      {
        label: "Choose two entries",
        detail: "Try the reason for return and the item code."
      },
      {
        label: "Set up input",
        detail: "Put the cursor under each heading in turn. Start and stop with a gesture you can use comfortably."
      },
      {
        label: "Try an edit",
        detail: "Change the color in the reason and the last character in the code. Keep the easier method for each."
      }
    ]
  },
  lead: "A return form might take only a minute to fill. Most of the typing goes into explaining what went wrong, while most of the careful checking goes into a six-character code.",
  chapters: [
    {
      label: "The practice form",
      title: "Find a comfortable start and finish",
      body: [
        "Make a private copy with just two headings, “Reason” and “Item code.” Use invented details. Pick a voice input method you can start and stop easily. If a sustained hold is difficult, try a tool with separate start and stop actions.",
        {
          intro: "For example, with a working mic and internet on Windows 11, click below Reason and use",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows voice typing",
          outro: ". With English (US) selected, press Win + H, wait for Listening, say “I ordered a red bowl and received a green one,” then say “Stop listening.” Confirm it stopped."
        }
      ]
    },
    {
      label: "The correction",
      title: "Include the work after speaking",
      body: [
        "Suppose the order was for a blue bowl. Select “red” and replace it with “blue” using your preferred input. If selection is the difficult part, try replacing the whole line in a fresh field. Compare the effort of finishing each version.",
        "Now try “BK701A” under Item code. Correct the last letter to B. If removing spaces or repairing individual letters takes more effort than copying the exact code from an order record, reserve voice for the reason.",
        "Try the winning combination in an empty practice form in your actual app. Check that you can move between fields and keep both entries. You can also keep your existing method for both."
      ]
    }
  ],
  cta: [
    "Count the",
    "manual edits.",
    "Mark each part you still had to enter by hand. Which of the two fields would you choose to dictate tomorrow?"
  ],
  related: [
    "A320",
    "A319"
  ]
};
