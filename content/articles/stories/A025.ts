import type { StorySource } from "./types";

export const story025: StorySource = {
  id: "A025",
  status: "published",
  publishedAt: "2026-12-15T08:52:20Z",
  topic: "Editor chat",
  headline: [
    "Voice typing in Cursor",
    "without sending the prompt"
  ],
  summary: "Click inside Cursor’s chat input and start a desktop dictation tool that inserts editable text. Speak the question, stop recording and wait for the words. Copy exact names from the editor, check the selected context and decide whether to send.",
  cover: {
    type: "flowchart",
    title: "Build the question in Cursor",
    steps: [
      {
        label: "Chat input",
        detail: "Open a new chat. Type and erase a letter to check the cursor."
      },
      {
        label: "Question",
        detail: "Dictate the request, stop and wait for the words."
      },
      {
        label: "Names",
        detail: "Paste the exact identifier from your file."
      },
      {
        label: "Review",
        detail: "Check the file, the request and what the selected mode can do before sending."
      }
    ]
  },
  lead: "Suppose your project has two similar names. The screen says “Rainfall,” but the function that fills the chart is called loadDailyRain. You want to ask where it gets its dates.",
  chapters: [
    {
      label: "The cursor",
      title: "Start outside the code",
      body: [
        "Open the chat panel in Cursor and click where you normally enter a message. Use a disposable project for practice. If typing an x changes the source file, undo that one change immediately and find the empty chat input.",
        {
          intro: "On a connected Windows 11 PC with voice typing allowed, press Windows + H. Wait for listening, say “Where does this function get the first date for the rainfall chart?” and click the Windows microphone to stop. See",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Microsoft’s voice typing guide",
          outro: " for setup."
        }
      ]
    },
    {
      label: "The name",
      title: "Replace two words by hand",
      body: [
        "Once the question appears, copy loadDailyRain from the example project and replace “this function.” In your own project use the name you actually see. Check whether the chat includes the file you intended to share and remove any unrelated context.",
        {
          intro: "If you use",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " instead, hold its recording shortcut in the same input, speak and release. Keep focus there until the text arrives. If the box rejects insertion, draft in an approved note and paste the checked line."
        }
      ]
    },
    {
      label: "The request",
      title: "Ask for an explanation",
      body: [
        "For a read-only investigation, check the permissions of the selected chat mode. A sentence asking for an explanation doesn’t restrict what a tool is allowed to do. Leave the draft unsent if you can’t verify the mode."
      ]
    }
  ],
  cta: [
    "Point to",
    "the function.",
    "Find loadDailyRain in the question and in the file. If the file actually says loadHourlyRain, correct the draft before sending it."
  ],
  related: [
    "A224",
    "A152"
  ]
};
