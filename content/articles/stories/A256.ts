import type { StorySource } from "./types";

export const story256: StorySource = {
  id: "A256",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  updatedAt: "2026-12-15T16:22:09Z",
  topic: "AI conversations",
  headline: [
    "Dictate a ChatGPT prompt",
    "or talk it through?"
  ],
  summary: "For voice to text in ChatGPT, use the Dictate microphone and finish the recording. Edit the transcription in the message box before sending. Use Voice when you want to hear a reply and continue speaking.",
  cover: {
    type: "comparison",
    title: "Two ways to ask ChatGPT",
    criterion: "Check",
    options: [
      {
        label: "Dictate"
      },
      {
        label: "Voice"
      }
    ],
    rows: [
      {
        label: "Goal",
        values: [
          "Prepare one exact written message.",
          "Explore a question through spoken turns."
        ]
      },
      {
        label: "Review",
        values: [
          "Edit the transcription before sending the message. Audio has already gone to the service.",
          "Expect the conversation to proceed as you speak. Check important details afterward."
        ]
      },
      {
        label: "Example",
        values: [
          "Check a title and a word limit.",
          "Hear several interpretations of a title."
        ]
      }
    ]
  },
  lead: "A radio producer needs a title for a piece about a night bus. First she wants to know what “The Last Run” makes people imagine. Later she needs a program listing that fits a very small box.",
  chapters: [
    {
      label: "Listen",
      title: "Explore the ambiguity",
      body: [
        {
          intro: "In ChatGPT where",
          link: "https://help.openai.com/en/articles/8400625-voice-mode-faq",
          label: "Voice",
          outro: " is available, start a voice conversation. Ask “If a radio piece were called The Last Run, what would you expect to hear?” Follow up on one interpretation. Does it sound like a race, a farewell or a bus route?"
        },
        "Use fictional material you’re allowed to share. If you have to approve every word first, skip this spoken exchange. You can ask the same exploratory question in a draft."
      ]
    },
    {
      label: "Read",
      title: "Set a limit you can check",
      body: [
        {
          intro: "End the conversation. In the message box, use the microphone labeled",
          link: "https://help.openai.com/en/articles/12168547-voice-dictation-faq",
          label: "Dictate",
          outro: ". Record “Write one listing for The Last Run about the final night bus. Use at most twelve words including the title.” Finish recording and inspect the transcription before sending."
        },
        "If “including” came back as “excluding,” change it. Sending audio for transcription happens before this edit. For material that cannot leave your computer, use an approved local workflow instead.",
        {
          intro: "If the box stays empty,",
          storyId: "A152",
          label: "check the ChatGPT microphone and draft",
          outro: " before repeating the prompt."
        }
      ]
    }
  ],
  cta: [
    "Count the",
    "title too.",
    "“The Last Run” uses three of the twelve words. Count the remaining words in the answer and check that a listener would expect a bus."
  ],
  related: [
    "A024",
    "A255"
  ]
};
