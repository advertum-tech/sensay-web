import type { StorySource } from "./types";

export const story230: StorySource = {
  id: "A230",
  status: "published",
  publishedAt: "2026-12-15T18:19:10Z",
  topic: "Release notes",
  headline: [
    "Dictate release notes",
    "from a verified change"
  ],
  summary: "Describe what a user can do after the release, where they can do it and who gets the change. Check one working example against the released version. Leave out implementation details that don’t change the reader’s next step.",
  cover: {
    type: "before-after",
    title: "A release note for the web calendar",
    before: {
      label: "Engineering ticket",
      text: "Persist list sort in session state after detail navigation.",
      highlight: "session state"
    },
    after: {
      label: "After testing venue sort on the web",
      text: "On the web calendar, sort events by venue and open an event. When you return to the list, it stays sorted by venue.",
      highlight: "When you return to the list, it stays sorted by venue."
    }
  },
  lead: "“Remembers your sort order” could mean until you close the page, next week or on a second device. The test notes mention a much shorter journey. They say the tester opened an event and came back.",
  chapters: [
    {
      label: "The evidence",
      title: "Repeat the path in the release",
      body: [
        "Check which build reached users and which accounts have the feature. An approved change can still be waiting for rollout. For this fictional release, the team confirmed the web calendar for all accounts. Nobody tested the phone app.",
        "Make a tiny list whose date and venue orders differ. Put a Friday event at Alder Hall and a Thursday event at Birch House. Sort by venue ascending. Alder Hall should move ahead of Birch House. Open Alder Hall’s event, then return to the list."
      ]
    },
    {
      label: "The wording",
      title: "Stop at the last verified step",
      body: [
        "Dictate the visible result with the list in front of you. If “always” slips into the sentence, ask what test supports it. The example above makes no claim about restarting the browser.",
        {
          label: "Note for the web release",
          template: "The web calendar now keeps your venue sort when you open an event and return to the list. To try it, sort by venue, open the first event and go back."
        },
        "When a rollout covers only some workspaces, name that group in the opening sentence. If the path fails in the released version, hold the note and send the example back to the team.",
        "For a LinkedIn announcement, keep “web calendar” in the opening line. Readers may see that post without the release page around it."
      ]
    }
  ],
  cta: [
    "Swap the",
    "two venues.",
    "Would the same test detect a return to date order? Use a pair that appears in a different order under each sort."
  ],
  related: [
    "A314",
    "A221"
  ]
};
