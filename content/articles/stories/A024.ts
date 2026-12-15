import type { StorySource } from "./types";

const emailParts: [string, string, string] = [
  "Draft a short email to Maya.",
  "We need to move Friday’s demo.",
  "Ask whether Monday at 2:30 p.m. London time works for her. Leave the time unconfirmed.",
];
const emailRequest = emailParts.join(" ");

export const spokenPrompts: StorySource = {
  id: "A024",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  updatedAt: "2026-12-15T16:23:33Z",
  topic: "AI prompts",
  headline: ["How to dictate", "an AI prompt"],
  summary: "Dictate the task, the context and one constraint into an unsent draft. Stop recording, remove any instruction you changed your mind about and check exact details against the source before submitting the prompt.",
  cover: {
    type: "anatomy", title: "Three parts of a spoken prompt",
    labels: ["Task", "Context", "Constraint"],
    examples: [
      { label: "Email", parts: emailParts },
      { label: "Writing", parts: [
        "Suggest three titles for a neighborhood newsletter.",
        "The story is about a tool library lending out its first drill.",
        "Keep each title under six words.",
      ] },
      { label: "Code", parts: [
        "Suggest a test for a duplicate order.",
        "Clicking Save twice creates two orders.",
        "Describe the test in plain English. Leave the code unchanged.",
      ] },
    ],
  },
  lead: "“Tell Maya we’ve moved the demo. Actually, ask her first.” You can hear yourself changing your mind. On the screen, both instructions are still there.",
  chapters: [
    {
      label: "The rough take",
      title: "Say the whole thought, including the messy part",
      body: [
        "Suppose Friday’s demo needs to move. The organizer’s note says “Proposed slot — Monday at 2:30 p.m. London time.” Maya hasn’t agreed. You want an assistant to draft the email you’ll send her.",
        { intro: "Click in a blank note so you can edit the words before they reach the chat. Use your computer’s", storyId: "A001", label: "voice typing tool", outro: ". If it offers a language choice, select English for this exercise. With Sensay, hold the recording shortcut, speak and release it. Hosted recognition sends audio over the network, so use invented details for practice." },
        { quote: "Draft a short email to Maya. We need to move Friday’s demo. Tell her it’s confirmed for Monday afternoon. Actually, ask her first." },
        "Stop dictation and read the text. Which sentence would be a problem if it appeared, word for word, in Maya’s inbox?",
      ],
    },
    {
      label: "The correction",
      title: "Give the assistant one job",
      body: [
        "Delete the instruction to confirm the meeting and the spoken correction. Replace them with a question about the proposed slot. Copy the full time from the organizer’s note. “Monday afternoon” leaves Maya guessing about the hour and the time zone.",
        { figure: {
          type: "before-after", title: "The proposed slot is Monday at 2:30 p.m. London time. Maya hasn’t agreed.",
          before: {
            label: "Spoken draft",
            text: "Draft a short email to Maya. We need to move Friday’s demo. Tell her it’s confirmed for Monday afternoon. Actually, ask her first.",
            highlight: "Tell her it’s confirmed for Monday afternoon. Actually, ask her first.",
          },
          after: { label: "Edited by hand", text: emailRequest, highlight: emailParts[2] },
        } },
        "Here’s the complete prompt. Paste it into a fresh draft and check that someone reading it alone can tell what’s definite and what Maya still needs to decide.",
        { label: "Ask about a proposed time", template: emailRequest },
        "If you submit it, read the suggested email before using it. “See you Monday at 2:30” assumes a yes. “Would Monday at 2:30 p.m. London time work for you?” leaves Maya free to say no.",
      ],
    },
    {
      label: "Exact details",
      title: "What should you type by hand?",
      body: [
        { figure: {
          type: "decision-tree", title: "Choose how to enter a detail",
          question: "Would a different spelling or number change what the reader does?",
          yes: { label: "Keep it exact", detail: "Copy the value from the source or type it carefully. Compare the final prompt with the original." },
          no: { label: "Say it naturally", detail: "Dictate the idea in your own words. Read it back to check that the meaning survived." },
        } },
        "You can say “We need to reschedule” instead of “We need to move the demo” when the prompt already identifies the demo. You can’t swap 2:30 for 2:00 without proposing a different meeting.",
        "The same test works with a coding assistant. Say “Suggest a test for a duplicate order. Clicking Save twice creates two orders. Describe the test in plain English. Leave the code unchanged.” If the button actually says “Save order,” copy that exact label into the prompt so the test points to the right control.",
        "For a writing task, you might ask for three newsletter titles about a tool library lending out its first drill. If each title must be under six words, count the words in the suggestions. Five fits. Six doesn’t.",
      ],
    },
  ],
  cta: ["Find the", "abandoned instruction.", "Read through your draft for changes of mind. For each one, keep the request you meant, delete the version you dropped and leave unrelated constraints in place."],
  related: ["A256", "A027"],
};
