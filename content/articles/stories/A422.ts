import type { StorySource } from "./types";

export const story422: StorySource = {
  id: "A422",
  status: "published",
  publishedAt: "2026-12-19T20:23:00Z",
  topic: "Voice prompts in the terminal",
  headline: ["How to dictate a prompt", "in OpenCode"],
  summary: "Switch OpenCode to the Plan agent, click into its prompt and dictate with a desktop app that inserts text at the cursor. Type file names yourself with @, check that the words appear once and stay unsent, then press Enter. If the terminal catches your dictation shortcut, pick another key or dictate in /editor instead. Checked against OpenCode 2.6.4 documentation.",
  cover: {
    type: "flowchart", title: "One spoken question, sent only after a check",
    steps: [
      { label: "Pick Plan", detail: "Press Shift+Tab until the agent reads Plan. It explores without editing normal project files.", icon: "key" },
      { label: "Dictate the words", detail: "Click into the empty prompt, start your dictation app, say the question and stop.", icon: "voice" },
      { label: "Type the names", detail: "Add the function name and @ the file yourself. Use Ctrl+J, not Enter, for a new line.", icon: "field" },
      { label: "Check, then send", detail: "With auto-Enter off in your dictation app, the question appears once, unsent. Fix it, then press Enter.", icon: "text" },
    ],
  },
  lead: "Imagine OpenCode is open in a billing project and you want to ask why one date fails. You can say the question faster than you can type it. But in a terminal, one stray Enter sends a half-finished prompt, and the wrong agent can start editing files.",
  chapters: [
    {
      label: "Before you speak",
      title: "Set up the prompt so nothing runs early",
      body: [
        {
          intro: "These steps follow the documentation for",
          link: "https://github.com/anomalyco/opencode/releases/latest",
          label: "OpenCode 2.6.4",
          outro: ", the latest release on December 19, 2026, in its terminal interface. We didn’t run them in a specific terminal. Where terminals differ, the steps say what to check."
        },
        {
          intro: "Start OpenCode in the project folder. In the",
          link: "https://opencode.ai/docs/cli/tui/",
          label: "terminal interface",
          outro: ", you type a request and press Enter. The docs list Shift+Enter, Ctrl+Enter, Alt+Enter and Ctrl+J for a new line. Use Ctrl+J here. We didn’t check how each terminal passes the other combinations to OpenCode, so test any of them on an empty prompt first."
        },
        {
          intro: "Press Shift+Tab to cycle agents until Plan is selected. OpenCode’s",
          link: "https://opencode.ai/docs/agents/",
          label: "Plan agent",
          outro: " explores and plans without editing normal project files. Build, the default agent, can edit."
        },
        "Writing “Don’t change any files” in the prompt is a request to the model. The Plan agent is the setting that limits edits. Use both.",
        "Check your dictation app for an option that presses Enter after inserting text. Turn it off for this test. In OpenCode, that Enter would send the prompt before you’ve read it."
      ]
    },
    {
      label: "The question",
      title: "Dictate the words, type the names",
      body: [
        "Suppose the function is parseInvoiceDate and it lives in src/billing/dates.ts. Speech recognition is likely to split or respell a camelCase name and a path, so you’ll type those by hand.",
        "Click into the empty OpenCode prompt. Start recording with your dictation app’s shortcut and say this.",
        { quote: "Why does this function return null for February thirtieth?" },
        "Stop the recording and wait for the text. Replace “this function” with parseInvoiceDate.",
        {
          intro: "Then type @ and the start of the file name. OpenCode lets you",
          link: "https://opencode.ai/docs/cli/tui/",
          label: "attach a file with @",
          outro: ": pick src/billing/dates.ts from the list."
        },
        "Press Ctrl+J for a new line, start recording again and say “Don’t change any files.” Your prompt should read like this.",
        { template: "Why does parseInvoiceDate return null for February thirtieth? @src/billing/dates.ts\nDon’t change any files.", label: "Prompt to check before sending" },
        "Check four things before you press Enter: the question appears once, the function name is spelled exactly, the file is attached, and “Don’t” is still there. Move with the arrow keys to fix a word. If any part of the prompt appears twice, delete the copy.",
        "Check which agent is selected before you send. If it isn’t Plan, press Shift+Tab until it is."
      ]
    },
    {
      label: "When the terminal takes the key",
      title: "What if pressing the shortcut does something else?",
      body: [
        {
          intro: "OpenCode uses many keys itself. Its",
          link: "https://opencode.ai/docs/cli/keybinds/",
          label: "keybinds list",
          outro: " includes Ctrl+X as the leader key, Shift+Tab to change agents, Ctrl+T to cycle model variants and Ctrl+V to paste."
        },
        "Signs that the terminal or OpenCode got your dictation key: a character appears in the prompt, the agent or model changes, a menu opens, or your dictation app never starts recording.",
        { figure: {
          type: "decision-tree", title: "Did your dictation reach the OpenCode prompt?",
          question: "After you stop recording, does the question appear once in the prompt, still unsent?",
          yes: { label: "Check and send", detail: "Type the function name and @ the file, read the line, then press Enter." },
          no: { label: "Change the route", detail: "If the key did something in OpenCode, pick a dictation shortcut it doesn’t use. If text is recognized but not pasted, change the paste method or dictate in /editor." },
        } },
        "Pick a dictation shortcut that OpenCode’s default list doesn’t include. For example, F8 isn’t in it, while F2 cycles recent models. Test the new key in an empty prompt: nothing should appear and no menu should open until the dictated words arrive.",
        {
          intro: "If the words are recognized but don’t land in the terminal, try another paste method. Handy’s",
          link: "https://handy.computer/docs/paste-methods",
          label: "paste guide",
          outro: " suggests Shift+Insert for Windows Terminal, CMD and PowerShell, and Ctrl+Shift+V for Linux terminals."
        },
        {
          intro: "If the terminal still won’t take dictated text, use",
          link: "https://opencode.ai/docs/cli/tui/",
          label: "/editor",
          outro: ". Set VISUAL or EDITOR to a desktop editor that opens in its own window and waits until you close the file. A terminal editor such as vim or nano opens in the same terminal, so the same problem stays. Press Ctrl+X, then E, dictate into the editor window, save and close it. The text returns to the OpenCode prompt, and you still press Enter to send it."
        }
      ]
    },
    {
      label: "Choosing a dictation app",
      title: "Which app types into OpenCode?",
      body: [
        {
          intro: "OpenCode’s terminal docs list no voice command, so the words come from a desktop app. Claude Code has its own voice mode; see",
          storyId: "A224",
          label: "voice input for terminal AI chats",
          outro: " for that route."
        },
        {
          intro: "If you dictate into a chat box in an editor window rather than a terminal, the paste issues above don’t apply. See",
          storyId: "A025",
          label: "voice typing in Cursor",
          outro: "."
        },
        {
          intro: "On a Mac,",
          link: "https://superwhisper.com/docs/get-started/coding-agents",
          label: "Superwhisper’s coding agent integration",
          outro: " lists OpenCode. When the agent asks a question, Superwhisper pops up and you dictate the reply into the agent. It’s available on macOS only."
        },
        {
          intro: "To dictate into the OpenCode prompt on Mac, Windows or Linux with one hold-to-talk shortcut,",
          link: "https://www.sensay.app/download",
          label: "Sensay",
          outro: " runs on macOS 13 or later, Windows 10 and 11 on x64, and Linux on x86_64 and ARM64. Click into the prompt, hold the recording shortcut, say the question and release. Sensay inserts the text at the cursor. Insertion depends on the active field and system permissions, so run the check above in your terminal first."
        },
        {
          intro: "If the text was recognized but didn’t appear, Sensay",
          link: "https://www.sensay.app/facts",
          label: "history",
          outro: " on macOS and Linux lets you copy the transcript. Paste it into the prompt with Ctrl+V and check it before sending. Sensay’s hosted recognition sends the recording to a speech service over the network."
        }
      ]
    }
  ],
  cta: ["Leave it", "unsent.", "Dictate “Why does this function return null for February thirtieth?” into an empty OpenCode prompt. Is it there once, with nothing sent?"],
  related: ["A224", "A107"],
};
