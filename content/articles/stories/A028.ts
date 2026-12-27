import type { StorySource } from "./types";

export const email: StorySource = {
  id: "A028",
  status: "published",
  publishedAt: "2026-12-14T17:16:10Z",
  updatedAt: "2026-12-27T19:40:15Z",
  topic: "Everyday writing",
  headline: ["How to dictate", "an email"],
  summary: "Dictate your email in three parts. Say why you’re writing, give one useful detail and ask for a specific reply. For the tool, use Outlook’s Dictate if you have Microsoft 365, your computer’s dictation in Gmail, or one desktop app that types into both. Save the reply in Drafts, reopen it and check names and dates before sending.",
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
      label: "Your mail app",
      title: "Pick one way to dictate for each mail client",
      body: [
        "Start with where you write email. The method matters less than one check: the words land in the body of the right reply, and the reply survives in Drafts.",
        {
          intro: "In Outlook,",
          link: "https://support.microsoft.com/en-us/accessibility/outlook/dictate-your-emails-in-outlook",
          label: "Dictate",
          outro: " is only available to Microsoft 365 subscribers. Start a new email or reply, select the body, then go to Message → Dictate. It needs a microphone and a reliable internet connection."
        },
        {
          intro: "If the button is missing or grayed out, see",
          storyId: "A014",
          label: "dictation in Outlook",
          outro: " for what to try in the same field."
        },
        {
          intro: "In Gmail in a browser, click in the reply body and start your computer’s dictation. The same built-in tool also works in Outlook, so it covers both clients without installing anything. On Windows, press Windows logo key + H to open",
          link: "https://support.microsoft.com/en-us/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc-fec94565-c4bd-329d-e59a-af033fa5689f",
          label: "voice typing",
          outro: ". It needs an internet connection."
        },
        {
          intro: "On a Mac, turn on Dictation and see its shortcut under Apple menu → System Settings → Keyboard. Then press the Microphone key, use that shortcut or choose Edit → Start Dictation, as",
          link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac",
          label: "Apple’s Dictation guide",
          outro: " describes."
        },
        {
          intro: "The steps for a Gmail reply, including where to stop the microphone, are in",
          storyId: "A013",
          label: "dictating emails in Gmail",
          outro: "."
        },
        "If you’d rather use one shortcut you hold while speaking, a desktop app that types into any text field also covers both clients. Sensay works on macOS, Windows and Linux. Click in the email body, hold the recording shortcut, speak and release. The text lands at the cursor in Gmail, Outlook or a plain note. Sensay sends the recording to a speech service over the network, so check your company’s rules for work email. The same applies to Outlook’s Dictate and Windows voice typing, which also need an internet connection. Sensay is free for a limited time and doesn’t ask you to create an account.",
        {
          intro: "If you’re weighing two paid apps for daily replies, compare",
          storyId: "A414",
          label: "Superwhisper and Wispr Flow for everyday email",
          outro: "."
        }
      ]
    },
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
        "Open a new message and click in the body. Leave To empty until the end. In a reply, the recipient is already filled in, so leave it as it is. If you’re using Sensay, hold your dictation shortcut while you speak and release it at the end. You can also start in a blank note if you prefer to keep the draft away from the Send button.",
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
        {
          intro: "Before you send, close the draft and open it again from Drafts. Gmail saves a draft",
          link: "https://support.google.com/mail/answer/90559?hl=en",
          label: "each time you stop typing for 3 seconds",
          outro: "."
        },
        {
          intro: "In",
          link: "https://support.microsoft.com/en-US/Outlook/mail/save-an-outlook-message-as-a-eml-file-a-pdf-file-or-as-a-draft",
          label: "new Outlook",
          outro: ", select Options → Save draft on the ribbon. In classic Outlook, select File → Save. Then close the message and open it from Drafts in the folder pane. Check three things in the reopened draft: Alex is in To, the subject says “Map approval by noon today,” and the body still says “by noon today.”"
        },
        "If any of the three is missing, the dictation tool or the mail app didn’t keep what you saw on screen. Fix it in the draft and reopen it once more. That check works the same with Outlook’s Dictate, your computer’s dictation or a separate app.",
      ],
    },
  ],
  cta: ["Dictate your", "next email.", "Dictate the message body, then check the deadline before you add the recipient."],
  related: ["A029", "A262"],
};
