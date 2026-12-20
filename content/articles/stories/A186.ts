import type { StorySource } from "./types";

export const story186: StorySource = {
  id: "A186",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-20T17:15:56Z",
  topic: "Outlook on the web and desktop",
  headline: [
    "When Outlook Dictate",
    "won’t put words in a reply"
  ],
  summary: "First note which Outlook you use: Outlook on the web, new or classic Outlook for Windows, or Outlook for Mac. Then test a new message and a reply to a message from yourself separately and look for Message → Dictate in each body. Missing in both points to your Microsoft 365 account. Present but silent points to the microphone. If only the reply fails, click above the quoted text. Leave both drafts unsent.",
  cover: {
    type: "decision-tree",
    title: "Compare two draft bodies",
    question: "Does a new message work while the reply fails?",
    yes: {
      label: "Check the reply",
      detail: "Expand the reply editor. Place the cursor on a blank line above the quoted message and retest."
    },
    no: {
      label: "Check both results",
      detail: "If both work, verify the edits. If Dictate is missing in both, check the account. If it’s silent in both, check the mic. If only the new draft fails, open a fresh one."
    }
  },
  lead: "The reply already contains seventy lines. The message you want to add is four words long. A blinking cursor in a search box can cost you more time than writing them. Before you change any settings, find out which Outlook you’re in and which of your two drafts fails.",
  chapters: [
    {
      label: "Your Outlook",
      title: "Note the Outlook and the account",
      body: [
        "If Outlook runs in a browser tab, you’re using Outlook on the web. If it has its own window on Windows, look for a Settings button in the top-right corner. With it, you have new Outlook. Without it, you have classic Outlook. On a Mac, open Outlook and choose Outlook → About Outlook in the menu bar.",
        {
          intro: "To see the account and product in classic Outlook, choose File → Office Account, or Help, and read Product Information. In new Outlook, choose Settings → General → About Outlook. Microsoft explains each route in",
          link: "https://support.microsoft.com/en-us/office/what-version-of-outlook-do-i-have-b3a9568c-edb5-42b9-9825-d48d82b2257c",
          label: "What version of Outlook do I have?",
          outro: "."
        },
        {
          intro: "Microsoft’s",
          link: "https://support.microsoft.com/en-us/accessibility/outlook/dictate-your-emails-in-outlook",
          label: "Outlook dictation help",
          outro: " says the feature is only available to Microsoft 365 subscribers. In new Outlook, classic Outlook and Outlook for Mac, you start a new email or a reply, select the body and choose Dictate on the Message tab. Checked December 20, 2026."
        },
        { intro: "For a first draft with Dictate or your computer’s own dictation, see", storyId: "A014", label: "how to dictate emails in Outlook", outro: "." }
      ]
    },
    {
      label: "New mail",
      title: "Get one known result",
      body: [
        "Start a new message and leave the recipient blank. Click inside the body, type one character and undo it. Open the Message tab and look for Dictate. Check any overflow menu at the end of the tab.",
        {
          intro: "If Dictate is there, start it. In Outlook on the web, allow microphone access for the Outlook site if the browser asks. If you blocked it earlier, the browser won’t ask again. In Chrome, open More → Settings → Privacy and security → Site settings → Microphone, select the Outlook site under the not-allowed list and change it to Allow, as",
          link: "https://support.google.com/chrome/answer/2693767?hl=en",
          label: "Google’s Chrome help",
          outro: " describes. In another browser, open its site permission settings instead. Reload the page and try again."
        },
        "Wait for listening, say “I have the receipt” and stop with the mic control. Select “receipt” and type “invoice”. Keep the draft unsent."
      ]
    },
    {
      label: "Reply",
      title: "Give the words a place to land",
      body: [
        "Open any message in your inbox and click Reply. Before you dictate, delete every address in To and Cc, so the test draft can’t reach anyone. If the reply opens in a small box under the message, pop it out into its own window if your Outlook offers that. Click on a blank line above the quoted text. Start Dictate again, repeat the same line, stop and make the same edit. If the words are missing, check the subject line and the search field.",
        "If only the new message fails, close the empty test draft and open a fresh compose window. A working reply makes a general microphone problem less likely. If only the reply fails, the cursor was most likely outside the reply body. Click above the quoted text and try once more before you touch any settings."
      ]
    },
    {
      label: "Both windows",
      title: "Separate missing from silent",
      body: [
        "If Dictate is missing in both drafts, check the account from the first chapter. A product or account without Microsoft 365 explains the missing button. Sign in with the subscribed account or ask whoever manages your license. On a work account, the administrator may also control connected features.",
        {
          intro: "If the button is there but won’t listen, read its message. Microsoft’s help says “Another app is using your mic” means you should close other apps or web pages using the microphone and try again. For “Mic issue,” “Can’t detect mic” or “Can’t access mic,” check that the microphone is plugged in and working. If nothing appears as you dictate, check that the microphone isn’t muted and adjust its input level. The gear icon in the Dictate toolbar shows the spoken language and microphone Outlook is using. See",
          link: "https://support.microsoft.com/en-us/accessibility/outlook/dictate-your-emails-in-outlook",
          label: "the troubleshooting section of Microsoft’s guide",
          outro: "."
        },
        {
          intro: "If access is blocked on a Mac, open Apple menu → System Settings → Privacy & Security → Microphone and turn access on for Outlook, or for your browser if you use Outlook on the web. Apple describes this in",
          link: "https://support.apple.com/guide/mac-help/control-access-to-the-microphone-on-mac-mchla1b1e1fe/mac",
          label: "Control access to the microphone on Mac",
          outro: "."
        },
        { intro: "On Windows, check the switches in the", storyId: "A080", label: "Windows microphone access guide", outro: ". For Outlook on the web, the browser needs access too." },
        "If Dictate stays unavailable, click in the same body and use your system dictation: Win + H on Windows 10 or 11, or Edit → Start Dictation on a Mac after you turn Dictation on under System Settings → Keyboard. A separate app such as Sensay is another route on macOS 13 or later and Windows 10 or 11 on x64. Hold its recording shortcut in the reply body, say the line and release. The text is inserted at the cursor. Run only one dictation tool at a time.",
        "Before asking for help, record which Outlook you use, the product name, which draft failed and the exact message text."
      ]
    }
  ],
  cta: [
    "Read the",
    "top line.",
    "Check both drafts for “invoice” above any quoted text. Discard only the practice drafts without sending them."
  ],
  related: [
    "A014",
    "A156"
  ]
};
