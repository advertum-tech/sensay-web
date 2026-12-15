import type { StorySource } from "./types";

export const story376: StorySource = {
  id: "A376",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Reusable wording",
  headline: [
    "Wispr Flow vs. Dragon",
    "for repeated letters"
  ],
  summary: "For a stock paragraph and personal spellings, try Wispr Flow’s snippets and dictionary. If a spoken command also has to switch windows, test Dragon Professional v16 for Windows. Score the window change separately from the letter.",
  cover: {
    type: "comparison",
    title: "An English letter on Windows",
    criterion: "Check",
    options: [
      {
        label: "Wispr Flow desktop"
      },
      {
        label: "Dragon Professional v16"
      }
    ],
    rows: [
      {
        label: "Repeated text",
        values: [
          "Speak the saved snippet trigger.",
          "Use the named Auto-Text command."
        ]
      },
      {
        label: "Surname",
        values: [
          "Add the spelling to Dictionary. Retry.",
          "Add it in Vocabulary Editor. Retry."
        ]
      },
      {
        label: "From the letter",
        values: [
          "Dictate “Switch to Notepad.” Check focus.",
          "Say “Switch to Notepad.” Check focus."
        ]
      }
    ]
  },
  lead: "“Please enclose the original receipt.” You’ve typed that sentence a hundred times. Today the customer is Ms. Haldren, and the receipt has to reach the Bristol office.",
  chapters: [
    {
      label: "The fixed part",
      title: "Set up the same instruction twice",
      body: [
        "On a compatible Windows 11 x64 computer, use an empty test letter and English input. Record the installed Flow build and Dragon Professional v16 update before comparing. The steps follow product documentation checked December 15, 2026.",
        {
          intro: "In",
          link: "https://docs.wisprflow.ai/articles/5784437944-create-and-use-snippets",
          label: "Flow’s Snippets",
          outro: ", set “receipt sentence” as the trigger and the fixed sentence as the expansion. Hold the dictation shortcut, speak the trigger and release."
        },
        {
          intro: "In Dragon create an",
          link: "https://www.nuance.com/products/help/dragon16/dragon-for-pc/enx/dpg-vla/content/MyCommands/mycmds_1/about_autotext_commands.htm",
          label: "Auto-Text command",
          outro: " with the same name and content. With the microphone listening, say its name as a command on its own. Verify that only the saved sentence appeared."
        }
      ]
    },
    {
      label: "The variable part",
      title: "Make a spelling survive another draft",
      body: [
        {
          intro: "Add Haldren to",
          link: "https://docs.wisprflow.ai/articles/4052411709-teach-flow-your-words-with-the-dictionary",
          label: "Flow’s Dictionary"
        },
        {
          intro: "In Dragon use",
          link: "https://www.nuance.com/products/help/dragon16/dragon-for-pc/enx/dpg-cp/content/DialogBoxes/vocs/voc_editor_dlg.htm",
          label: "Vocabulary Editor",
          outro: " to add the written form. In each tool dictate “Ms. Haldren will use the Bristol office.” Repeat in a second document. Count a repaired surname as a repair, even if the rest is perfect."
        }
      ]
    },
    {
      label: "The command",
      title: "Watch the active window",
      body: [
        {
          intro: "Open Notepad alongside the letter, then click back in the letter. In Dragon’s normal mode, pause before and after saying “Switch to Notepad.” Check the title of the active window against the",
          link: "https://dragon.nuance.com/shared/resource-library/en/ct-dragon-professional-v16-and-legal-v16-command-cheat-sheet-en-us.pdf#page=1",
          label: "Dragon v16 command reference",
          outro: ". Return to your letter."
        },
        "Try the same words during ordinary Flow dictation in a disposable line. If they appear as text, delete that line. A successful snippet expansion proves the fixed sentence works. Only a change of focus counts as a successful command.",
        "For a legal letter, rerun the surname test with an invented client and a term from the letter. A correct spelling tells you nothing about where the recording is stored. Check that separately before using client data.",
        "For letters you can finish with the keyboard, choose by the setup and repairs you actually need. If hands-free switching is essential, require it to work in your usual editor before deciding."
      ]
    }
  ],
  cta: [
    "Change the",
    "branch office.",
    "Replace Bristol with Leeds in a fresh letter. The reusable receipt sentence should need no edit."
  ],
  related: [
    "A054",
    "A357"
  ]
};
