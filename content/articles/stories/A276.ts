import type { StorySource } from "./types";

export const story276: StorySource = {
  id: "A276",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Personal meeting notes",
  headline: [
    "Do you need a meeting bot",
    "for a reminder to yourself?"
  ],
  summary: "For a reminder of your own next step, you can usually skip the bot and write or dictate a note after the call. Consider an approved meeting tool if you need a record of other people’s words. Check joining, recording and sharing arrangements first.",
  cover: {
    type: "comparison",
    title: "A call about borrowing a projector",
    criterion: "Check",
    options: [
      {
        label: "Meeting bot"
      },
      {
        label: "Personal dictation"
      }
    ],
    rows: [
      {
        label: "Voice source",
        values: [
          "Meeting audio the bot can access",
          "Your own voice after the call"
        ]
      },
      {
        label: "Before use",
        values: [
          "Check agreement, admission and sharing",
          "Choose a permitted speech service and note location"
        ]
      },
      {
        label: "Result",
        values: [
          "A record to search if capture succeeds",
          "Your reminder to check the connector"
        ]
      }
    ]
  },
  lead: "The volunteer committee has spent forty minutes arranging a film night. The bit you need tomorrow morning will fit on a sticky note. Take the projector out of its case and look at the socket.",
  chapters: [
    {
      label: "Your reminder",
      title: "What will you forget by morning?",
      body: [
        "Before leaving the call, confirm what you personally took on. Suppose you promised to identify the projector connector before ordering a cable. You can type that into a task list. If speaking is easier, leave the call and find a private spot.",
        {
          intro: "With",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: ", click in a blank personal note, hold the recording shortcut and say “Check the projector socket before buying a cable.” Release and verify the word “before.” Hosted recognition sends that recording to a speech service, so keep the content within what you’re allowed to share."
        },
        "That note gives you an order of operations. It won’t tell you which volunteer offered to collect the screen."
      ]
    },
    {
      label: "A shared record",
      title: "When the other voices matter",
      body: [
        "If you expect to need several people’s exact commitments, agree on an approved capture method before the call. Check what participants will see, where the transcript will be stored and who can open it. A personal reminder can also be enough if you ask the people involved to confirm their own assignments in writing.",
        {
          intro: "For example,",
          link: "https://help.otter.ai/hc/en-us/articles/13675989227543-Manage-your-Otter-Notetaker-settings",
          label: "Otter’s Notetaker settings",
          outro: " include calendar auto-join and sharing choices. Check the individual meeting even when you intend to take personal notes alone."
        },
        {
          intro: "Depending on the meeting,",
          link: "https://help.otter.ai/hc/en-us/articles/14149727495831-Troubleshooting-Notetaker",
          label: "the host may need to admit the bot",
          outro: " or approve recording. If it never joins, treat the exchange as unrecorded unless you have another verified record."
        }
      ]
    }
  ],
  cta: [
    "Pack the",
    "right reminder.",
    "Read the task tomorrow’s volunteer would see. Does it tell you to inspect the socket before spending money?"
  ],
  related: [
    "A273",
    "A336"
  ]
};
