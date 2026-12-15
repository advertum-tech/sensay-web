import type { StorySource } from "./types";

export const story295: StorySource = {
  id: "A295",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Transcript checks",
  headline: [
    "Check an automatic transcript",
    "against the recording"
  ],
  summary: "Replay passages that could change what someone does, plus a few ordinary stretches from different parts of the recording. Check for omitted speech as well as wrong words. Expand the review when a mistake recurs or when an unchecked line could have serious consequences.",
  cover: {
    type: "flowchart",
    title: "A review of a recorded rehearsal",
    steps: [
      {
        label: "Find",
        detail: "The transcript says “Move stand four.”"
      },
      {
        label: "Replay",
        detail: "Start before the cue at 22:14 and listen through the response."
      },
      {
        label: "Compare",
        detail: "The director says “Don’t move stand four.”"
      },
      {
        label: "Escalate",
        detail: "Correct the line and check every movement cue before using the list."
      }
    ]
  },
  lead: "The transcript has the right speaker, the right stand and the right number. It also tells the stage crew to do the one thing the director asked them to avoid.",
  chapters: [
    {
      label: "The sample",
      title: "Start from both ends of the problem",
      body: [
        "First scan the draft for names, numbers, corrections and instructions. Replay the relevant turns. For a rough index of a long rehearsal, also pick a continuous section near the beginning, middle and end. Include a stretch where people talk over one another.",
        "Now start from the recording. Choose an audible passage without looking at the draft and find it on the page. A search through the transcript alone will never reveal a whole missing exchange."
      ]
    },
    {
      label: "The threshold",
      title: "Decide what the next error costs",
      body: [
        "For the rehearsal, one missing negative is enough to check every instruction against the audio. If speakers are repeatedly swapped or whole passages disappear, review the recording from start to finish. A sample can help locate problems. It can’t certify the rest.",
        "Mark unresolved times and keep them out of the crew’s action list. If the director points at a sign instead of reading it aloud, check the video frame and label any text copied from the picture."
      ]
    }
  ],
  cta: [
    "Reverse the",
    "check.",
    "Start at a random spoken cue and locate it in the draft. Can you find the response as well as the instruction? Mark both times if the reply is missing."
  ],
  related: [
    "A297",
    "A296"
  ]
};
