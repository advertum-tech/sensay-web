import type { StorySource } from "./types";

export const macDictation: StorySource = {
  id: "A004",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "macOS",
  headline: ["Voice typing", "on a Mac"],
  summary: "Turn on Dictation in System Settings → Keyboard. Click in a note, use the shortcut shown under Dictation, speak and press Escape to finish. If Voice Control is on, use its dictation feature instead.",
  cover: {
    type: "comparison", title: "Two ways to put a sentence in Notes",
    criterion: "On a Mac",
    options: [{ label: "Apple Dictation" }, { label: "Sensay" }],
    rows: [
      { label: "Setup", values: ["Turn on Dictation in Keyboard settings.", "Install the app. Allow Microphone and Accessibility."] },
      { label: "Start", values: ["Press your Dictation shortcut.", "Hold your Sensay activation key."] },
      { label: "Finish", values: ["Press Escape.", "Release the key. Wait for the text."] },
      { label: "Good fit", values: ["You want both hands free while you speak.", "You want to stop recording by lifting a finger."] },
    ],
  },
  lead: "You’ve found the microphone on your phone a hundred times. On a Mac the most useful place to look for it is in Keyboard settings.",
  chapters: [
    {
      label: "Find the shortcut",
      title: "Which key starts Dictation?",
      body: [
        "Open the Apple menu and choose System Settings → Keyboard. Scroll to Dictation, turn it on and confirm if asked. Check the language you plan to speak and read the Shortcut setting. You can change it here if the current combination is awkward.",
        "If you already use Voice Control, leave it on. It handles dictation itself, and the regular Dictation shortcut won’t start a second listener. Use Voice Control’s Dictation mode for the note below.",
        { intro: "For the available languages and ways to start and stop, see", link: "https://support.apple.com/en-gb/guide/mac-help/mh40584/mac", label: "Apple’s guide to Dictation" },
      ],
    },
    {
      label: "First note",
      title: "Give the words a place to land",
      body: [
        "Open Notes and create a note. Type “Garden” as the title and press Return. Look for the blinking cursor on the empty line underneath. A cursor in the search box would turn your next sentence into a search.",
        "With standard Dictation, press your shortcut. You can also choose Edit → Start Dictation in an app that offers it. Once the listening indicator appears, say “The spare pots are under the bench.” Press Escape when you finish.",
        "Look for “under the bench” below Garden. A missing period is easy to fix. An empty note calls for a different check. If Notes is showing search results, click back in the note. If Dictation heard nothing, check Microphone source in Keyboard → Dictation and try again.",
      ],
    },
    {
      label: "A different gesture",
      title: "What would a separate app change?",
      body: [
        "If the note looks right and you like tapping a shortcut to begin, you’re set. Suppose you often dictate one line, turn to someone beside you, then add another. You might prefer a key that stops the recording as soon as you let go.",
        {
          intro: "On macOS 13 or later, choose the Apple silicon or Intel DMG on the",
          link: "https://www.sensay.app/download",
          label: "Sensay download page",
          outro: ". Open the disk image, copy Sensay to Applications and open it there. Stay online for the hosted service.",
        },
        {
          intro: "On an",
          storyId: "A005",
          label: "older Intel Mac",
          outro: ", check the macOS version as well as the processor. If the Mac is still on macOS 12, skip this DMG and keep the system shortcut for the garden note.",
        },
        "Sensay asks for Microphone to hear you and Accessibility to insert the result. Review both requests under System Settings → Privacy & Security. Only grant access if you’re comfortable with those permissions.",
        "In Sensay Settings, check Activation key and Speech service. Sensay Whisper and Sensay Parakeet send audio to the hosted service and need internet access. Local requires a speech server you’ve set up. For this test use an ordinary, nonprivate sentence.",
        {
          figure: {
            type: "flowchart",
            title: "First line with Sensay on a Mac using hosted recognition",
            steps: [
              { icon: "key", label: "Allow access", detail: "Microphone records. Accessibility lets Sensay insert text." },
              { icon: "field", label: "Place the cursor", detail: "Stay online. Click a blank line in Notes." },
              {
                icon: "voice",
                label: "Hold and speak",
                detail: "Hold your activation key. Say “The spare pots are under the bench.”",
              },
              { icon: "text", label: "Release", detail: "Keep Notes in front. Check for “under the bench.”" },
            ],
          },
        },
        "Leave Apple Dictation idle. Click a new line in Notes, hold the Sensay key for the same sentence and release it after “bench.” Keep the cursor there until the text arrives. Which ending felt easier while you were looking at the pots?",
      ],
    },
  ],
  cta: ["Add a line", "to Garden.", "Put the cursor below the title and dictate where you keep the watering can."],
  related: ["A073", "A363"],
};
