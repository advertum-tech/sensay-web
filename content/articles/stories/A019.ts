import type { StorySource } from "./types";

export const docsVoice: StorySource = {
  id: "A019",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  updatedAt: "2026-12-21T15:15:25Z",
  topic: "Google Docs",
  headline: ["Voice typing", "in Google Docs"],
  summary: "In an editable Google Doc, choose Tools → Voice typing, pick your language and click the microphone. Click it again to stop. If you also write in other apps, try your computer’s built-in dictation in both places before installing another tool.",
  cover: {
    type: "comparison", title: "Where do you want to dictate the next paragraph?",
    criterion: "Your task",
    options: [{ label: "Google Docs" }, { label: "Windows 11 voice typing" }],
    rows: [
      { label: "Start", values: ["In a document, choose Tools → Voice typing. Click the mic.", "Click in a text field and press Win + H. Wait for Listening."] },
      { label: "Stop", values: ["Click the Docs microphone again.", "Click the mic on the Windows voice typing panel."] },
      { label: "Try it when", values: ["You’re writing inside Docs in a supported browser.", "You also need text in another app and can use online recognition."] },
    ],
  },
  lead: "The volunteer handbook is open in one tab. A question about Saturday’s shift is waiting in Slack. You can answer both with the same two sentences, which makes this a handy way to decide whether you need another app.",
  chapters: [
    {
      label: "The handbook",
      title: "Put one paragraph in a private document",
      body: [
        { intro: "Use the latest version of Chrome, Edge or Safari. Start a blank document you can edit and keep it unshared for the test. According to", link: "https://support.google.com/docs/answer/4492226?hl=en-GB", label: "Google’s voice typing guide", outro: ", the browser manages speech recognition and passes the text to Docs. On a work computer, check that you’re allowed to use it for this material." },
        "Click where the paragraph should begin. Choose Tools → Voice typing. Select English in the microphone box for this example and click the mic. Allow microphone access for Docs if prompted and permitted.",
        "Say “The side entrance opens at eight. Pick up a name tag from the desk.” Click the mic again to stop. Read the paragraph before fixing the punctuation by hand. Did you get the side entrance, the opening time and the desk?",
        "If the menu item is missing, check that you’re editing a document in a supported browser. A work or school administrator can disable the feature. If the mic stays silent, check the site’s microphone permission and the browser’s access in your system settings. Ask your administrator about any restrictions.",
        { intro: "If the menu item is still missing or the mic stays silent after those checks, work through", storyId: "A312", label: "the menu, microphone and cursor checks for Docs voice typing", outro: "." },
      ],
    },
    {
      label: "The second field",
      title: "Try the same words outside Docs",
      body: [
        "For a one-off answer you can simply copy the paragraph. If your next dozen answers will all be different, it’s worth testing a shortcut you can start in either window.",
        { intro: "On a Windows 11 PC with a working mic, internet access and permission to use online recognition, try", link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc", label: "Windows voice typing", outro: ". With the Docs microphone off, select English as your input language. Win + Space switches between installed input languages." },
        "Put the cursor on a fresh line in Docs. Press Win + H, wait for Listening, say the two sentences and click the Windows mic to stop. Repeat in an empty Slack draft to yourself. Check that you can edit “eight” in both places. Leave the message unsent.",
        { intro: "On another system, repeat the two-field test with an approved tool. On a Mac with", link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac", label: "Apple Dictation", outro: " enabled, use the shortcut shown in System Settings → Keyboard → Dictation. Press Escape to finish. If Voice Control is on, use its Dictation mode instead." },
        {
          intro: "On Linux, choose a",
          storyId: "A008",
          label: "dictation client for your desktop session",
          outro: ". With the Docs mic off, try the opening time in Docs and the name tag instruction in an unsent Slack draft. A transcript you had to paste counts as manual transfer.",
        },
      ],
    },
    {
      label: "The decision",
      title: "Which button would you use tomorrow?",
      body: [
        "If you only need dictation inside Docs and the Docs mic worked, you’re done. If you also dictate short replies in Slack, those count too. Keep the system shortcut if it gives you editable words in both fields.",
        "If the paragraph appeared in Docs but the Slack draft stayed blank, click back into the message box and try one sentence. Still blank? You can paste a one-off answer from Docs. For frequent replies, keep testing other approved tools in both fields until you can edit the words in each.",
        { intro: "A reason to try", link: "https://www.sensay.app/facts", label: "Sensay", outro: " is wanting a hold-to-talk shortcut in both apps. On an approved computer with microphone and insertion permissions, hold the recording shortcut, speak and release. Hosted recognition needs a connection. Try the two fields again before relying on it for a shift change." },
      ],
    },
  ],
  cta: ["Change the", "opening time.", "In each draft, replace eight with nine. Keep the simplest tool that gives you editable text everywhere you need it."],
  related: ["A015", "A022"],
};
