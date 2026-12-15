import type { StorySource } from "./types";

export const story411: StorySource = {
  id: "A411",
  status: "published",
  publishedAt: "2026-12-15T18:47:57Z",
  topic: "Travel writing",
  headline: [
    "Dictate a travel journal",
    "from dated photos"
  ],
  summary: "Group photos by the local day of the trip. Check the sequence against your actual route, then dictate a dated caption and a memory for each stop. Keep uncertain times visible when you turn the captions into daily entries.",
  cover: {
    type: "mind-map",
    title: "Two days on a river",
    topic: "June 8–9",
    branches: [
      {
        label: "Places",
        detail: "East Quay first, then West Bank across the river."
      },
      {
        label: "Dates",
        detail: "A June 8 crossing slip and a June 9 market receipt anchor the days."
      },
      {
        label: "Events",
        detail: "The last ferry left in daylight. The next morning the market opened in the rain."
      }
    ]
  },
  lead: "Suppose the first photo in your travel folder shows a rainy market. You remember a sunny crossing before you saw a single stall. The folder is sorted by filename and the pictures came from two different cameras.",
  chapters: [
    {
      label: "The route",
      title: "Find the day that each camera got right",
      body: [
        "Read the capture dates shown by your photo viewer. Use the trip’s local time where you know it. In this example the June 8 departure photo shows the East Quay sign. Your used crossing slip says East Quay to West Bank, June 8. The market photo and a West Bank receipt both say June 9.",
        "One camera labels a picture from the boat June 9. You remember taking only one crossing. Keep the conflicting date beside that picture while you look for another clue. A clock setting is one possible explanation."
      ]
    },
    {
      label: "The entries",
      title: "Speak what the photo leaves out",
      body: [
        "Type the filenames for your two reliable frames. Click under each and dictate the date, place and a detail you remember. Read the captions in route order before joining the sentences under daily headings.",
        {
          label: "Journal · Edited by hand",
          template: "June 8 · East Quay · Q82.jpg\nWe caught the last ferry to West Bank in daylight. I kept our crossing slip as a bookmark.\n\nJune 9 · West Bank · A03.jpg\nThe market opened in the rain. We shared a dry patch under the flower seller’s awning.\n\nUnplaced · Boat frame B14.jpg shows June 9. Check camera clock."
        },
        "Keep that last line outside the daily entries until you can place the frame. If you discover a second crossing on June 9, the camera may have been right all along.",
        {
          intro: "If you kept a",
          storyId: "A251",
          label: "travel plan",
          outro: ", check it against the dates too. A planned stop alone can’t establish that you went there."
        }
      ]
    }
  ],
  cta: [
    "Read the",
    "day headings.",
    "Trace just the places and dates against your route. Mark the first jump that needs another piece of evidence."
  ],
  related: [
    "A214",
    "A210"
  ]
};
