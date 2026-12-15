import type { StorySource } from "./types";

export const story367: StorySource = {
  id: "A367",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Browser dictation",
  headline: [
    "Speech to text online",
    "without installing an app"
  ],
  summary: "On a computer with access to Google Docs, open an editable document in a supported browser and choose Tools → Voice typing. Stop the mic, copy the text to its destination and reset the site’s microphone permission if you’re using a shared computer.",
  cover: {
    type: "flowchart",
    title: "From a live mic to a saved sentence",
    steps: [
      {
        label: "Allow",
        detail: "Open an editable document. Allow the intended site to use the mic."
      },
      {
        label: "Speak",
        detail: "Start Voice typing, say a line and stop."
      },
      {
        label: "Move",
        detail: "Copy the line. Paste it into the destination, check and save."
      },
      {
        label: "Close",
        detail: "Reset the mic permission and sign out on a shared device."
      }
    ]
  },
  lead: "The computer at the volunteer desk has a browser, a microphone and a rule against installing software. You need one line for a notice. A downloaded audio file would be a different job.",
  chapters: [
    {
      label: "Before speaking",
      title: "Choose a suitable place for the words",
      body: [
        "Use a computer and an account you’re authorized to use. For this example, stick to a public notice. A cloud document can persist after you close the tab. Avoid sensitive material on shared machines.",
        {
          intro: "Open Google Docs in current desktop Chrome, create a blank document and select",
          link: "https://support.google.com/accessibility/answer/4492226?hl=en",
          label: "Tools → Voice typing",
          outro: ". Choose your language. Click the mic and allow the site to use it. If access is blocked by the administrator, ask for a permitted workstation or type the line manually."
        }
      ]
    },
    {
      label: "The notice",
      title: "Make one portable sentence",
      body: [
        "Say “The repair desk closes at half past four.” Click the mic again to stop. Change the time to “4:30 pm” by hand. Select the entire sentence and copy it using Ctrl + C on Windows or Command + C on Mac.",
        "Click the destination editor and paste with Ctrl + V or Command + V. Check the time and the word “closes”. Save the notice there. If you need dozens of entries in another app, a desktop dictation shortcut may save repeated transfers."
      ]
    },
    {
      label: "Afterward",
      title: "End the site’s access",
      body: [
        {
          intro: "In Chrome, use the site controls beside the address, open Site settings and reset Microphone to Ask or choose Block. Review",
          link: "https://support.google.com/chrome/answer/114662?ctx=topic&hl=en&topic=2628886",
          label: "Chrome’s site permissions",
          outro: " if the control is hidden. Permission changes don’t erase the document. Handle the temporary copy according to the desk’s rules and sign out."
        }
      ]
    }
  ],
  cta: [
    "Read the",
    "posted time.",
    "Open the saved notice in its destination. Does it say when the desk closes?"
  ],
  related: [
    "A310",
    "A312"
  ]
};
