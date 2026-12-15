import type { StorySource } from "./types";

export const story188: StorySource = {
  id: "A188",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Proposals",
  headline: [
    "Dictate a proposal outline",
    "before you format it"
  ],
  summary: "Say what the client will receive, which inputs you expect and what would change the scope. Read the outline back against one extra request before you put it into a proposal template.",
  cover: {
    type: "mind-map",
    title: "A proposal for an audio walk",
    topic: "Museum pilot",
    branches: [
      {
        label: "Purpose",
        detail: "Let visitors follow a short route through the east wing."
      },
      {
        label: "Inputs",
        detail: "The museum supplies approved English scripts and recorded narration for three stops."
      },
      {
        label: "Included",
        detail: "Edit three English recordings and deliver three MP3 files."
      },
      {
        label: "Change trigger",
        detail: "A fourth stop or another language needs a revised scope."
      }
    ]
  },
  lead: "“Could you do that in French too?” The first version of the proposal says “produce an audio walk”. Nobody reading those four words could tell whether the answer is yes.",
  chapters: [
    {
      label: "The outline",
      title: "Count from the visitor’s side",
      body: [
        "Open your approved brief. Describe the walk to someone who has never been inside the museum. Start a fresh line when you get to what the museum has to supply. Add the file count while the three stops are still in your head.",
        {
          intro: "If you use",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", speak each part into a blank document and release the shortcut between sections. Type the section labels and file formats after the wording settles."
        },
        {
          label: "Scope to read back",
          template: "Goal — a short audio walk through the east wing.\nMuseum supplies — approved English scripts and recorded narration for three stops.\nWe deliver — three edited English MP3 files, one per stop.\nOutside scope — translation and new recording sessions.\nChange rule — confirm a revised scope before adding stops or languages."
        }
      ]
    },
    {
      label: "One extra request",
      title: "Find the sentence it changes",
      body: [
        "French versions would require another set of inputs and outputs. A replacement recording for the same stop raises a different question about revisions. If that came up in the conversation, agree how many replacement takes are covered before estimating the job.",
        "Format the outline only after someone else can match each file to a supplied recording. Keep dates and fees open until you can support them."
      ]
    }
  ],
  cta: [
    "Try a",
    "fourth stop.",
    "Point to the line that would make you revisit the proposal before editing another file."
  ],
  related: [
    "A184",
    "A180"
  ]
};
