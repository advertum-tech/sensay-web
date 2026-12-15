import type { StorySource } from "./types";

export const story272: StorySource = {
  id: "A272",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Meeting records",
  headline: [
    "Combine a meeting transcript",
    "with your own notes"
  ],
  summary: "Keep the source transcript intact. In a separate note, link each relevant passage to its location, label your own interpretation and record what still needs confirmation. Verify any quotation and speaker before circulating it.",
  cover: {
    type: "before-after",
    title: "A proposal beside its source",
    before: {
      label: "Mixed notes",
      text: "Rin said we should leave the display up through Sunday.",
      highlight: "through Sunday"
    },
    after: {
      label: "Edited by hand",
      text: "Transcript, 18:42 — A remark about spare panels is attributed to Rin. Speaker unverified.\nMy suggestion — Extend the display through Sunday.\nOpen — Does the venue agree?",
      highlight: "My suggestion"
    }
  },
  lead: "You remember thinking that the exhibition could run another day. Your notes say “Sunday!” right beside Rin’s name. By the time you write the follow-up, it’s easy to give Rin credit for an idea she never heard.",
  chapters: [
    {
      label: "The passage",
      title: "Read across the timestamp",
      body: [
        "Suppose the transcript at 18:42 attributes “We have two spare panels” to Rin. The previous question asks about damaged panels. The next speaker discusses storage. Nothing in that exchange proposes a longer exhibition.",
        {
          intro: "Keep a link to the original and the elapsed meeting time. Check the speaker and wording against an authorized recording or ask Rin before using a direct quote. If you can only inspect the transcript, describe what the transcript says and mark the attribution as unverified. Keep any",
          storyId: "A383",
          label: "translation",
          outro: " labeled separately from the original words."
        }
      ]
    },
    {
      label: "Your addition",
      title: "Give Sunday a new line",
      body: [
        {
          intro: "In an approved working note, type the reference first. To add your suggestion with",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", put the cursor on a separate line, hold the recording shortcut and say “My suggestion is to extend the display through Sunday.” Release and check that the ownership of the idea survived."
        },
        {
          label: "Edited by hand for the exhibit team",
          template: "Source — Exhibit planning call, 18:42 elapsed.\nOriginal — [link to the transcript for authorized readers]\nThe transcript attributes a mention of two spare panels to Rin. Speaker unverified.\nMy suggestion — Extend the display through Sunday.\nOpen question for the venue — Can we keep the space for another day?\nStatus — No extension confirmed in this passage."
        },
        "If you find a later decision, append its own time and source. If the venue declines, keep your proposal labeled as a proposal and update the status. Anyone reading the note should be able to trace the panels without treating Sunday as a booking."
      ]
    }
  ],
  cta: [
    "Cover your",
    "suggestion.",
    "Hide the line beginning “My suggestion.” Check that the remaining source line makes no promise about Sunday."
  ],
  related: [
    "A169",
    "A273"
  ]
};
