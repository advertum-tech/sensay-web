import type { StorySource } from "./types";

export const story149: StorySource = {
  id: "A149",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Response time",
  headline: [
    "Where does the wait go",
    "when dictation feels slow?"
  ],
  summary: "Separate the start of recording, the wait for a transcript after you stop and the time until text appears in the destination. Compare the same short phrase in two fields. Record what you can actually see, including any stage you couldn’t observe.",
  cover: {
    type: "anatomy",
    title: "Three moments to watch",
    labels: [
      "Start",
      "After release",
      "Destination"
    ],
    examples: [
      {
        label: "Quick result",
        parts: [
          "The recording indicator appears promptly.",
          "The first take has its own transcript almost at once.",
          "The note fills in without another action."
        ]
      },
      {
        label: "Empty field",
        parts: [
          "Recording starts normally.",
          "History shows a new, complete transcript for the second take.",
          "The field stays empty. Check insertion before recording again."
        ]
      }
    ]
  },
  lead: "“Send the map” takes about as long to say at home as it does at the office. If the words show up late at work, the most useful detail might be which window you had open.",
  chapters: [
    {
      label: "Observe",
      title: "Keep the destination in focus",
      body: [
        "Try a blank note first. Start a timer or use a clock. Mark when you press the shortcut, see recording begin, release after the phrase and see the words. Keep the note active. Once the first attempt has settled, check History and make a note of its latest row and time. Then repeat in an empty draft in the app where you noticed the delay. Wait for this attempt to settle and look for a new row after the one you noted. If you can’t distinguish the two attempts, mark the second transcript unknown.",
        "If a status or transcript is visible without switching windows, note its time. Otherwise check History afterward and mark the first appearance time unknown. Opening History during the attempt could itself change the destination."
      ]
    },
    {
      label: "Interpret",
      title: "Use what survived",
      body: [
        {
          figure: {
            type: "decision-tree",
            title: "While the field is empty",
            question: "Can you confirm a new transcript for the second take after the first row?",
            yes: {
              label: "Check delivery",
              detail: "Recognition produced text. Check focus, the time limit and insertion."
            },
            no: {
              label: "Check the status",
              detail: "If unsure, mark it unknown. Look for a pending entry or error. With no row, check recording too."
            }
          }
        },
        {
          intro: "A wait after release can include a queue, network time and recognition. The",
          storyId: "A420",
          label: "server dashboard",
          outro: " measures only part of that journey. It can’t time your particular desktop interaction."
        },
        "In Sensay for Mac 0.3.1, a result arriving more than 15 seconds after release stays in History without automatic insertion. Once the attempt has settled, check the draft again, then copy and paste the missing text if needed."
      ]
    }
  ],
  cta: [
    "Report the",
    "difference.",
    "“The note filled in after two seconds. The email was empty at twenty seconds. I found a second row with the full line after the first.” Replace those sample observations with your own."
  ],
  related: [
    "A139",
    "A361"
  ]
};
