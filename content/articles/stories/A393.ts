import type { StorySource } from "./types";

export const story393: StorySource = {
  id: "A393",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Japanese input",
  headline: [
    "Dictate Japanese and",
    "correct a name in kanji"
  ],
  summary: "In Google Docs, choose Japanese under Tools → Voice typing. Check names against the person’s own spelling. If two spellings sound the same, use a Japanese input method or copy the confirmed characters into each field.",
  cover: {
    type: "before-after",
    title: "Two spellings of Watanabe",
    before: {
      label: "Whisper Tiny output",
      text: "明日は「渡辺さん」と会議です。",
      highlight: "渡辺"
    },
    after: {
      label: "After checking the invitation",
      text: "明日は「渡邊さん」と会議です。",
      highlight: "渡邊"
    }
  },
  lead: "The invitation in this example says 渡邊. The draft says 渡辺. Both can be read Watanabe. A second recording of the same sound gives the recognizer very little reason to choose the other character.",
  chapters: [
    {
      label: "Live text",
      title: "Choose the spoken language",
      body: [
        {
          intro: "Open an editable Google document in desktop Chrome. Choose",
          link: "https://support.google.com/docs/answer/4492226?hl=en",
          label: "Tools → Voice typing",
          outro: ", select Japanese (日本語), click the microphone and allow the site to use it. Say “あしたは、わたなべさんと会議です。” Click the microphone again to stop. Check that the result is Japanese and that it describes a meeting tomorrow."
        }
      ]
    },
    {
      label: "The invitation",
      title: "Replace just the family name",
      body: [
        {
          intro: "Here’s where a successful transcription can still go wrong. For the illustration we ran a synthetic Japanese sentence through",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2 with the multilingual Tiny model and language ja. It produced the first line above. This is a separate file test. Your Docs result may differ."
        },
        "Select just the family name, keeping さん. Copy 渡邊 from the fictional invitation, or switch to Japanese keyboard input, type わたなべ and choose the matching conversion candidate. If the candidate is missing, use the verified copy. Inspect the second character at a larger zoom."
      ]
    },
    {
      label: "The other field",
      title: "Check the name again",
      body: [
        "Open a new document and dictate the same sentence into its body. In our separate Tiny test a different request to phone Watanabe came back with わたなべ in kana. A correction you made in one document is no guarantee about the next take.",
        "Search both documents for 渡邊. Check for 渡辺 and わたなべ as well. A match for one spelling doesn’t rule out another elsewhere."
      ]
    }
  ],
  cta: [
    "Check the",
    "honorific.",
    "Read the corrected phrase in both fields. Each should have the verified surname followed by a single さん."
  ],
  related: [
    "A390",
    "A044"
  ]
};
