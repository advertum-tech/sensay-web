import type { StorySource } from "./types";

export const story348: StorySource = {
  id: "A348",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Speech services",
  headline: [
    "What changes when you switch",
    "dictation services?"
  ],
  summary: "Check the destination of the next recording separately from older history and provider copies. In Sensay for Mac 0.3.1, queued recordings can follow a service change too. Switching the address gives you no confirmation that an earlier provider erased anything.",
  cover: {
    type: "architecture",
    title: "A new test after changing the Local address",
    from: {
      label: "Sensay on Mac",
      detail: "No earlier requests waiting",
      icon: "desktop"
    },
    to: {
      label: "New speech server",
      detail: "The newly saved base address",
      icon: "server"
    },
    request: "New test recording",
    response: "Transcript for this test"
  },
  lead: "Yesterday you dictated “Paint the shed blue.” Today you change the speech server and the blue shed is still sitting at the top of History. Has your old recording just traveled to the new address?",
  chapters: [
    {
      label: "Before switching",
      title: "Look for unfinished recordings",
      body: [
        "An old completed entry can remain visible from storage on your computer. Its presence alone says nothing about a new transfer. Pending work needs more care. Sensay for Mac 0.3.1 uses the selected service as a queued item is sent. Let authorized work finish before changing destinations.",
        "If a take is stuck and the new service must never receive it, leave the configuration alone until you’ve resolved the pending work. Choosing Transcribe again on an old entry with audio can also send that recording to the currently selected service."
      ]
    },
    {
      label: "Next request",
      title: "Give the new server a different color",
      body: [
        {
          intro: "In",
          link: "https://www.sensay.app/facts",
          label: "Sensay on Mac",
          outro: ", Local needs a compatible server you run and can reach. In Settings → Speech service, choose Local and enter the approved new base address. Leave the field and verify the saved value. A server elsewhere on your network still receives audio over that network."
        },
        "Open a blank note. Hold your shortcut, say “Paint the shed yellow” and release. Match the time of this new take with a request at the new server and compare the returned words with the note. Use authorized request information without logging private speech. A transcript alone can’t identify the server.",
        {
          figure: {
            type: "comparison",
            title: "Two records after the switch",
            criterion: "Check",
            options: [
              {
                label: "New request"
              },
              {
                label: "Older completed entry"
              }
            ],
            rows: [
              {
                label: "What to check",
                values: [
                  "Time and destination of the yellow take",
                  "Whether the blue line still appears in History"
                ]
              },
              {
                label: "Evidence",
                values: [
                  "A corresponding request at the new server",
                  "An existing text row on the Mac"
                ]
              },
              {
                label: "Still unknown",
                values: [
                  "Any onward processing without operator confirmation",
                  "Copies retained by the former provider"
                ]
              }
            ]
          }
        }
      ]
    },
    {
      label: "Earlier copies",
      title: "Ask the former provider a separate question",
      body: [
        "Check the old account’s retention terms for audio, transcripts, reports and backups. If you need deletion, follow that provider’s process and check what confirmation covers. Removing the line in a notes app would affect yet another copy.",
        "You can now account for two observations at once. The new server received a test request. Yesterday’s words remain visible locally. Neither observation establishes what the old provider still holds."
      ]
    }
  ],
  cta: [
    "Date the",
    "two checks.",
    "Write down when you verified the new destination and when you last confirmed the former provider’s retention terms. Leave an unknown date open."
  ],
  related: [
    "A352",
    "A341"
  ]
};
