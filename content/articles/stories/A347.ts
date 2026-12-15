import type { StorySource } from "./types";

export const story347: StorySource = {
  id: "A347",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Context and privacy",
  headline: [
    "Can dictation apps read",
    "the text around your cursor?"
  ],
  summary: "Some can. Check whether your app reads nearby words on the device, sends them to a service or uses a separate screenshot feature. Accurate spelling alone can’t establish which of those happened.",
  cover: {
    type: "decision-tree",
    title: "Reading a desktop app’s documentation",
    question: "Does the developer say when surrounding text is sent?",
    yes: {
      label: "Match the conditions",
      detail: "Check the platform, feature, selection and active setting against that description."
    },
    no: {
      label: "Keep the question open",
      detail: "Ask about nearby text and screenshots separately before using a private draft."
    }
  },
  lead: "You type “Dear Mirelle” at the top of a message. The first time you dictate the name, it comes out perfectly. A dictionary, the text you typed and a lucky guess could all give you the same result.",
  chapters: [
    {
      label: "One product",
      title: "What a context switch changes",
      body: [
        {
          intro: "On Mac and Windows,",
          link: "https://docs.wisprflow.ai/articles/4678293671-Context-Awareness",
          label: "Wispr Flow’s Context Awareness guide",
          outro: " describes how available text can help with names and formatting. For a rewrite with context enabled, Flow says it sends text before and after a highlight when it can reliably locate the selection. Otherwise it sends just the highlight for that step."
        },
        "Open Flow Settings → Data and Privacy and check Context awareness. With it off, Flow says immediate surrounding text can still be read locally for spacing, capitalization and punctuation. It says that nearby text stays on the device in this mode. App identity and category still accompany dictation.",
        "Screenshots have another control. Flow says screenshots require both Context Awareness and the separate screen capture option. Turning off screenshots alone leaves the text setting to check."
      ]
    },
    {
      label: "Your field",
      title: "Try the name without the greeting",
      body: [
        "Use two disposable notes with a made-up name. Dictate “Mirelle will meet us” in a blank note, then below “Dear Mirelle” in the other. Compare the output, keeping the language and settings fixed.",
        "If the second version gets the name right, you’ve seen a difference in spelling. You still haven’t established what was sent. If the two match, you haven’t ruled out access either. Look up the feature for the platform and editor you used."
      ]
    },
    {
      label: "Missing details",
      title: "Ask about both sides of the cursor",
      body: [
        {
          label: "Question for a developer",
          template: "When I dictate in an ordinary editable field with no selection, do you read or transmit words before or after the cursor? What changes for a selected passage, a screenshot or a disabled context setting?"
        },
        "Where the answer is unclear, keep private material out of the test. If even local reading is outside your rules, a promise about transmission alone won’t settle the decision."
      ]
    }
  ],
  cta: [
    "Change the",
    "selection.",
    "Read your app’s documentation as if the entire paragraph were highlighted. Does the rule you found still apply?"
  ],
  related: [
    "A346",
    "A341"
  ]
};
