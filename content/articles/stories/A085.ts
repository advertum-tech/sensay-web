import type { StorySource } from "./types";

export const story085: StorySource = {
  id: "A085",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Windows commands",
  headline: [
    "Punctuation and line breaks",
    "with Windows voice typing"
  ],
  summary: "In Windows 11, click in Notepad, press Win + H online and wait for Listening. With English (US) selected, say “comma”, “period” and “new line” for the marks and break. Try “delete that” on a separate short phrase before using it in a real draft.",
  cover: {
    type: "before-after",
    title: "Two lines in Notepad",
    before: {
      label: "Say in English",
      text: "North entrance comma blue door period new line Knock twice period"
    },
    after: {
      label: "Target text",
      text: "North entrance, blue door.\nKnock twice."
    }
  },
  lead: "A line that wraps because your window is narrow can look exactly like a line break. Widen Notepad after this exercise. The second instruction should still begin below the first.",
  chapters: [
    {
      label: "Manual punctuation",
      title: "Tell the microphone where to break",
      body: [
        "Choose English (United States) as the Windows input language. Close Voice Access if it’s running. Press Win + H in a blank Notepad document. Use the voice typing settings gear to turn off automatic punctuation for this pass. If listening stopped, activate the panel mic again.",
        {
          intro: "Wait for Listening and read the spoken version above. Stop with the panel microphone. Check for the comma after “entrance”, the period after “door” and a real break before “Knock”. The",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Microsoft command list",
          outro: " varies by language. If a command appears literally, check the selected input language first."
        }
      ]
    },
    {
      label: "One correction",
      title: "See what “that” selects",
      body: [
        "Move to a fresh line with Enter. Start voice typing again. Say “Side gate” as one short phrase. Pause, then say “delete that”. Stop and inspect the result. The command can remove the last spoken phrase, so don’t assume it will remove only “gate”.",
        "If the whole phrase disappeared, start a new take for “Side path”. If anything else changed, stop, undo the unwanted edit and correct the test line by hand."
      ]
    },
    {
      label: "Automatic punctuation",
      title: "Listen for a different result",
      body: [
        "Turn automatic punctuation on and repeat the two instructions in a clean note without saying the comma or periods. Still ask for the line break. Compare the two versions and restore your original preference. For switching windows or selecting by voice, Windows Voice Access has its own commands."
      ]
    }
  ],
  cta: [
    "Widen",
    "Notepad.",
    "Check that “Knock twice” stays on the second line. If it moves up, you saw wrapping instead of a line break."
  ],
  related: [
    "A069",
    "A083"
  ]
};
