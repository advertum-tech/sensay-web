import type { StorySource } from "./types";

export const bugReport: StorySource = {
  id: "A032",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "Bug reports",
  headline: ["How to dictate", "a bug report"],
  summary: "Dictate the steps, including the last click before the failure. Say what you expected and what you saw. Copy the app version and any error message exactly. Remove private details from logs before sharing them.",
  cover: {
    type: "anatomy", title: "Three parts of a useful bug report",
    labels: ["Steps", "Expected", "Actual"],
    examples: [
      { label: "Search", parts: ["Search for Hotel in a folder with two notes. Click the × in the search box.", "Both notes return.", "Only “Hotel receipt” is visible."] },
      { label: "Cart", parts: ["Add two mugs to an empty cart. Remove one and reload.", "One mug remains.", "The cart has two mugs again."] },
      { label: "Draft", parts: ["Save a draft with a title. Close and reopen it.", "The title is still there.", "The title field is empty."] },
    ],
  },
  lead: "“Search is broken.” Your teammate types Hotel, finds the receipt and closes the ticket. You’re both looking at the same app. One of you stopped a click too soon.",
  chapters: [
    {
      label: "Replay",
      title: "Start with a very small folder",
      body: [
        "Imagine a notes app. Give yourself a folder with just two notes, “Train ticket” and “Hotel receipt.” You need the train ticket because it gives you something to lose.",
        "Open a blank draft for the report. With the cursor in the body, hold your Sensay shortcut, describe what you did and release the key. It might come out like this.",
        { quote: "I searched for Hotel. The receipt came up, which was right. Then I clicked the little cross in the search box and the train ticket never came back." },
        "“Then” is doing valuable work here. If you type the search text and stop, the software passes the test. Keep going until you’ve described the first screen that looks wrong.",
      ],
    },
    {
      label: "Evidence",
      title: "Can you still open the ticket?",
      body: [
        "Suppose you leave the folder and open it again. Both notes appear. Add that observation. Calling the note “deleted” would send someone looking for a much scarier bug.",
        "Read the report once for words that need to match the screen exactly. Copy the search term, the app version and any error text from their sources. If a log helps, remove private details and paste only the relevant lines in a separate block.",
        { intro: "If you changed your diagnosis halfway through the take,", storyId: "A176", label: "cut the abandoned explanation", outro: ". Keep the observation that changed your mind." },
      ],
    },
    {
      label: "Handoff",
      title: "Give the next person a stopping point",
      body: [
        "Put the last click in the title. Split the spoken account into three steps and paste in the version from the app. Drop the last two lines if there’s nothing to attach.",
        { label: "A report to try", template: "Clicking × leaves the notes list filtered\nApp version — [paste version and build number]\n\n1. Open a folder containing only Train ticket and Hotel receipt.\n2. Search for Hotel. Only Hotel receipt should appear.\n3. Click the × in the search box.\n\nExpected — The box is empty and both notes are visible.\nActual — The box is empty. Only Hotel receipt is visible.\n\nLeaving the folder and reopening it brings both notes back.\n\nError message (optional) — [paste exact text]\nLog excerpt (optional) — [paste relevant lines with private details removed]" },
        "Give a teammate the version and the three steps. Ask how many notes they see after step three. If they see two, check that you’re on the same build and that you both clicked ×. Deleting the letters one by one is a separate test.",
        "If a coding assistant proposes a fix, use those same three steps to test it yourself. Both notes should come back without a trip out of the folder.",
      ],
    },
  ],
  cta: ["Catch the", "last click.", "Read just the last step of your report. Would a teammate know which control to use?"],
  related: ["A027", "A317"],
};
