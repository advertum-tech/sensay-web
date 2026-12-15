import type { StorySource } from "./types";

export const story089: StorySource = {
  id: "A089",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Microsoft Edge",
  headline: [
    "Voice typing in Edge",
    "for search and forms"
  ],
  summary: "In Microsoft Edge on Windows 11, click in an editable field and press Win + H while online. Stop and review the words before you submit anything. A website’s voice search may run the search as soon as you finish speaking.",
  cover: {
    type: "decision-tree",
    title: "Who needs the microphone?",
    question: "Are you using a microphone button supplied by the site?",
    yes: {
      label: "Check the site",
      detail: "Confirm the site and what it does with speech. Some searches run immediately."
    },
    no: {
      label: "Check the tool",
      detail: "For Win + H check Windows input. For an extension inspect its own access."
    }
  },
  lead: "The address bar, the search box on a site and a button marked Read aloud all deal with words. Only two of them give you a place to type a search.",
  chapters: [
    {
      label: "Search",
      title: "Leave the query editable",
      body: [
        {
          intro: "Open a new tab in Edge. Click the address bar, press",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows key + H",
          outro: " and wait for “Listening” on the Windows voice typing panel. Say “Opening hours for the glass museum.” Click the microphone on that panel to stop. Check the words. Press Enter yourself only when you want to search. Press Escape to abandon the exercise. Suggestions may use what you type before you submit."
        },
        {
          intro: "If the website asks for microphone access, check whether you clicked its voice search button. Review",
          link: "https://support.microsoft.com/en-us/windows/privacy/windows-camera-microphone-and-privacy",
          label: "microphone access in Windows and Edge",
          outro: " before allowing an unfamiliar site. A page doesn’t need permission to record just to receive system-dictated text."
        }
      ]
    },
    {
      label: "A longer form",
      title: "Keep the second question in the same box",
      body: [
        "Use a practice form. Even in a multiline field, Enter can submit an answer or move to the next question. Check the form’s instructions first. Unless you know Enter inserts a line break in this exact box, compose both lines in Notepad and paste them together. Don’t test the key on a live form.",
        "In Notepad or the confirmed field, click inside the editing area, press Win + H, wait for “Listening” and dictate “Is the lift working?” Stop with the mic on the Windows voice typing panel and wait for the words. Press Enter to start a new line. Check that the caret is still in the same box. Press Win + H again, wait for “Listening” and ask “Can I borrow a folding chair?” Stop and wait. If you used Notepad, copy both lines and paste them in the practice field. Check that both questions survived."
      ]
    },
    {
      label: "Other controls",
      title: "Work out which microphone failed",
      body: [
        "An extension can require access to the page and its own microphone grant. If it fails, stop it before testing Win + H. If only a website’s own recorder fails, review the permission for that site. Read aloud plays written material back to you. It won’t fill out the form."
      ]
    }
  ],
  cta: [
    "Count the",
    "questions.",
    "Before touching Submit, check that the lift and the chair are both mentioned in the same field."
  ],
  related: [
    "A310",
    "A364"
  ]
};
