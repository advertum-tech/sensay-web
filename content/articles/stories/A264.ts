import type { StorySource } from "./types";

export const story264: StorySource = {
  id: "A264",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Interviews",
  headline: [
    "When two people speak",
    "at the same time"
  ],
  summary: "If you recorded each speaker separately, listen to each track in isolation and align the lines against the mix. With a single recording, mark the overlap, keep both audible fragments and flag the missing word with its time.",
  cover: {
    type: "decision-tree",
    title: "Two voices at 12:14",
    question: "Can you hear each voice on its own track?",
    yes: {
      label: "Solo each track",
      detail: "Keep the same time origin. Replay both together to mark the overlap."
    },
    no: {
      label: "Use the mix",
      detail: "Give both lines times, mark the overlap and leave uncertain words open."
    }
  },
  lead: "The interviewer remembers hearing “Thursday.” The guest remembers saying “Tuesday.” A delivery date is riding on the difference. Their recollections belong in the notes until you check the audio.",
  chapters: [
    {
      label: "The session folder",
      title: "Look for independent voices",
      body: [
        "Open the original session, keeping an untouched copy. Mute all but one track. If the guest disappears while the interviewer stays clear, repeat with the other track. Two identical copies of the mix give you the same problem twice.",
        {
          intro: "Some",
          link: "https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0064676",
          label: "Zoom cloud recording settings",
          outro: " can save separate participant files when configured for the meeting. Look for files that already exist. Changing a setting today cannot recreate last week’s missing track."
        }
      ]
    },
    {
      label: "Two ways to write the exchange",
      title: "Keep the shared clock",
      body: [
        "Use the interview recording as your clock. Align separate exports at a common sound if they start at different times. In this example, the isolated guest track clearly says “Tuesday” and the interviewer cuts in half a second later.",
        {
          label: "Separate tracks, after listening",
          template: "12:14.0 Guest — Deliver it on Tuesday morning.\n12:14.5 Interviewer [overlap] — Thursday?"
        },
        "If you have only the mix and the weekday disappears under the question, keep the uncertainty visible. Put the marker exactly where the word went missing.",
        {
          label: "Shared recording only",
          template: "12:14.0 Guest — Deliver it on [unclear 12:14.5] morning.\n12:14.5 Interviewer [overlap] — Thursday?"
        }
      ]
    },
    {
      label: "The edit",
      title: "Keep confirmation separate",
      body: [
        "Replay from 12:12 at normal speed. If a speaker confirms Tuesday by email, add a dated note below the transcript. A reader should be able to tell which word they can verify by listening."
      ]
    }
  ],
  cta: [
    "Check the",
    "missing weekday.",
    "Read only the guest’s line in the mixed version. It should leave the weekday open."
  ],
  related: [
    "A052",
    "A150"
  ]
};
