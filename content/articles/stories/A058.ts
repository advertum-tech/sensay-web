import type { StorySource } from "./types";

export const macAccess: StorySource = {
  id: "A058",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  topic: "Mac permissions",
  headline: ["Microphone and Accessibility", "for dictation on Mac"],
  summary: "Sensay uses Microphone to record speech and Accessibility to paste text into other Mac apps. Check each permission under System Settings → Privacy & Security. A transcript in History and an empty note point to an insertion problem, even if the microphone works.",
  cover: {
    type: "comparison", title: "Two permissions for Sensay on a Mac",
    criterion: "Check",
    options: [{ label: "Microphone" }, { label: "Accessibility" }],
    rows: [
      { label: "Purpose", values: ["Record what you say.", "Let Sensay paste into the active field."] },
      { label: "Setting", values: ["Privacy & Security → Microphone → Sensay", "Privacy & Security → Accessibility → Sensay"] },
      { label: "Evidence", values: ["A new transcript in History matches what you just said.", "The same words appear in Notes without a manual paste."] },
      { label: "If missing", values: ["Check recording, input device and speech service.", "If History has the words, check access, focus and the target field."] },
    ],
  },
  lead: "You’ve already said yes to the microphone. Now a second dialog wants permission to control your Mac. It’s worth pausing there. The second permission is broader than the one you just granted.",
  chapters: [
    {
      label: "The decision",
      title: "What are you allowing?",
      body: [
        { intro: "In Sensay’s Mac setup, the two requests have different jobs. The", link: "https://support.apple.com/en-gb/guide/mac-help/mchla1b1e1fe/mac", label: "microphone permission", outro: " lets the app capture sound. It doesn’t choose the microphone or decide where your speech is processed." },
        { intro: "Sensay uses Accessibility to put the result where your cursor is. The underlying permission can let an app control other parts of your Mac, too. Read", link: "https://support.apple.com/en-ie/guide/mac-help/mh43185/27/mac/27", label: "Apple’s explanation of Accessibility access", outro: " before enabling it. Grant access only to an app you trust. If you’re unsure which copy you installed, check its source first." },
        "If you’d rather leave Accessibility off, you can stop here. Apple’s built-in Dictation is a separate way to enter text. The following test assumes you’re comfortable enabling both permissions for Sensay.",
      ],
    },
    {
      label: "Two switches",
      title: "Where do you check each one?",
      body: [
        "Open the installed copy of Sensay. In its setup window, use the Microphone and Accessibility controls to request access. If you’ve already answered a prompt, you can review that decision directly in macOS.",
        "Open the Apple menu → System Settings → Privacy & Security. Choose Microphone and check the switch beside Sensay. Return to Privacy & Security, open Accessibility and check Sensay there too. If macOS asks you to quit and reopen the app, do that before testing.",
        "If Sensay is missing, return to its setup window and request that permission. If the controls are managed by your organization, ask your administrator. You can revisit either switch to withdraw access later.",
      ],
    },
    {
      label: "One recording",
      title: "Where did the sentence get to?",
      body: [
        "In Sensay Settings, check Microphone, Activation key and Speech service. Hosted recognition sends audio over the network. Stay online for that option. For Local, your configured speech server needs to be reachable.",
        "Open a new note in Notes. Type “Storage” and press Return. With the cursor below the title, hold the activation key, say “The spare labels are in the tin” and release the key. Stay in Notes while you wait. Check whether the sentence appeared on its own.",
        "Now open History from the Sensay menu bar icon. Find the new entry about the spare labels. A matching transcript tells you the recording reached recognition. Seeing it in Notes as well confirms insertion in that field.",
        { intro: "If only History has the words, check the Accessibility switch and the cursor position. You can", storyId: "A139", label: "recover the sentence without recording again", outro: ". If there’s no matching text in History, check for an error there and verify the input, shortcut and service. An empty note alone can’t identify a missing permission." },
      ],
    },
  ],
  cta: ["Check", "both places.", "Use a different object for a second take. Look for its name in Notes first, then in the new History entry."],
  related: ["A063", "A004"],
};
