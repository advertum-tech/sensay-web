import type { StorySource } from "./types";

export const story186: StorySource = {
  id: "A186",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Outlook on the web",
  headline: [
    "When Outlook Dictate",
    "won’t put words in a reply"
  ],
  summary: "In Outlook on the web, compare an unaddressed new message with a reply to a harmless test message from yourself. Look for Message → Dictate in each body. If only the reply fails, check where the cursor is before changing microphone permissions.",
  cover: {
    type: "decision-tree",
    title: "Compare two draft bodies",
    question: "Does a new message work while the reply fails?",
    yes: {
      label: "Check the reply",
      detail: "Expand the reply editor. Place the caret above the quoted message and retest."
    },
    no: {
      label: "Check both results",
      detail: "If both work, verify the edits. If neither works, inspect access and the mic. If only the new draft fails, reopen it."
    }
  },
  lead: "The reply already contains seventy lines. The message you want to add is four words long. A blinking cursor in a search box can cost you more time than writing them.",
  chapters: [
    {
      label: "New mail",
      title: "Get one known result",
      body: [
        {
          intro: "Use desktop Edge with your Microsoft 365 work account and an internet connection. Start a new message and leave the recipient blank. Click inside the body, type one character and undo it. Open the Message tab and check the overflow menu for",
          link: "https://support.microsoft.com/en-us/accessibility/outlook/dictate-your-emails-in-outlook?nochrome=true",
          label: "Dictate"
        },
        "If available, start it, allow microphone access for the intended site, wait for listening and say “I have the receipt.” Stop with the mic control. Select “receipt” and type “invoice”. Keep the draft unsent."
      ]
    },
    {
      label: "Reply",
      title: "Give the words a place to land",
      body: [
        "Use an existing message from yourself. Click Reply, expand or pop out the editor if needed, and click on a blank line above the quoted text. Start Dictate again, repeat the same line, stop and make the same edit. Check the subject and search field if the words are missing.",
        "If only the new message fails, close the empty test draft and open a fresh compose window. A working reply makes a general microphone problem less likely."
      ]
    },
    {
      label: "Both windows",
      title: "Separate missing from silent",
      body: [
        "No button in either editor? Confirm the signed-in account, eligible subscription and availability of connected features with your administrator. A button that won’t start calls for a different check. Inspect microphone access in Edge and Windows, then check whether the intended input meter moves.",
        "If both listen but neither inserts text, repeat the typed-character test in each body. Record the browser version and which step failed before asking for help."
      ]
    }
  ],
  cta: [
    "Read the",
    "top line.",
    "Check both drafts for “invoice” above any quoted text. Discard only the practice drafts without sending them."
  ],
  related: [
    "A156",
    "A014"
  ]
};
