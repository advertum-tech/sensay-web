import type { StorySource } from "./types";

export const story313: StorySource = {
  id: "A313",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Community replies",
  headline: [
    "Dictate a long reply",
    "in Discord on desktop"
  ],
  summary: "Find the question in a Discord text channel and draft your answer in a separate editor with desktop dictation. Break it into complete thoughts. Return to the original message, choose Reply and check the reply ping and any mentions before sending each part.",
  cover: {
    type: "flowchart",
    title: "A reply in manageable pieces",
    steps: [
      {
        label: "Question",
        detail: "Find the original post in the text channel."
      },
      {
        label: "Draft",
        detail: "Dictate in a separate editor and stop recording."
      },
      {
        label: "Split",
        detail: "Give each part a complete point and enough context."
      },
      {
        label: "Reply",
        detail: "Check the quoted message, ping and mentions before each send."
      }
    ]
  },
  lead: "Someone asks how to join a weekend map project. You can explain it in a minute. Halfway through, you remember that there are two versions of the map and only one accepts changes.",
  chapters: [
    {
      label: "Away from chat",
      title: "Get the exception in early",
      body: [
        "Keep the question in view. Click in a blank local document. With a configured push-to-talk app such as Sensay, hold its recording shortcut, speak a section, release and wait for the words to appear. Repeat in the document. Joining a Discord voice channel would let people hear you live.",
        "Move the exception to the first line. Read that line as if it were the only message someone saw. “Open the map and start drawing” could cost a volunteer an hour."
      ]
    },
    {
      label: "A useful break",
      title: "Split at a change of task",
      body: [
        "Try two short paragraphs. The first can stand on its own. “To edit the weekend map, open the copy named Saturday. Friday is a reference.”",
        "The second tells the reader how to check the work. “On the Saturday map, add your trail on a new layer. Hide the layer briefly to confirm which lines you added.”",
        "If the full reply fits and reads well together, paste both paragraphs at once. If Discord flags the length, keep the full draft and send one complete section at a time."
      ]
    },
    {
      label: "Back in Discord",
      title: "Check what Reply carries over",
      body: [
        {
          intro: "Return to the right server and text channel. Hover over the original question, choose Reply and verify the excerpt. Use the",
          link: "https://support.discord.com/hc/en-us/articles/360057382374-Replies-FAQ",
          label: "reply ping toggle",
          outro: " to turn off the author ping if you want a quiet reply. Check the pasted text separately for user or role mentions. Those can notify people independently."
        },
        "For a separate follow-up, select the question again and recheck the ping setting. A second message doesn’t automatically carry the first one’s context."
      ]
    }
  ],
  cta: [
    "Read just",
    "part two.",
    "Can a late reader tell which map to edit? Add the name if needed, then decide whether a second message is useful."
  ],
  related: [
    "A003",
    "A029"
  ]
};
