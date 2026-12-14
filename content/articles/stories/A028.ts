import type { StorySource } from "./types";

export const email: StorySource = {
  id: "A028",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  topic: "Everyday writing",
  headline: ["How to dictate", "an email"],
  summary: "Dictate your email in three parts. Say why you’re writing, give one useful detail and ask for a specific reply. Check names and dates before sending.",
  cover: {
    type: "anatomy",
    title: "An email in three breaths",
    labels: ["Purpose", "Detail", "Request"],
    examples: [
      { label: "Print", parts: ["We need your approval to print.", "Page six of the attached proof has a new map.", "Could you check it by noon?"] },
      { label: "Travel", parts: ["I’m taking the train.", "It arrives at 6:10.", "Can we meet at the station?"] },
      { label: "Review", parts: ["I’ve revised the brief.", "Only the budget changed.", "Can you approve that section?"] },
    ],
  },
  lead: "If you know you want a “yes” from Alex by noon, you already have the last line of your email.",
  chapters: [
    {
      label: "The reply",
      title: "Say Alex’s half of the conversation",
      body: [
        "Imagine Alex replying, “Yes, the map on page six is correct.” That tells you exactly how much of the story belongs in the message. Alex needs to know which file to open, where to look and when you need an answer. The morning you spent finding the new map can stay out.",
        "If you catch yourself asking Alex to “take a look,” finish the sentence out loud. Take a look at what? What would count as done? The end of that sentence is usually the useful bit.",
      ],
    },
    {
      label: "The take",
      title: "Leave the address field empty",
      body: [
        "Open a draft and click in the body. If you’re using Sensay, hold your dictation shortcut while you speak and release it at the end. You can also start in a blank note if you prefer to keep the draft away from the Send button.",
        "Say the message the way you’d leave a short voicemail. Take a breath between the news and the request. If you change your mind about the deadline, finish the thought. You can fix the time on screen.",
        { figure: {
          type: "before-after", title: "The deadline changed mid-sentence",
          before: { label: "Spoken draft", text: "Hey Alex, could you check the new map on page six of the attached proof and tell me if it’s ready to print by the end of the day, actually by noon?", highlight: "by the end of the day, actually " },
          after: { label: "Edited by hand", text: "Hi Alex, could you check the new map on page six of the attached proof and let me know by noon today if it’s ready to print?", highlight: "by noon today" },
        } },
        { intro: "In the draft,", storyId: "A176", label: "cut the old deadline and the spoken correction", outro: ". Move “by noon” next to “let me know.” Now noon is the deadline for Alex’s reply. At the end of the sentence, it could sound like the time the printer starts." },
      ],
    },
    {
      label: "The send",
      title: "Give the subject line a job",
      body: [
        "“Map approval by noon today” tells Alex how to sort the message before opening it. Type that short line, attach the proof and open the attachment once. Page six in the file you picked may be different from page six on your desk.",
        { label: "A reusable email", template: "Hi [name],\n\n[What’s happening]. [The detail you need to know].\n\nCould you [specific action] by [deadline]?" },
        "Fill in the recipient last. If several people are copied, read just the question one more time. Can Alex tell who should reply?",
      ],
    },
  ],
  cta: ["Dictate your", "next email.", "Dictate the message body, then check the deadline before you add the recipient."],
  related: ["A029", "A262"],
};
