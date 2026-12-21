import type { StorySource } from "./types";

export const story040: StorySource = {
  id: "A040",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  updatedAt: "2026-12-21T15:19:06Z",
  topic: "Windows alternatives",
  headline: [
    "Windows voice typing",
    "vs. Wispr Flow and Sensay"
  ],
  summary: "Use Win + H if both hands need to hold the fabric. With Wispr Flow or Sensay on Windows x64, hold a shortcut while you speak and release after each label. Try all three colors before choosing.",
  cover: {
    type: "comparison",
    title: "Which control suits short entries?",
    criterion: "Tool",
    options: [
      {
        label: "At the swatch table"
      },
      {
        label: "Setup and network"
      }
    ],
    rows: [
      {
        label: "Windows 11",
        values: [
          "Press Win + H. Click the mic or say “Stop listening” in English.",
          "Built in. Requires internet."
        ]
      },
      {
        label: "Wispr Flow",
        values: [
          "Hold Ctrl + Windows by default. Release after the color.",
          "Install on a supported x64 PC. Use a connection for dictation."
        ]
      },
      {
        label: "Sensay",
        values: [
          "Hold your shortcut. Release after each label.",
          "Install the x64 client. Hosted recognition needs internet."
        ]
      }
    ]
  },
  lead: "You’re tagging fabric samples with one hand and turning over the swatches with the other. The labels are short. Finding the microphone button between labels takes most of your attention.",
  chapters: [
    {
      label: "The control",
      title: "Make three labels",
      body: [
        {
          intro: "In a spare document, use a working mic and English input. If online speech is allowed, start",
          link: "https://support.microsoft.com/en-us/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc",
          label: "Windows voice typing",
          outro: " separately for “blue stripe,” “plain cotton” and “green check.” Stop after each label. Move to the next line by hand."
        },
        "Could you keep one hand on the swatches? If reaching for the microphone button got in the way, repeat the test and say “Stop listening” after each English label. Check that the panel stopped and the command stayed out of the text."
      ]
    },
    {
      label: "Wispr Flow",
      title: "Try the same three labels in Wispr Flow",
      body: [
        {
          intro: "On a supported Windows x64 PC, check",
          link: "https://docs.wisprflow.ai/articles/6409258247-starting-your-first-dictation",
          label: "Flow’s push-to-talk binding",
          outro: ". The default is Ctrl + Windows. Stop the Windows microphone first. If another recorder uses those keys, close it for this test."
        },
        "On a blank line, hold the Flow shortcut, say “blue stripe” and release. Wait for the text before pressing Enter. Record “plain cotton” and “green check” on separate lines the same way.",
        "Compare this set with the Win + H lines. Count a misplaced word, an extra stop command or a label that landed on the previous line as a correction. With three clean lines in both sets, choose the gesture you can repeat without dropping a swatch."
      ]
    },
    {
      label: "The constraint",
      title: "Which hand is free?",
      body: [
        "If you need both hands to stretch a fabric sample, holding a key may be worse. Put the sample down before you start or stick with a start-and-stop control. Count the times you have to put the fabric down, alongside the corrections you make."
      ]
    },
    {
      label: "The shortlist",
      title: "Check the conditions before switching",
      body: [
        "Sensay’s Windows download targets x64. Have IT verify any installer first. The version 0.3.1 EXE checked on December 14, 2026 lacked an embedded digital signature. Stop if the publisher cannot be verified.",
        {
          intro: "On an approved machine, start a blank list in the same editor. Hold the",
          link: "https://www.sensay.app/facts",
          label: "Sensay recording shortcut",
          outro: ", say the first label and release it. Wait for insertion before pressing Return. Repeat with the other two labels and count any recovery steps.",
        },
        {
          intro: "If speech has to stay on the PC, look into",
          link: "https://handy.computer/docs",
          label: "Handy’s local recognition",
          outro: ". Check model size, language, company policy and the PC’s ability to run it. An online hold shortcut alone won’t meet an offline requirement."
        }
      ]
    },
    {
      label: "Second app",
      title: "Repeat one label in Notepad and an email draft",
      body: [
        "A clean line in one editor doesn’t tell you how a tool behaves in your other apps. Take one label, “green check,” and repeat it in two places: an empty Notepad file and a new email draft. Leave the To field of the draft empty and don’t press Send. The test only needs the message body.",
        "Start with Win + H. In Notepad, click in the empty file, press Win + H, say “green check” and stop the microphone. In the email draft, click in the message body and do the same. Then switch to the desktop app you picked, Wispr Flow or Sensay. Click in the same two places, hold its shortcut, say “green check,” release and wait before you click anywhere else. Flow’s default is Ctrl + Windows. Sensay’s public pages don’t name a default shortcut, so look it up in the app first.",
        "Write one of three results after each try. Inserted: the words appeared at the cursor. Pasted by hand: nothing appeared, and you had to paste or retype the words yourself. Other field: the words landed somewhere else, such as Subject, To or a search box. If they landed in To, delete them before you do anything else.",
        { label: "Results for “green check”", template: "Tool | Notepad | Email draft (To left empty)\nWin + H | [Inserted / Pasted by hand / Other field] | [Inserted / Pasted by hand / Other field]\n[Desktop app] | [Inserted / Pasted by hand / Other field] | [Inserted / Pasted by hand / Other field]" },
        "Choose the tool with Inserted in both columns. If both tools have a Pasted by hand or Other field result, repeat those tries once with the cursor clearly placed in the message body. If the results stay the same, choose the tool with fewer extra steps. If both tools pass everywhere, keep Win + H unless holding a key worked better for you in the three-label test. Win + H needs no install."
      ]
    }
  ],
  cta: [
    "Try one",
    "two-handed sample.",
    "Stretch the fabric and describe it. Which control lets you finish the label without letting go at the wrong moment?"
  ],
  related: [
    "A078",
    "A079"
  ]
};
