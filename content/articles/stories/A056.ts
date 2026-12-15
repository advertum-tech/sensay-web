import type { StorySource } from "./types";

export const voiceMessage: StorySource = {
  id: "A056",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  updatedAt: "2026-12-15T16:23:33Z",
  topic: "Everyday messages",
  headline: ["Send your voice", "or send the words?"],
  summary: "Send a voice message when the sound matters and the other person can listen. Dictate a text reply when they need to read quietly, copy a detail or find it again later.",
  cover: {
    type: "decision-tree", title: "Choose a format for your reply",
    question: "Can they listen to a message right now?",
    yes: { label: "Would hearing you help?", detail: "Send audio for a tune or a tone of voice. Put details they’ll reuse in text." },
    no: { label: "Send readable words", detail: "If you can speak privately, dictate the reply. Otherwise type it." },
  },
  lead: "Your sister wants to know which entrance to use at the wedding. You’re running the guest list from a laptop by the door. The brass band just started playing her favorite song.",
  chapters: [
    {
      label: "At the gate",
      title: "What will she need in the taxi?",
      body: [
        "You could fit the directions and a few bars of the song into one voice message. Now picture her holding out her phone to the driver. Somewhere between the trumpet solo and your laugh is the name of the street.",
        "Give the driver a line to read. Open a blank note on your computer and dictate the route. If you’re using Sensay, hold your shortcut while you speak and release it when you’re done. Check the street name against the invitation before copying the line into the chat.",
        { quote: "Use the garden gate on Ash Lane. The entrance on King Street is locked." },
        "If the band is drowning you out, type the line. Your sister still gets the same useful message.",
      ],
    },
    {
      label: "The sound",
      title: "Save the trumpet for the second message",
      body: [
        "For the song, use the audio recorder in your messaging app if recording is appropriate. A transcript of you saying “They’re playing it!” leaves out the very thing you wanted her to hear.",
        "The same choice comes up with a name. Someone introducing you on stage might want to hear you pronounce it. The person printing your badge needs the spelling. Sending both can save each of them a follow-up.",
        { intro: "Before you send a time or an address,", storyId: "A160", label: "read the numbers back", outro: ". Copy the finished line into the chat as plain text and check the recipient." },
        "Try one last test. If she opened your reply with the volume all the way down, could she still get through the gate?",
      ],
    },
  ],
  cta: ["Make the directions", "easy to find.", "Dictate a one-line answer in a blank note. Read it as if you were showing it to a driver."],
  related: ["A016", "A017"],
};
