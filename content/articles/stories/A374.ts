import type { StorySource } from "./types";

export const story374: StorySource = {
  id: "A374",
  status: "published",
  publishedAt: "2026-12-15T11:26:13Z",
  updatedAt: "2026-12-20T17:10:00Z",
  topic: "Speed claims",
  headline: [
    "How to compare dictation apps",
    "after the speed demo"
  ],
  summary: "Find out where the demo starts and stops its clock. For a purchase decision, time the same task in both apps through review and correction. Record failures and setup separately so a quick preview doesn’t win by skipping part of the job. To turn a run into words per minute, multiply the words in the checked text by 60 and divide by the seconds from the start of recording to the last fix.",
  cover: {
    type: "comparison",
    title: "What did the clock include?",
    criterion: "Check",
    options: [
      {
        label: "A demo might show"
      },
      {
        label: "Your comparison"
      }
    ],
    rows: [
      {
        label: "Starting point",
        values: [
          "A model already running",
          "The same ready state in each app"
        ]
      },
      {
        label: "Finish",
        values: [
          "First words on screen",
          "Checked text in the intended field"
        ]
      },
      {
        label: "Attempts",
        values: [
          "A selected clip",
          "Every trial, including retries"
        ]
      }
    ]
  },
  lead: "A caption appears almost as soon as the presenter speaks. The clip cuts away before you can see whether the caption makes it into the document. How much time would that save you on a page of auction listings?",
  chapters: [
    {
      label: "Audit the claim",
      title: "Look for the missing part of the job",
      body: [
        "Pause the demo. Is it processing an existing file or listening live? Is the timer measuring the first visible word, a completed transcript or the whole entry? If the clip doesn’t say, leave the claim out of your calculation."
      ]
    },
    {
      label: "A fair trial",
      title: "Finish a listing in each tool",
      body: [
        "Write down three short descriptions with known lot numbers and conditions, and read the same text to both apps. Use one computer, mic, connection and draft form. Keep each app ready to record. Measure from starting dictation to the moment the correct listing is ready to save. Include time spent rereading and fixing it. Track one-time setup apart from these runs.",
        "Try “Lot twelve, two cups, one chipped rim.” If “chipped” is missing, keep the clock running through the repair. If you start over, note the retry and include the elapsed time. Mark abandoned entries as unfinished.",
        "To compare with a speed claim, turn the run into words per minute. Count the words in the checked text, the version you’d actually save, not what the app first typed. Divide by the seconds from the moment you started recording to the moment the checked text is ready to save, then multiply by 60. Stop the clock only after you’ve reread the listing, even when it needed no fix. That clock includes waiting for the text to appear, rereading and every correction.",
        "Speed = words in the checked text × 60 ÷ seconds from start of recording to end of rereading and edits",
        "Here’s a made-up example, not a result from any app. Suppose the three listings come to 120 words once they’re correct, and their three times add up to 100 seconds, each ending when the listing was reread and ready to save. That’s 120 × 60 ÷ 100 = 72 words per minute. If a demo promises far more, check which part of the job its clock left out.",
        "Add up the words and the seconds of all three listings before you divide, so a single short line doesn’t swing the result. Use your editor’s word count on the final text. One run is the whole set of three listings. If you abandon any of them, the whole run gets no speed: write “unfinished” instead of a number, so a failed listing can’t drop out of the average. Write retries on the same line.",
        {
          label: "Your speed test, one line per app and round",
          template: "Round 1, App A: ____ | words in checked text: ____ | seconds to ready to save: ____ | retries: ____ | words × 60 ÷ seconds = ____ wpm (or unfinished)\nRound 1, App B: ____ | words in checked text: ____ | seconds to ready to save: ____ | retries: ____ | words × 60 ÷ seconds = ____ wpm (or unfinished)\nRound 2, App B first: ____ | words in checked text: ____ | seconds to ready to save: ____ | retries: ____ | words × 60 ÷ seconds = ____ wpm (or unfinished)\nRound 2, App A: ____ | words in checked text: ____ | seconds to ready to save: ____ | retries: ____ | words × 60 ÷ seconds = ____ wpm (or unfinished)"
        },
        {
          intro: "This number is throughput for the whole job. If you only want the pause between releasing the key and seeing the words, measure",
          storyId: "A361",
          label: "the wait after dictation",
          outro: " instead."
        }
      ]
    },
    {
      label: "Your decision",
      title: "Swap the order",
      body: [
        "Repeat the same set with the other tool going first. Look at completed listings, then compare times and words per minute for matching pairs. If the earlier preview still leaves you correcting each condition, a slower preview may get you to Save sooner. When the lead changes with the order, call it inconclusive."
      ]
    }
  ],
  cta: [
    "Replay the",
    "last second.",
    "Find the last action you still have to perform after the demo ends. Add it to the finish line for your own trial."
  ],
  related: [
    "A361",
    "A362"
  ]
};
