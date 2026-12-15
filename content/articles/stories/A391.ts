import type { StorySource } from "./types";

export const story391: StorySource = {
  id: "A391",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Portuguese variants",
  headline: [
    "Choose Brazilian or European",
    "Portuguese for dictation"
  ],
  summary: "Choose a speech option that fits the way you speak, then check the draft against the spelling your readers expect. Google Docs lists Portuguese for Brazil and Portugal separately. Test a word that differs in the two written versions.",
  cover: {
    type: "comparison",
    title: "A reference sentence for each audience",
    criterion: "Check",
    options: [
      {
        label: "Brazil"
      },
      {
        label: "Portugal"
      }
    ],
    rows: [
      {
        label: "Docs voice option",
        values: [
          "Portuguese (Brazil)",
          "Portuguese (Portugal)"
        ]
      },
      {
        label: "Reference spelling",
        values: [
          "bebê with a circumflex",
          "bebé with an acute accent"
        ]
      },
      {
        label: "Intended sentence",
        values: [
          "O bebê dormiu.",
          "O bebé dormiu."
        ]
      },
      {
        label: "Check",
        values: [
          "Compare the final ê with the Brazilian copy.",
          "Compare the final é with the Portuguese copy."
        ]
      }
    ]
  },
  lead: "Suppose you’re preparing two editions of a picture book. The baby falls asleep on the same page in both. The accent over the last letter changes.",
  chapters: [
    {
      label: "The two copies",
      title: "Write the references before speaking",
      body: [
        {
          intro: "Check",
          link: "https://dicionario.priberam.org/beb%C3%A9",
          label: "Priberam’s entry for bebé",
          outro: ". It lists bebê for Brazil and bebé for Portugal. Label two practice lines with the intended audience. Both sentences mean “The baby slept.”"
        },
        {
          intro: "In a desktop Google document, open",
          link: "https://support.google.com/docs/answer/4492226?hl=en",
          label: "Tools → Voice typing",
          outro: ". Choose the Portuguese option closest to your speech, start the microphone, say the line naturally and stop. Try the other option on a fresh line with the same reading. Keep a note of which setting produced each draft."
        },
        "Compare the noun with each edition’s reference. A Brazilian speaker preparing a Portuguese edition can keep the setting that captures the sentence best and edit the spelling for that edition."
      ]
    },
    {
      label: "The evidence",
      title: "Check for a whole word first",
      body: [
        {
          intro: "In a separate file check, we used two synthetic voices with the same",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2 multilingual Tiny model and one language setting, pt. Luciana reading the Brazilian line yielded “O bebê dormiu.” Joana reading the Portuguese line yielded “Obede dormiu.”"
        },
        "That second draft needs the article and noun restored together. It tells us nothing about the relative quality of the two Docs options. We changed both the voice and the written input in the file check."
      ]
    }
  ],
  cta: [
    "Swap the",
    "edition labels.",
    "Look at the two intended sentences again. Which final vowel would need changing in each copy?"
  ],
  related: [
    "A397",
    "A384"
  ]
};
