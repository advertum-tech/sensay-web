import type { StorySource } from "./types";

export const story351: StorySource = {
  id: "A351",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Browser extensions",
  headline: [
    "Which Chrome dictation",
    "extension should you allow?"
  ],
  summary: "Check what each extension can read on a page and how it gets microphone access. Try Voice In with site access restricted where available, or compare Utter’s stated active-tab approach. Test a plain field and a formatted editor before accepting wider access.",
  cover: {
    type: "comparison",
    title: "Two extensions on a test site",
    criterion: "Check",
    options: [
      {
        label: "Voice In"
      },
      {
        label: "Utter"
      }
    ],
    rows: [
      {
        label: "Page access",
        values: [
          "Check page and clipboard permissions. Limit sites if possible.",
          "Temporary page access after activation can outlast the recording."
        ]
      },
      {
        label: "Microphone",
        values: [
          "Check Voice In Options and Chrome’s microphone prompt.",
          "Check the prompt when recording starts. Verify the requesting extension."
        ]
      },
      {
        label: "Plain field",
        values: [
          "Try the toolbar mic in a draft title.",
          "Try Alt + Shift + D in a draft title."
        ]
      },
      {
        label: "Rich editor",
        values: [
          "Repeat in the body and check formatting.",
          "Repeat in the body and check formatting."
        ]
      }
    ]
  },
  lead: "The title box in a blog editor behaves like a short form. The body can contain headings, links and lists. A tool that handles the title may never reach the paragraph below it.",
  chapters: [
    {
      label: "Before a test",
      title: "Separate site access from audio",
      body: [
        {
          intro: "Use a test site with no confidential material. Review the current store listing, developer and data practices before installing anything. In Chrome open Extensions → Manage extensions → Details. Under",
          link: "https://support.google.com/chrome/answer/2664769?hl=en---------",
          label: "Site access",
          outro: ", choose On specific sites and add just the test site when the option exists. If a tool needs access you can’t approve, leave it off."
        },
        {
          intro: "Page access can extend beyond the field where you put the cursor.",
          link: "https://help.dictanote.co/help/general/what-permissions-does-voice-in-extension-require",
          label: "Voice In lists separate permissions",
          outro: " for work on pages and frames and for clipboard access. Limiting the sites does not revoke the other permissions."
        },
        {
          intro: "Chrome’s",
          link: "https://developer.chrome.com/docs/extensions/develop/concepts/activeTab",
          label: "activeTab permission",
          outro: " can let an extension interact with the current page after you invoke it. That grant can persist when you move to another page on the same origin, such as a second post on the same blog. Closing the tab ends that grant. Stopping the mic alone doesn’t. Recording permission is separate. Neither tells you how a provider processes audio. Check that separately before using real text."
        }
      ]
    },
    {
      label: "One at a time",
      title: "Write the same two lines",
      body: [
        {
          intro: "For",
          link: "https://chromewebstore.google.com/detail/voice-in-voice-typing-spe/pjnefijmagpdjfhhkpljicbbpicelgko?hl=en",
          label: "Voice In",
          outro: ", click in a blank title and start its toolbar mic."
        },
        {
          intro: "If microphone access is blocked, use",
          link: "https://help.dictanote.co/troubleshooting/enable-microphone-access",
          label: "Voice In Options",
          outro: " to inspect the request. Dictate “Winter hours” and stop. In a bold paragraph in the body, dictate “Closed on Mondays.” Check that it stays bold and the title hasn’t changed."
        },
        {
          intro: "Disable Voice In in Manage extensions before the next test. The developer of",
          link: "https://chromewebstore.google.com/detail/utter-ai-voice-typing-and/onfnfgdicjpnklngomabjfjjaahmbcnj",
          label: "Utter",
          outro: " describes temporary activeTab access. Click inside the title, press Alt + Shift + D, check any microphone request and use the shortcut again to stop. Repeat in the body. If Chrome doesn’t offer a persistent site list for this permission, activate it only on the intended page and disable it after use."
        }
      ]
    },
    {
      label: "The decision",
      title: "What counts as a pass?",
      body: [
        "A title alone is enough for some forms. If you edit articles, require both entries with the expected formatting. If neither candidate works under your access limits, use a separate editor and paste. For desktop apps outside Chrome, try system dictation instead."
      ]
    }
  ],
  cta: [
    "Turn it",
    "off again.",
    "Disable the extension under Manage extensions, reload the practice page and confirm the extension no longer starts there."
  ],
  related: [
    "A364",
    "A367"
  ]
};
