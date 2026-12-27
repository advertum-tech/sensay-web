import type { StorySource } from "./types";

export const story054: StorySource = {
  id: "A054",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  updatedAt: "2026-12-27T19:40:15Z",
  topic: "Replacing Dragon",
  headline: [
    "Replacing Dragon",
    "on Mac or Windows"
  ],
  summary: "Dragon Professional 16 requires Windows. On a Mac, try Apple Dictation for plain text or Sensay for a held shortcut across apps. If you rely on spoken commands, test Voice Control and your custom vocabulary before switching. To compare Dragon with a replacement, run the same four steps with a new name in both: first input, one correction, a new document and another window, scoring spelling and manual actions separately.",
  coverPlacement: "afterFirstChapter",
  cover: {
    type: "comparison",
    title: "Which part of Dragon do you use?",
    criterion: "Job",
    options: [{ label: "Mac" }, { label: "Windows 11" }],
    rows: [
      {
        label: "Write in several apps",
        values: ["Try Apple Dictation or hold a key in Sensay.", "Win + H for quick typing. Voice access to dictate, correct and switch by voice. Sensay on x64 PCs for a held shortcut."],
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
          outro: " can enter a dictated note on a supported desktop. It is free for a limited time and needs no account. Treat spoken window control and importing Dragon vocabulary as separate requirements."
        }
      ]
    },
    {
      label: "The supplier",
      title: "Add a term, then leave the document",
      body: [
        "Use a made-up supplier name such as “Keldren.” A real name may already sit in a tool’s vocabulary and hide the difference. Run the same four steps in Dragon and in the replacement, on the same computer and with the same microphone. Do them in this order, because each step depends on the one before.",
        {
          figure: {
            type: "flowchart",
            title: "One Keldren check per program",
            steps: [
              { icon: "voice", label: "First input", detail: "In a blank document say “Keldren delivers the oak panels on Thursday.” Write down what appeared." },
              { icon: "field", label: "Correct once", detail: "Fix the name with the program’s own correction or vocabulary tool. Count key presses and clicks, and spoken commands, separately." },
              { icon: "text", label: "New document", detail: "Close it, open a new one and say “Ask Keldren for the invoice.” Did the name come back right?" },
              { icon: "key", label: "Other window", detail: "With a mail draft already open, switch to it and say “Keldren confirmed Thursday.” Check which window got the text." },
            ],
          },
        },
        "Keep two scores apart. Text accuracy is whether “Keldren” came out right by itself in steps 1, 3 and 4. A Keldren you had to fix counts as wrong. Note other wrong words in the sentence too, such as “oak panels,” since you dictate whole letters. Ease of control is the number of key presses and clicks in steps 2 and 4. Write spoken commands on their own line: if you want to work hands-free, fewer keys matters more than fewer commands. A program can win one score and lose the other.",
        {
          label: "Keldren check, one program",
          template: "Program, version, Windows edition: \n1. First input — text that appeared: \n2. Correction — method used / key presses and clicks / spoken commands: \n3. New document — Keldren right (yes / no): \n4. Other window — switched by voice (yes / no) / key presses and clicks / spoken commands / text landed in the right window (yes / no): \nKeldren right by itself in steps 1, 3, 4 (0–3): \nOther wrong words in steps 1, 3, 4: \nKey presses and clicks in steps 2 and 4: \nSpoken commands in steps 2 and 4:"
        },
        "We haven’t run this comparison, so this page gives no winner. Fill in one sheet per program and compare the sheets line by line: Keldren with Keldren, keys with keys.",
        {
          intro: "In Dragon Professional 16, say “Correct Keldren” (or “Correct” and the wrong words you see) to open the Correction menu, or “Spell That” to open the Spelling window. “Undo that” removes the last dictation. Nuance’s",
          link: "https://www.nuance.com/products/help/dragon16/dragon-for-pc/enx/dpg-vla/content/Correction/correcting_your_dictation.htm",
          label: "correction guide",
          outro: " lists these commands."
        },
        {
          intro: "Nuance’s",
          link: "https://www.nuance.com/products/help/dragon16/dragon-for-pc/enx/dpg-vla/content/Correction/about_correction.htm",
          label: "correction overview",
          outro: " says Dragon learns from your corrections. Step 3 is how you check that for Keldren. If the name is still wrong in the new document, Nuance suggests training Dragon on words it keeps misrecognizing. Custom words can also be exported to a file from the Vocabulary Center, which helps if you ever move them to another profile."
        },
        "On Windows, run the check in voice access rather than Win + H. Voice access has the correction, vocabulary and window commands the four steps need. Turn it on in Settings → Accessibility → Speech → Voice access.",
        {
          intro: "In Windows 11 voice access, say “Correct” followed by the wrong text, pick a suggestion by number or say “Spell that.” To keep the name for later sentences, say “Add to vocabulary,” as listed in Microsoft’s",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-access/voice-access-command-list",
          label: "voice access command list",
          outro: ". Voice access is part of Windows 11, so this whole check costs nothing extra."
        },
        "Sensay covers only step 1 and the dictation in steps 3 and 4. It has no vocabulary and no voice commands, so a wrong Keldren is fixed by hand every time, and the window switch happens with your mouse or keyboard. Count those as manual actions. Running these steps in Sensay costs nothing while its limited-time free offer lasts.",
        {
          intro: "On a Mac, run the same four steps with Voice Control and check",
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
          intro: "Step 4 tests window control. In",
          link: "https://support.microsoft.com/en-us/accessibility/windows/voice-access/use-voice-to-work-with-windows-and-apps",
          label: "Voice Access",
          outro: " on Windows 11, say “Switch to” followed by the name of the open app. Use “Switch to Mail” only if the app is called Mail. If several windows of the same app are open, voice access numbers them and asks you to pick one. On Mac enable Voice Control under Accessibility and check its command list for the corresponding app command. Voice Control takes over dictation while it’s on."
        },
        "In Dragon, use the window command you already rely on and count it the same way. Check which window is active before dictating. If your work also uses a Dragon macro, repeat that exact workflow before switching. A successful app change says little about a multi-step macro."
      ]
    }
  ],
  cta: [
    "Run the",
    "Keldren check.",
    "Run the four Keldren steps in the program you’re considering. Keep the sheet with both scores before you uninstall Dragon."
  ],
  related: [
    "A376",
    "A083"
  ]
};
