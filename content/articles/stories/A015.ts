import type { StorySource } from "./types";

const reply = "I’ll bring the projector. Could you bring the HDMI cable?";

export const slackText: StorySource = {
  id: "A015",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  updatedAt: "2026-12-15T16:23:33Z",
  topic: "Slack replies",
  headline: ["How to dictate a text reply", "in a Slack thread"],
  summary: "In Slack on desktop or in a browser, choose Reply in thread and put the cursor in the reply box. Start your computer’s dictation tool, speak and stop. Check the editable words and leave the option to also send to the channel unchecked. Anyone with access to the thread can still read a posted reply.",
  cover: {
    type: "before-after", title: "Who’s bringing the projector?",
    before: { label: "Spoken draft", text: "Could you bring the projector? Wait, I’ll bring the projector. Could you bring the HDMI cable?", highlight: "Could you bring the projector? Wait," },
    after: { label: "Edited by hand", text: reply, highlight: "I’ll bring the projector." },
  },
  lead: "“What should I pack for the demo?” That question is halfway up a busy channel. The last thing you want is a colleague lugging a second projector across town because you changed your mind halfway through a sentence.",
  chapters: [
    {
      label: "The destination",
      title: "Open the question you’re answering",
      body: [
        { intro: "In Slack’s desktop app or web version, hover over the original question and choose", link: "https://slack.com/help/articles/115000769927-Use-threads-to-organize-discussions", label: "Reply in thread", outro: ". Check that the question about packing appears above the replies. Click in the reply box there. The channel’s main message box can still be visible." },
        "A Slack audio clip would give your colleague something to play. For a line they can skim while packing, leave the clip controls alone. You’ll use the same dictation tool you would use in a text editor.",
      ],
    },
    {
      label: "The draft",
      title: "Let the whole thought land",
      body: [
        { intro: "On Windows 11 with a microphone, an internet connection and online dictation allowed, select English input for this example and press", link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc", label: "Win + H", outro: ". Wait for Listening. Speak your reply and click the microphone on the Windows panel to stop." },
        { intro: "On a Mac, check", storyId: "A004", label: "how to start Apple Dictation", outro: " in Keyboard settings. With Dictation enabled, return to the reply box, press the configured shortcut, speak and press Escape to finish. If Voice Control is on, use its Dictation mode instead." },
        "If you already use Sensay instead, hold your configured recording shortcut while speaking and release it to finish. Keep the cursor in the reply field. Use just one dictation tool at a time.",
        "Look for editable words in the thread. If they landed in the channel box, cut the unsent text, click below the original question and paste it there. If there’s only an audio preview, discard the clip and start again from the text field.",
      ],
    },
    {
      label: "The handoff",
      title: "Read it as the person packing",
      body: [
        "Suppose you started by asking your colleague to bring the projector and then remembered you had it. Delete the first request and the hesitation by hand. Keep the sentence that tells them you’ll bring it. That leaves one job for each of you.",
        { label: "Example reply for the demo thread", template: reply },
        "To reuse the reply, put the item you’ll carry in the first sentence and the item you need in the question. If you trade jobs, swap both items. Read the two sentences together. Each item should appear once.",
        { intro: "Before you use", link: "https://slack.com/help/articles/201457107-Send-schedule-and-draft-messages", label: "Slack’s Send button", outro: ", confirm the question at the top and the audience. If you see a box to also send the reply to the channel, leave it unchecked. That keeps it out of the main conversation. The thread is still visible to people who can read it. For a private exchange, choose a direct message instead." },
      ],
    },
  ],
  cta: ["One job", "each.", "Look at the unsent reply. Could your colleague pack the right item without listening to a clip or reading a correction?"],
  related: ["A018", "A313"],
};
