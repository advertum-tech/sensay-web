import type { StorySource } from "./types";

export const story054: StorySource = {
  id: "A054",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Replacing Dragon",
  headline: [
    "Replacing Dragon",
    "on Mac or Windows"
  ],
  summary: "Dragon Professional 16 requires Windows. On a Mac, try Apple Dictation for plain text or Sensay for a held shortcut across apps. If you rely on spoken commands, test Voice Control and your custom vocabulary before switching.",
  coverPlacement: "afterFirstChapter",
  cover: {
    type: "comparison",
    title: "Which part of Dragon do you use?",
    criterion: "Job",
    options: [{ label: "Mac" }, { label: "Windows 11" }],
    rows: [
      {
        label: "Write in several apps",
        values: ["Try Apple Dictation or hold a key in Sensay.", "Start with Win + H. Try Sensay on x64 for a held shortcut."],
      },
      {
        label: "Spell a name",
        values: ["Check Voice Control vocabulary for your language.", "Check Add to vocabulary in Voice Access."],
      },
      { label: "Switch windows", values: ["Try the app command in Voice Control.", "Use “Switch to” in Voice Access."] },
      {
        label: "Run a macro",
        values: ["Test each step in the Mac app you depend on.", "Keep the existing workflow until the whole sequence passes."],
      },
    ],
  },
  lead: "Imagine you usually say a supplier’s name, switch to a calendar by voice and add a delivery note. A replacement can type the note beautifully and still leave you reaching for a mouse.",
  chapters: [
    {
      label: "Dragon on Mac",
      title: "Can I use Dragon Professional 16 on a Mac?",
      body: [
        {
          intro: "There’s no native macOS version of Dragon Professional 16 in",
          link: "https://www.nuance.com/products/help/dragon16/dragon-for-pc/enx/dpg-vla/content/ReleaseNotes/DG_relnotes_16.htm#SystemReq",
          label: "Nuance’s system requirements",
          outro: ". The desktop list includes Windows 10 and 64-bit Windows 11. Check the exact Dragon edition on your receipt before applying those requirements to an older product.",
        },
        "A Windows virtual machine adds a boundary. Can the guest use your microphone, and is the document inside Windows or in a Mac app? Check support for your processor and guest OS with Nuance before buying anything. A phrase entered in a Windows editor only proves it worked inside that session.",
        "If your job ends in a Mac app, try the note, the supplier’s name and the calendar switch there. For a macro, list every step it performs and see which ones still need a hand.",
      ],
    },
    {
      label: "Plain text",
      title: "Get one sentence onto the page",
      body: [
        {
          intro: "Click a blank note and try",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Win + H",
          outro: " on Windows 11 with internet access. On Mac, use the shortcut in System Settings → Keyboard → Dictation and stop with Escape. These built-in starting points require no extra dictation purchase."
        },
        {
          intro: "If a held key suits you,",
          link: "https://www.sensay.app/facts",
          label: "Sensay",
          outro: " can enter a dictated note on a supported desktop. It is free during the private beta. Treat spoken window control and importing Dragon vocabulary as separate requirements."
        }
      ]
    },
    {
      label: "The supplier",
      title: "Add a term, then leave the document",
      body: [
        "Try a fictional name such as “Keldren”. Correct it once, open a fresh note and try it in a different sentence. A typed correction doesn’t establish that a tool learned the word.",
        {
          intro: "On supported versions,",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-access/history-of-voice-access-updates",
          label: "Windows Voice Access",
          outro: " includes Add to vocabulary."
        },
        {
          intro: "On Mac, check",
          link: "https://support.apple.com/en-mz/guide/mac-help/mchl3eb7b79a/mac",
          label: "custom vocabulary for Voice Control",
          outro: " in your chosen language. If the option is missing, test a dictionary in another tool or keep your existing setup for that job."
        }
      ]
    },
    {
      label: "The window",
      title: "Can you finish without a mouse?",
      body: [
        {
          intro: "Open a calendar and a blank document. In",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-access/use-voice-to-work-with-windows-and-apps",
          label: "Voice Access",
          outro: " on Windows 11, say “Switch to” followed by the name of the open app. Use “Switch to Calendar” only if the app is called Calendar. If several windows are numbered, say the number of the one you want. On Mac enable Voice Control under Accessibility and check its command list for the corresponding app command. Voice Control takes over dictation while it’s on."
        },
        "Check which window is active before dictating. If your work also uses a Dragon macro, repeat that exact workflow before switching. A successful app change says little about a multi-step macro."
      ]
    }
  ],
  cta: [
    "Try the",
    "second delivery.",
    "Make a new note for Keldren in another window. Keep a list of any steps you still perform by hand."
  ],
  related: [
    "A376",
    "A083"
  ]
};
