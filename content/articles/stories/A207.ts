import type { StorySource } from "./types";

export const story207: StorySource = {
  id: "A207",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Student writing",
  headline: [
    "Speech to text for notes",
    "and an essay draft"
  ],
  summary: "Try Google Docs voice typing for notes and essays you keep in Docs. If you draft across apps, try Wispr Flow in each destination and check its free allowance. Dictate your own recollection after class and verify the terms against your course material.",
  cover: {
    type: "comparison",
    title: "From lecture to essay",
    criterion: "Check",
    options: [
      {
        label: "Google Docs"
      },
      {
        label: "Wispr Flow on desktop"
      }
    ],
    rows: [
      {
        label: "Recap",
        values: [
          "Speak into a private document.",
          "Try a note app with your shortcut."
        ]
      },
      {
        label: "Essay",
        values: [
          "Move the checked term into a fresh paragraph.",
          "Dictate in the essay editor and check the term again."
        ]
      },
      {
        label: "Budget",
        values: [
          "Check access to Docs and a supported browser.",
          "Check the weekly word allowance for notes plus drafts."
        ]
      }
    ]
  },
  lead: "“Dispersal” and “dispersion” both look at home in biology notes. Choose the wrong one in your first paragraph and you may spend the rest of the essay answering a different question.",
  chapters: [
    {
      label: "After class",
      title: "Make two sentences from memory",
      body: [
        "Imagine a lecture on seeds. After class, say in your own words, “A burr can hitch a ride on a coat. I need the term for movement away from the parent plant.” Leave the question visible while you check your reading. In this example the handout says “seed dispersal”. Add the handout title and page by hand. If your seminar group agreed to collect samples, keep who promised what in a separate meeting note.",
        {
          intro: "In a desktop Chrome tab, open an editable Google document. Choose",
          link: "https://support.google.com/accessibility/answer/4492226?hl=en",
          label: "Tools → Voice typing",
          outro: ", select the language, click the microphone and allow access. Stop by clicking it again."
        }
      ]
    },
    {
      label: "The introduction",
      title: "Write a claim you can support",
      body: [
        "Start a new paragraph. Try “Seed dispersal depends in part on how a seed travels. This essay compares seeds carried on clothing with seeds moved by wind.” Read the draft aloud or play it back. Does the first sentence still say “dispersal”? The example is a draft. Add your own evidence before submitting it.",
        {
          intro: "To try",
          link: "https://docs.wisprflow.ai/articles/6409258247-starting-your-first-dictation",
          label: "Wispr Flow",
          outro: " on a supported Mac or Windows PC, hold the configured shortcut in your note app, speak and release. Repeat the essay in its actual editor. If transfer requires copying, include the source note when you move it."
        }
      ]
    },
    {
      label: "The week",
      title: "Count both kinds of writing",
      body: [
        {
          intro: "Four recaps at 150 words plus two drafts at 500 words make 1,600 words before retries. Compare your total with",
          link: "https://docs.wisprflow.ai/articles/4760791189-free-tier-weekly-word-cap-and-bonus-words-remove-desktop-trial-experiment",
          label: "the allowance on Flow Free",
          outro: ", which varies by account. Plan terms checked December 15, 2026."
        },
        {
          intro: "If you study on a train without Wi-Fi,",
          link: "https://handy.computer/docs",
          label: "download a Handy model",
          outro: " before you leave. Use plain local transcription in a note saved on the laptop. Dictate your own recap and check that you can reopen it offline.",
        },
        {
          intro: "If your notes live in one app and your essay in a browser, compare",
          storyId: "A377",
          label: "desktop dictation shortcuts",
          outro: " while connected. Try one sentence in each window before deciding. A recap in your own words is a different task from recording a lecture.",
        },
        "Stay in Docs if the notes and introduction already belong together. An app that follows the cursor earns its place when it saves you transferring drafts and keeps the term intact in both places."
      ]
    }
  ],
  cta: [
    "Find the",
    "source page.",
    "Search for the key term in your introduction and confirm you can get back to the exact page you checked."
  ],
  related: [
    "A325",
    "A053"
  ]
};
