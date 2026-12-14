import type { StorySource } from "./types";

export const holdToDictate: StorySource = {
  id: "A003",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  topic: "Push to talk",
  headline: ["Push-to-talk dictation", "on Mac and Windows"],
  summary: "In a dictation app set to push to talk, click in the text field, hold the recording shortcut, speak and release after the last sound. Keep the field active until the text appears. Start a new line in your note and hold the shortcut again for the next phrase.",
  cover: {
    type: "flowchart", title: "One take with push to talk enabled · English example",
    steps: [
      { icon: "field", label: "Click", detail: "Put the cursor on a blank line in your note." },
      { icon: "key", label: "Hold", detail: "Press and keep holding the recording shortcut. Wait for recording to start." },
      { icon: "voice", label: "Speak", detail: "Say “Bring the brass bell.” Keep holding through the end of “bell.”" },
      { icon: "text", label: "Release", detail: "Lift your finger. Stay in the note and check that the line ends with “bell.”" },
    ],
  },
  lead: "Imagine you’re making a prop list for a school play. You need a brass bell. Someone beside you asks who borrowed the ladder. Only one of those things belongs on the list.",
  chapters: [
    {
      label: "Mac",
      title: "Find the key you need to hold",
      body: [
        "Use an app with a hold-to-record shortcut. If you already have one, check that it’s set to push to talk and that you know which key starts recording. Use English recognition for this exercise. Test with harmless words in a new note.",
        { intro: "In Sensay on a Mac, open Settings and look for Activation key. Check that you’ve allowed Microphone for recording and Accessibility for insertion. For the setup steps and the separate Apple Dictation shortcut, see", storyId: "A004", label: "voice typing on a Mac" },
        "Open Notes and create a note titled “Props.” Press Return for a blank line. Leave Apple Dictation idle for this exercise.",
      ],
    },
    {
      label: "Windows",
      title: "Start in Notepad",
      body: [
        { intro: "On Windows, use a dictation app with push to talk enabled. Find its hold shortcut before you begin. If you’re using Sensay, check the", link: "https://www.sensay.app/download", label: "Windows requirements", outro: ". The installer is for Windows 10 or 11 on x64. Open Notepad, type “Props” and press Enter." },
        { intro: "If you normally use Win + H, you can let go of those keys as soon as the panel opens. Releasing them won’t end the recording. The microphone button stops", link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc", label: "Windows voice typing", outro: ". For the exercise below, close that panel and use a push-to-talk app." },
      ],
    },
    {
      label: "Two takes",
      title: "Leave the conversation out",
      body: [
        { intro: "Check your microphone. This example uses English. If your tool has a language menu, choose English there. The", link: "https://www.sensay.app/facts", label: "Sensay recording shortcut", outro: " works by holding and releasing. Hosted recognition sends audio over the network, so stay online if you use it." },
        "Click the blank line below Props. Hold the shortcut until recording starts. Keep holding while you say “Bring the brass bell.” Finish the last sound in “bell,” then release. Keep the note in front until you see the line.",
        "Check that your app’s recording indicator is no longer active before speaking to anyone. If you’re unsure, stop the test and check how your app signals the end of a recording. For this rehearsal, say “Where’s the ladder?” with your hands off the keyboard. Leave the shortcut alone. The question should stay out of the note.",
        "Press Return or Enter to start a second line. Hold the shortcut again, say “Pack the red curtain” and let go after “curtain.” Read the list. You want two entries, with the bell on one line and the curtain on the next.",
        "If the ladder question appeared, stop recording with the app’s controls and check whether you’re in toggle mode or a second microphone tool is running. If only the last word went missing, try the line again in a blank spot, holding the key a moment longer. Check both versions before keeping one.",
      ],
    },
  ],
  cta: ["Listen for", "the last word.", "On a fresh line, dictate one prop of your own. Release the key after its name and check the ending before adding another."],
  related: ["A363", "A001"],
};
