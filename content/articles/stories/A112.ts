import type { StorySource } from "./types";

export const story112: StorySource = {
  id: "A112",
  status: "published",
  publishedAt: "2026-12-15T17:54:06Z",
  topic: "Open source",
  headline: [
    "Open source dictation",
    "that types at the cursor"
  ],
  summary: "Try Handy for a desktop app with a model picker on Mac, Windows or Linux. On Linux, consider nerd-dictation if you want to bind your own start and stop commands. Check the app license, model terms and insertion method separately.",
  cover: {
    type: "comparison",
    title: "From source code to a line in an editor",
    criterion: "Check",
    options: [
      {
        label: "Handy"
      },
      {
        label: "nerd-dictation"
      }
    ],
    rows: [
      {
        label: "App license",
        values: [
          "MIT",
          "GPL-3.0"
        ]
      },
      {
        label: "Setup",
        values: [
          "Install the desktop build and download a model.",
          "On Linux install dependencies, the utility and a Vosk model."
        ]
      },
      {
        label: "Input",
        values: [
          "Choose a shortcut and paste method.",
          "Bind the full commands with model path and input settings."
        ]
      }
    ]
  },
  lead: "A promising project page shows a perfect transcript in a terminal. You write in a word processor. There’s still a gap between those two windows.",
  chapters: [
    {
      label: "A desktop build",
      title: "Start with the model picker",
      body: [
        {
          intro: "Open the",
          link: "https://github.com/cjpais/Handy",
          label: "Handy repository",
          outro: " and follow its download link for your operating system and processor. Install the app, choose a local model and let it finish downloading. Check microphone permissions and the recording shortcut in Settings."
        },
        {
          intro: "Click in a plain text editor. Use the shortcut as configured and say “The bridge reopens in April.” Stop and look for the line. If you have text in history but an empty document, revisit",
          link: "https://handy.computer/docs/paste-methods",
          label: "Handy’s paste methods",
          outro: ". A clipboard paste and simulated typing can behave differently in the same editor."
        }
      ]
    },
    {
      label: "A Linux shortcut",
      title: "Decide how the text will travel",
      body: [
        {
          intro: "Follow the installation section in",
          link: "https://github.com/ideasman42/nerd-dictation",
          label: "nerd-dictation",
          outro: " to install the Python dependencies and a Vosk model for your language. Set up audio capture and an input method your desktop supports. The xdotool route targets X11. On Wayland, check the project’s alternatives for your compositor before proceeding."
        },
        "Start with the project’s installation test. A relative path such as ./model depends on the working directory. Your shortcut manager can start in a different one.",
        "For an X11 example with xdotool installed, suppose you cloned into /home/lee/nerd-dictation and unpacked the model as model inside it. The start shortcut runs /home/lee/nerd-dictation/nerd-dictation begin --vosk-model-dir=/home/lee/nerd-dictation/model and the stop shortcut runs /home/lee/nerd-dictation/nerd-dictation end.",
        "Replace both paths with your own. Keep the same Python environment as in your successful test. If you chose a Wayland input tool, include the --simulate-input-tool setting you tested in the start command. Keep any recording options you needed in the test as well. From the cloned directory, check the available options with ./nerd-dictation begin --help.",
        "Focus the editor, start with the first shortcut, say the bridge sentence and stop with the other shortcut. Verify that the sentence appeared there. If you start from a terminal and leave focus there, you may type your sentence into the shell. Use a disposable document for this check."
      ]
    },
    {
      label: "Your build",
      title: "Check what you can reproduce",
      body: [
        "Record the project release, model name and input method alongside the result. The application licenses above refer to the repositories checked December 15, 2026. Both examples use local recognition. The app license doesn’t cover the terms of a separately downloaded model or any external service you choose to add.",
        "Keep the packaged route if you want to change models from a menu. Choose the Linux utility if controlling those shortcuts and dependencies is worth the setup."
      ]
    }
  ],
  cta: [
    "Move the",
    "insertion point.",
    "Put the cursor before “April” in the saved test line. Dictate “early” and check where it lands."
  ],
  related: [
    "A046",
    "A102"
  ]
};
