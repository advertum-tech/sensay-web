import type { StorySource } from "./types";

export const notes: StorySource = {
  id: "A262",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "After a meeting",
  headline: ["Meeting notes", "or a transcript?"],
  summary: "Use notes for decisions, owners and deadlines. Use a transcript to find a passage, then check the wording before quoting it.",
  cover: {
    type: "comparison", title: "What do you need to find later?", criterion: "Use",
    options: [{ label: "Notes" }, { label: "Transcript" }],
    rows: [
      { label: "Find", values: ["A decision", "A passage"] },
      { label: "Read", values: ["By topic", "In order"] },
      { label: "Check", values: ["Who owns the task", "Which words to verify"] },
      { label: "Keep", values: ["Next actions", "Context"] },
    ],
  },
  lead: "“I can ask the printer on Friday” is a long way from “The posters will be ready on Friday.” A short note can lose that distinction.",
  chapters: [
    {
      label: "The decision",
      title: "What will someone do with this tomorrow?",
      body: [
        "Imagine a team planning a weekend concert. You’ve agreed to order 200 posters. A volunteer who missed the call needs to know whether to book a van to collect them on Friday.",
        "For that reader, the useful line is “Wait for Rae’s confirmation before booking the van.” Next comes the detail that saves a round of messages. Who will check, and when?",
        { figure: {
          type: "mind-map", title: "One note for the concert team", topic: "Posters",
          branches: [
            { label: "Decision", detail: "Order 200 posters." },
            { label: "Owner", detail: "Rae handles the order." },
            { label: "Open question", detail: "Can we pick them up on Friday?" },
            { label: "Next action", detail: "Rae calls the printer at 9 a.m. on Friday." },
          ],
        } },
        "If a name or deadline is missing, mark it as open. The best time to ask who’s making the call is while the whole team is still there.",
      ],
    },
    {
      label: "The wording",
      title: "When a few lines of context matter",
      body: [
        "Now suppose someone remembers a firm promise about Friday. Search the transcript for “Friday” and read the lines on both sides of the match.",
        { quote: "“When can you call the printer?”\n“I can ask them on Friday.”" },
        "The question tells you what Rae agreed to do. Friday is the day of the call. The pickup date is still open.",
        "An automatic transcript can mishear a number or put words under the wrong name. If the exact commitment matters, check the original recording where available and appropriate, or ask the speaker to confirm. A time reference beside the decision can save a second search.",
      ],
    },
    {
      label: "The handoff",
      title: "Send the shortest useful record",
      body: [
        "After the meeting, you can use Sensay to dictate your own recap into an empty note. For a transcript of the meeting itself, use a meeting tool the participants have agreed to.",
        { label: "A note for the volunteer", template: "Wait for Rae’s confirmation before booking the van.\n\nWe agreed to order 200 posters. Rae will call the printer at 9 a.m. on Friday to check whether we can pick them up that day." },
        { intro: "If you’re sending the recap as an email,", storyId: "A028", label: "put the action in the subject line", outro: ". “Van booking — wait for Rae” gives the volunteer the answer before they even open it." },
        { label: "A reusable handoff", template: "For now, [what to do or hold].\n\nWe agreed to [decision].\n[Name] will [action] at [time].\nWe still need to confirm [question]." },
        "Keep the longer record with the people who need to check the discussion. The volunteer can act on three sentences.",
      ],
    },
  ],
  cta: ["Dictate your", "own recap.", "After your next meeting, say what you agreed on and who’s taking it forward."],
  related: ["A176", "A029"],
};
