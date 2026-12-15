import type { StorySource } from "./types";

export const story040: StorySource = {
  id: "A040",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  updatedAt: "2026-12-15T16:22:09Z",
  topic: "Windows alternatives",
  headline: [
    "Alternatives to",
    "Windows voice typing"
  ],
  summary: "Windows 11 voice typing starts with Win + H. Wispr Flow can capture a label while you hold Ctrl + Windows. Try three labels with each tool and check the text, the number of corrections and which hand stays free.",
  cover: {
    type: "comparison",
    title: "Which control suits short entries?",
    criterion: "Check",
    options: [
      {
        label: "Windows 11 voice typing"
      },
      {
        label: "Sensay on Windows x64"
      }
    ],
    rows: [
      {
        label: "Record",
        values: [
          "Press Win + H and wait for Listening.",
          "Hold the configured recording shortcut and wait for recording."
        ]
      },
      {
        label: "Finish",
        values: [
          "Say “Stop listening” in English or click the panel mic.",
          "Release after the last word."
        ]
      },
      {
        label: "Connection",
        values: [
          "Online recognition requires internet access.",
          "Hosted speech recognition needs a connection too."
        ]
      }
    ]
  },
  lead: "You’re tagging fabric samples with one hand and turning over the swatches with the other. The labels are short. Finding the microphone button between labels takes most of your attention.",
  chapters: [
    {
      label: "The control",
      title: "Make three labels",
      body: [
        {
          intro: "In a spare document, use a working mic and English input. If online speech is allowed, start",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows voice typing",
          outro: " separately for “blue stripe,” “plain cotton” and “green check.” Stop after each label. Move to the next line by hand."
        },
        {
          intro: "Could you keep one hand on the swatches? If reaching for the microphone button got in the way, repeat the test and say “Stop listening” after each English label. Check that the panel stopped and the command stayed out of the text. If that works, keep it. Otherwise try a hold shortcut on an approved workstation. With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", hold while saying one label and release to finish. Check each label before starting the next."
        }
      ]
    },
    {
      label: "Wispr Flow",
      title: "Try the same three labels in Wispr Flow",
      body: [
        {
          intro: "On a supported Windows x64 PC, check",
          link: "https://docs.wisprflow.ai/articles/6409258247-starting-your-first-dictation",
          label: "Flow’s push-to-talk binding",
          outro: ". The default is Ctrl + Windows. Stop the Windows microphone first. If another recorder uses those keys, close it for this test."
        },
        "On a blank line, hold the Flow shortcut, say “blue stripe” and release. Wait for the text before pressing Enter. Record “plain cotton” and “green check” on separate lines the same way.",
        "Compare this set with the Win + H lines. Count a misplaced word, an extra stop command or a label that landed on the previous line as a correction. With three clean lines in both sets, choose the gesture you can repeat without dropping a swatch."
      ]
    },
    {
      label: "The constraint",
      title: "Which hand is free?",
      body: [
        "If you need both hands to stretch a fabric sample, holding a key may be worse. Put the sample down before you start or stick with a start-and-stop control. Count the times you have to put the fabric down, alongside the corrections you make."
      ]
    },
    {
      label: "The shortlist",
      title: "Check the conditions before switching",
      body: [
        "Sensay’s Windows download targets x64. Have IT verify any installer first. The version 0.3.1 EXE checked on December 14, 2026 lacked an embedded digital signature. Stop if the publisher cannot be verified.",
        {
          intro: "If speech has to stay on the PC, look into",
          link: "https://handy.computer/docs",
          label: "Handy’s local recognition",
          outro: ". Check model size, language, company policy and the PC’s ability to run it. An online hold shortcut alone won’t meet an offline requirement."
        }
      ]
    }
  ],
  cta: [
    "Try one",
    "two-handed sample.",
    "Stretch the fabric and describe it. Which control lets you finish the label without letting go at the wrong moment?"
  ],
  related: [
    "A078",
    "A079"
  ]
};
