import type { StorySource } from "./types";

export const story217: StorySource = {
  id: "A217",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Study notes",
  headline: [
    "Dictate a question",
    "while watching a tutorial"
  ],
  summary: "Pause the lesson at the first step you can’t reproduce. Save the video link and elapsed time, then dictate your question with the last result you could match. Check that the reference gets you back to that step.",
  cover: {
    type: "flowchart",
    title: "A missing brush menu",
    steps: [
      {
        label: "Pause the lesson",
        detail: "Stop when the instructor opens Brushes."
      },
      {
        label: "Mark the moment",
        detail: "Copy the lesson link and note 06:12 elapsed."
      },
      {
        label: "Ask by voice",
        detail: "“I see the same toolbar, but where did the Brushes panel come from?”"
      },
      {
        label: "Replay",
        detail: "Start a few seconds earlier and watch the panel open."
      }
    ]
  },
  lead: "Six minutes into a drawing lesson the instructor picks a brush you’d like to try. By the time you’ve finished looking for it, the sky in the picture has changed color twice.",
  chapters: [
    {
      label: "The pause",
      title: "Keep the lesson out of the question",
      body: [
        "Suppose you can see Brushes at 06:12. Pause playback and write the lesson title and time in a note. Paste the lesson address. If the player offers a link to the current time, copy that link and still include 06:12 in plain text.",
        {
          intro: "Click below the reference. With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " set up, hold your shortcut to dictate your own question and release it before resuming the video. Check that the sentence appeared in the note. Keep the player silent during the take."
        },
        {
          label: "Question to save with the lesson",
          template: "Painting skies — [paste lesson link] — 06:12 elapsed\nI see the same toolbar as the instructor. Where did the Brushes panel come from?\nLast matching step — New canvas at 06:04."
        }
      ]
    },
    {
      label: "The replay",
      title: "Go back to the last match",
      body: [
        "Open the saved link and check the lesson title. If the player starts at the beginning, seek to 06:04. In this example you see a keyboard shortcut flash at 06:09. Copy it exactly and try it on your canvas.",
        "If the panel is already open at 06:04, add that to the question. A tutor can now look for a setup difference instead of repeating the brush selection. Remove any private access link before sharing the question."
      ]
    }
  ],
  cta: [
    "Return to",
    "the canvas.",
    "Close the lesson and use just the note to reach the last frame you could reproduce."
  ],
  related: [
    "A415",
    "A236"
  ]
};
