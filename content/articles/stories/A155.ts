import type { StorySource } from "./types";

export const story155: StorySource = {
  id: "A155",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Browser and desktop",
  headline: [
    "Why voice typing works online",
    "but fails in the desktop app"
  ],
  summary: "Identify what starts listening in the browser. A browser extension or a website’s microphone can provide voice input just for that environment. Test the same desktop dictation tool in both clients before changing any permissions.",
  cover: {
    type: "decision-tree",
    title: "What started listening online?",
    question: "Did you start dictation from a browser extension?",
    yes: {
      label: "Yes, an extension",
      detail: "Check which sites it supports. Try the same approved system tool in both the browser and desktop client."
    },
    no: {
      label: "No or unsure",
      detail: "Check for a microphone built into the site. Then try the same system tool in both clients."
    }
  },
  lead: "Your help desk offers a website and a desktop inbox. In the browser you click a tiny microphone next to the address bar. In the desktop app you’re looking at the same ticket, but that button is gone.",
  chapters: [
    {
      label: "The microphone",
      title: "Find out who owns the button",
      body: [
        {
          intro: "In Chrome, open Extensions and check the names of the installed tools. If your microphone belongs to an extension, look at its",
          link: "https://support.google.com/chrome/answer/2664769?hl=en",
          label: "site access",
          outro: ". That permission covers web pages. A companion desktop program, if offered, has its own setup."
        },
        {
          intro: "A microphone inside the ticket form could be part of the site. Check the service’s help and the browser’s",
          link: "https://support.google.com/chrome/answer/2693767?hl=en",
          label: "microphone permissions",
          outro: ". The desktop client may offer a different feature. A button that attaches audio won’t necessarily produce editable text."
        }
      ]
    },
    {
      label: "One tool",
      title: "Try a private sample ticket",
      body: [
        "Use an authorized test account with no customer details. On a connected Windows 11 PC where voice typing is permitted, open a fresh editable test draft in the browser. Leave the site microphone and extension alone.",
        "Click in the draft and press Windows + H. Once listening starts, say “Spare key collected.” Click the Windows microphone control to stop. Check the words and clear the test draft. Repeat in a separate empty test draft in the desktop client."
      ]
    },
    {
      label: "What changed?",
      title: "Compare the two results",
      body: [
        "If both work, you have a common input method. If Windows voice typing fails in both, try it in Notepad before blaming the client. A working browser extension only proves that the extension worked.",
        "If the system tool works in the browser alone, try typing a letter in the desktop field. Check edit access, any relevant OS microphone permissions for the listening tool and your organization’s app restrictions. Ask IT about differences in privilege levels. Keep both programs at their normal privileges."
      ]
    }
  ],
  cta: [
    "Name both",
    "tools.",
    "Record which button or shortcut worked in each client. That detail tells support whether you compared the same input method twice."
  ],
  related: [
    "A364",
    "A152"
  ]
};
