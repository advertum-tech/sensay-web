import type { StorySource } from "./types";

export const story268: StorySource = {
  id: "A268",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Research interviews",
  headline: [
    "Transcribe a research interview",
    "without smoothing away the evidence"
  ],
  summary: "Choose how much detail to keep from the question your study asks. Define speaker labels, time references and a convention for unclear audio. Test those choices on a short exchange before transcribing the rest.",
  cover: {
    type: "mind-map",
    title: "A first pass through an interview",
    topic: "Study of hesitation",
    branches: [
      {
        label: "Speakers",
        detail: "I for interviewer, P03 for participant."
      },
      {
        label: "Words",
        detail: "Keep restarts because the study examines changes of mind."
      },
      {
        label: "Pauses",
        detail: "Use [pause] for a noticeable break. Define any measured threshold separately."
      },
      {
        label: "Uncertainty",
        detail: "Mark [unclear] with the recording time so a reviewer can return."
      }
    ]
  },
  lead: "“I chose Tuesday.” It’s a tidy answer to a scheduling question. It would be a poor record of someone saying “I chose Monday. Well, Tuesday, I suppose.”",
  chapters: [
    {
      label: "The study",
      title: "Start by writing down what must survive",
      body: [
        "Imagine studying how people revise a choice. Cutting the first answer would erase the event you want to examine. A team indexing final appointment days might instead keep a separate field for Tuesday, with a pointer to the full exchange.",
        {
          intro: "Work from an authorized recording. Assign stable participant codes and keep any identity key separate under your project’s access rules. The",
          link: "https://ukdataservice.ac.uk/app/uploads/ukda-example-transcription-instructions.pdf",
          label: "UK Data Archive’s example instructions",
          outro: " show how a project can specify what to retain and how to mark inaudible speech."
        }
      ]
    },
    {
      label: "The first minute",
      title: "Try the convention on one difficult turn",
      body: [
        {
          label: "Sample transcription key and excerpt",
          template: "I = interviewer. P03 = participant. Times are minutes and seconds from the original recording.\nKeep restarts. [pause] marks a noticeable break without measuring its length. [unclear] marks unresolved speech at the time beside it.\n\n01:12 I — Which day did you choose?\n01:15 P03 — I chose Monday. [pause] Well, Tuesday, I suppose.\n01:21 P03 — It was after [unclear 01:23]."
        },
        "Replay the last phrase and have another authorized listener check it without suggesting an answer. If the sound remains unclear, keep the mark. When you change a convention, revisit the first page so later passages follow the same rule."
      ]
    }
  ],
  cta: [
    "Remove the",
    "first answer.",
    "Would a reader still know that P03 changed their mind? Restore the words your research question depends on."
  ],
  related: [
    "A270",
    "A265"
  ]
};
