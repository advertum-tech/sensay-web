import type { StorySource } from "./types";

export const gmailReply: StorySource = {
  id: "A013",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  updatedAt: "2026-12-21T15:10:55Z",
  topic: "Gmail",
  headline: ["How to dictate a Gmail reply", "on your computer"],
  summary: "Click Reply in Gmail, place the cursor in the message body and start your computer’s dictation tool. Stop speaking, turn off the microphone and check the text and recipients. Reopen the reply in Drafts before you send it.",
  cover: {
    type: "flowchart", title: "Keep a dictated reply in Drafts",
    steps: [
      { icon: "field", label: "Find the body", detail: "Click Reply. Type a greeting above the signature." },
      { icon: "voice", label: "Dictate one line", detail: "Start dictation on the next line. Speak, then stop dictation." },
      { icon: "text", label: "Review and save", detail: "Check who will receive it and what you wrote. Wait for autosave. Reopen it in Drafts." },
    ],
  },
  lead: "Mara wants to know which name to put on a poster, River Hall or River House. She’s copied the printer. You want to run the wording past Mara alone before anyone prints a hundred copies.",
  chapters: [
    {
      label: "The audience",
      title: "Where will the reply go?",
      body: [
        { intro: "Open Mara’s message in the thread. Choose Reply to answer the sender. Reply all would include the printer on Cc. If the two buttons look easy to mix up, check", link: "https://support.google.com/mail/answer/6585?hl=en", label: "Google’s explanation of the reply options" },
        "Check the address at the top of the reply. Click in the large blank area above your signature, type “Hi Mara,” and press Enter twice. Look for that greeting inside the reply, with the cursor below it. If you see it in the recipient line, remove it there and click in the body.",
      ],
    },
    {
      label: "One sentence",
      title: "Say the name that belongs on the poster",
      body: [
        "Use a fictional example for practice. For real client mail, check that your organization allows the speech service to process what you say.",
        { intro: "On Windows 11, stay online and match the input language to what you’ll say. For this example, if English isn’t selected, use Win + Space to choose an installed English input language. Press Win + H. Wait for Listening, say “Please use River Hall on the poster” and click the microphone button to stop. See", link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc", label: "Microsoft’s voice typing instructions" },
        { intro: "On a Mac with standard Dictation enabled, check that English is selected for this example. Press the shortcut shown in System Settings → Keyboard → Dictation, wait for the mic, speak the same line and press Escape once to finish. See", link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac", label: "Apple’s Dictation guide" },
        { intro: "Built-in dictation is enough if “Please use River Hall on the poster” appears in the reply body under your greeting and you can fix a word there by hand. A browser extension is worth checking only when built-in dictation isn’t available on this computer or doesn’t meet a condition you can see yourself, such as the language you’ll speak. Before you install one, check", storyId: "A351", label: "what a speech-to-text extension can read and how it gets the microphone", outro: ". Either way, the reply stays a draft." },
        { intro: "Already using Sensay? Hold your activation key, speak and release it with the cursor still in the reply. Hosted recognition sends audio over the network. Whether the text appears here depends on the field and your", link: "https://www.sensay.app/facts", label: "app permissions", outro: ". If the same line works in a blank note but misses the reply, copy it from the note and paste it below the greeting." },
      ],
    },
    {
      label: "The saved draft",
      title: "Catch the mistake a spellchecker can’t",
      body: [
        "Both names are spelled correctly. Compare the venue with the one you approved. Change “House” to “Hall” if necessary, then type the question that asks Mara to send you a proof. Here’s the whole reply for comparison.",
        { label: "Sample reply for a practice draft", template: "Hi Mara,\n\nPlease use River Hall on the poster. Could you send me a proof before printing?" },
        { intro: "Leave Send alone. Avoid Ctrl + Enter on Windows and Command + Enter on Mac. Those shortcuts can send the message. Give Gmail a few seconds to", link: "https://support.google.com/mail/answer/90559?hl=en", label: "save your draft automatically", outro: ". If Gmail reports a save error, keep the reply open until it clears." },
        "Open Drafts in the left sidebar, find the thread and reopen the reply. You should see Mara as the only recipient, River Hall in the body and the request for a proof. Leave it there for review.",
        { intro: "If you’re still working out what you want the recipient to do, try", storyId: "A028", label: "planning an email aloud" },
      ],
    },
  ],
  cta: ["Rehearse", "the correction.", "In a practice draft to yourself, use Sensay to dictate a different venue. Reopen the draft and check that the new name stuck."],
  related: ["A004", "A006"],
};
