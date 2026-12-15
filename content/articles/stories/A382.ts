import type { StorySource } from "./types";

export const story382: StorySource = {
  id: "A382",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Accents",
  headline: [
    "Does dictation understand",
    "your accent?"
  ],
  summary: "Compare what you and another willing speaker get from the same words on the same setup. Repeat any mismatch and keep the original text. The results describe those particular readings. They can’t establish that an accent caused an error.",
  cover: {
    type: "flowchart",
    title: "A two-voice check",
    steps: [
      {
        label: "Fix the wording",
        detail: "Write “Please put the tomato beside the basil.” Mark both ingredients."
      },
      {
        label: "Read naturally",
        detail: "Each speaker reads the same sentence into the same setup. Keep the two drafts separate."
      },
      {
        label: "Compare",
        detail: "Check both ingredients against the written line. Repeat any difference before changing settings."
      }
    ]
  },
  lead: "Imagine asking two cooks to read a line from a recipe. You can hear the difference in how they say “tomato.” Would you be able to tell which cook spoke from the words on the screen?",
  chapters: [
    {
      label: "A small result",
      title: "Two voices, one recipe",
      body: [
        {
          intro: "We generated the line with two synthetic voices, Samantha (US English) and Daniel (British English). We transcribed the files separately using",
          link: "https://github.com/ggml-org/whisper.cpp",
          label: "whisper.cpp",
          outro: " 1.9.2, multilingual Tiny, with English selected. Both outputs matched “Please put the tomato beside the basil.”"
        },
        "That tie tells us exactly what happened to those ingredients in two generated clips. It offers little guidance about your voice, a colleague’s pronunciation or a noisy kitchen. There wasn’t even a microphone in this test."
      ]
    },
    {
      label: "Your voices",
      title: "Keep the differences you hear",
      body: [
        "With a willing colleague, pick a line you both actually use. Agree on a written reference. Use the same microphone, distance, app and language. Read it naturally, without trying to sound like each other. Save the raw drafts separately.",
        "If “basil” becomes “basin” for one person, repeat in the opposite order and put “basil” in another sentence. Does the error follow a particular reading or show up for both? Changes in pace, level and pronunciation can travel together.",
        "Write the narrow conclusion you can defend. “I needed to correct basil in both my notes” is useful when deciding which words to check. It says nothing about everyone who shares your accent."
      ]
    }
  ],
  cta: [
    "Swap the",
    "ingredients.",
    "Read “Please put the basil beside the tomato.” Check whether the same word still needs fixing in its new position."
  ],
  related: [
    "A385",
    "A358"
  ]
};
