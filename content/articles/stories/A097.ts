import type { StorySource } from "./types";

export const story097: StorySource = {
  id: "A097",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Windows accounts",
  headline: [
    "Can you use voice typing",
    "with a local Windows account?"
  ],
  summary: "Try Windows + H in Notepad before signing in to another service. Microsoft lists an internet connection, a working microphone and a text cursor for voice typing. A Microsoft account is not listed as a requirement. Handy also offers local dictation without an account.",
  cover: {
    type: "comparison",
    title: "What asks for a login?",
    criterion: "Check",
    options: [
      {
        label: "Windows 11 voice typing"
      },
      {
        label: "Handy on Windows"
      }
    ],
    rows: [
      {
        label: "Entry point",
        values: [
          "Windows + H in a text box",
          "Installed desktop app"
        ]
      },
      {
        label: "Connection",
        values: [
          "Online recognition",
          "Download a model first. Use local recognition."
        ]
      },
      {
        label: "Account check",
        values: [
          "Look for Listening before opening a cloud editor.",
          "No Handy account required for local use. Check optional services separately."
        ]
      }
    ]
  },
  lead: "A sign-in box appeared while you were trying to write a note in a browser. Leave that tab open so you don’t lose the draft. Switch to Notepad and try the same words there. That changes which service can interrupt you.",
  chapters: [
    {
      label: "The account",
      title: "Keep the sign-in you have",
      body: [
        {
          intro: "Open Settings → Accounts → Your info. According to",
          link: "https://support.microsoft.com/en-us/accounts-billing/manage/change-from-a-local-account-to-a-microsoft-account-in-windows",
          label: "Microsoft’s account guide",
          outro: ", “Sign in with a Microsoft account instead” indicates a local sign-in. Leave it alone."
        },
        {
          intro: "Under",
          link: "https://support.microsoft.com/en-us/windows/experience/find-information-about-your-windows-device",
          label: "System → About",
          outro: ", note the Windows edition and version so you can describe the setup if you need help."
        },
        "This is a documentation-based check for Windows 11. We haven’t run a local-account test on a specific edition."
      ]
    },
    {
      label: "The first attempt",
      title: "Take the website out of the test",
      body: [
        {
          intro: "With internet access, open a blank tab in Notepad. Click in it, press",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows + H",
          outro: " and wait for Listening. Say “Blue notebook” and stop the microphone. If that works and the website asks you to sign in only when saving, check the website’s account requirements."
        },
        "If you see a prompt before Listening, note the name on the prompt. Check the connection, microphone access and any organizational restrictions on online speech before changing accounts."
      ]
    },
    {
      label: "A second route",
      title: "Use a downloaded model",
      body: [
        {
          intro: "If installation is permitted, open",
          link: "https://handy.computer/docs",
          label: "Handy",
          outro: ", download a model and keep optional cloud processing off. Use its shortcut in a new Notepad tab and say “Green notebook”."
        },
        {
          intro: "Handy’s",
          link: "https://handy.computer/privacy",
          label: "privacy notice",
          outro: " confirms that it has no account requirement. A selected external service can still need credentials."
        }
      ]
    }
  ],
  cta: [
    "Identify the",
    "first prompt.",
    "Write down the app name and whether the request appeared at launch, on dictation or when saving. Keep the working local draft."
  ],
  related: [
    "A085",
    "A355"
  ]
};
