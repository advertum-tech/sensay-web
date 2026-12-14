import type { StorySource } from "./types";

export const editingTime: StorySource = {
  id: "A360",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "Comparing dictation tools",
  headline: ["The cost of one", "dictation error"],
  summary: "Compare dictated drafts on two counts. Time the work it takes to make each draft usable, then check whether any remaining error would change what the reader does.",
  coverPlacement: "afterFirstChapter",
  lead: "The easiest correction in a paragraph might take an afternoon. It depends on whether you spot it before the truck leaves.",
  cover: {
    type: "comparison", title: "Two drafts · Editing time and the cost of a missed error",
    criterion: "Check", options: [{ label: "Draft A" }, { label: "Draft B" }],
    rows: [
      { label: "Opening", values: ["Leave the cases outside. Ring the bell…", "Don’t leave the cases outside ring the the bell…"] },
      { label: "Repair", values: ["Change “Leave” to “Don’t leave” at the start.", "Start a new sentence with “Ring” and delete the repeated word."] },
      { label: "If missed", values: ["The driver may leave the cases in the rain.", "The driver can still see the warning about leaving the cases outside."] },
      { label: "Time to edit", values: ["___ s from first read to ready to send, including checks", "___ s from first read to ready to send, including checks"] },
    ],
  },
  chapters: [
    {
      label: "The delivery",
      title: "Two notes for the same driver",
      body: [
        "Imagine a piano shop expecting a shipment of instrument cases. The owner dictates a message while walking back to the counter. Here’s the message she wants to send.",
        { quote: "Don’t leave the cases outside. Ring the bell at the side door and wait for Lou." },
        "Try these two invented drafts. Start a timer when you begin reading each one. Stop when you’d send it. Jot down the seconds before you look at the comparison below.",
        { quote: "A — Leave the cases outside. Ring the bell at the side door and wait for Lou." },
        { quote: "B — Don’t leave the cases outside ring the the bell at the side door and wait for Lou." },
        "The rough edges in B almost catch your sleeve. A looks ready to go. A count of the changes you make could easily reward the draft that gets the cases soaked.",
      ],
    },
    {
      label: "The clock",
      title: "Time the reading, too",
      body: [
        "Pick a paragraph from your own work with a detail someone acts on. Save a clean copy. Dictate it into each tool under similar conditions and keep both raw drafts. Leave the time spent waiting for text out of this particular test.",
        "Start the timer as you begin reading a draft. Stop when you’d be willing to send it. Include the trip back to the order form to check a name. If that takes longer than all the typing, you’ve learned something about the work.",
        { intro: "Once the clock has stopped, compare the finished draft with the clean copy. Did a warning disappear? If the note includes an order size,", storyId: "A160", label: "check the quantity against the order", outro: ". A driver who reads 50 instead of 15 might bring a bigger truck. Log that mistake even if you fix it a second later." },
      ],
    },
    {
      label: "The choice",
      title: "What slipped through?",
      body: [
        { label: "One record per attempt", template: "Passage and tool —\nFirst read to ready to send, including lookups (seconds) —\nWhat I had to look up —\nMistake I found only on the final check, after timing —\nWhat someone would do differently —" },
        "Repeat with fresh paragraphs and swap which tool goes first. Editing the same sentence twice gives the second draft a helpful advantage. You’re already expecting trouble at the side door.",
        "For private brainstorming, you might gladly trade some tidying for a quicker draft. For delivery instructions, give more weight to the mistakes you missed. Either way, keep a place on the scorecard for the word you never had to retype because you never saw it was gone.",
      ],
    },
  ],
  cta: ["Check the", "warning.", "Cover the original note. Could a driver reading your draft think it’s fine to leave the cases outside?"],
  related: ["A176", "A361"],
};
