import type { StorySource } from "./types";

export const story196: StorySource = {
  id: "A196",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Product feedback",
  headline: [
    "Dictate product feedback",
    "a team can try for itself"
  ],
  summary: "Walk through one task while you dictate. Describe what you selected, what happened next and the effort it added. Include enough starting information for the team to repeat it, even when everything works as designed.",
  cover: {
    type: "anatomy",
    title: "A task, a result and a cost",
    labels: [
      "Goal",
      "Observed behavior",
      "Extra work"
    ],
    examples: [
      {
        label: "Repeat booking",
        parts: [
          "Book the same pottery class for four Tuesdays.",
          "After each booking the calendar returns to today.",
          "I navigate back to next month three more times."
        ]
      },
      {
        label: "Receipt search",
        parts: [
          "Check three receipts from April.",
          "Opening a receipt clears the month filter on return.",
          "I select April again for the second and third receipts."
        ]
      }
    ]
  },
  lead: "The booking site displays a cheerful confirmation every time. You now have four confirmations. You also spent most of the process finding the same Tuesday column on the calendar.",
  chapters: [
    {
      label: "The walkthrough",
      title: "Start one step earlier",
      body: [
        "Open a blank note beside the page. Say where you began, including the filter or month that matters. Stop dictation before switching windows. A replay should be possible without placing another real order. Use an approved test workspace or describe the actions from your own notes."
      ]
    },
    {
      label: "The report",
      title: "Count the return trips",
      body: [
        "In this example the booking starts in March. You want four separate Tuesday classes in April. The first visit to April is expected. The next three visits are the friction.",
        {
          label: "Feedback for the booking team",
          template: "In March I opened the April calendar to book four separate Tuesday pottery classes. After each confirmation I landed back in March. I had to open April again three times. Could the calendar keep the month I last used while I book more classes?"
        }
      ]
    },
    {
      label: "The response",
      title: "Leave the solution negotiable",
      body: [
        {
          intro: "A recurring booking option might also help, but you haven’t established that everyone wants the same class every week. Keep the count in the report. If the team asks for a defect report, add the app version and a minimal test case using",
          storyId: "A032",
          label: "the bug report format"
        },
        "If a release note says the calendar now remembers the month, repeat the four bookings only in an approved test workspace. Report which month you see after the first confirmation."
      ]
    }
  ],
  cta: [
    "Change the",
    "booking count.",
    "If you booked only two classes, how many extra trips to April would the report describe? It should say one."
  ],
  related: [
    "A187",
    "A230"
  ]
};
