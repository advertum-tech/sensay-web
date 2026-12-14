import type { StorySource } from "./types";

export const story010: StorySource = {
  id: "A010",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Fedora Workstation",
  headline: [
    "Set up speech to text",
    "on Fedora Workstation"
  ],
  summary: "On a conventional Fedora Workstation installation, match the RPM to your system, verify the download and install the local file with DNF. Select the microphone and test one line in a graphical editor. The example uses Sensay 0.2.1 and DNF5.",
  cover: {
    type: "flowchart",
    title: "From an RPM to editable text",
    steps: [
      {
        label: "Match",
        detail: "Use the Fedora RPM for your installed architecture. Confirm its origin and approval before installation."
      },
      {
        label: "Install",
        detail: "Give DNF5 the local file path. Review the proposed changes before accepting."
      },
      {
        label: "Configure",
        detail: "Start Sensay. Check the input and activation key. Follow any desktop setup notice."
      },
      {
        label: "Test",
        detail: "Hold the key in a blank editor, speak, release and check for editable words."
      }
    ]
  },
  lead: "The filename ends in .rpm, yet double-clicking it didn’t put a microphone in your editor. Treat the download, the installation and the first recording as three separate checkpoints.",
  chapters: [
    {
      label: "The package",
      title: "Find the right RPM",
      body: [
        "Use these steps on regular Fedora Workstation with DNF5. For an Atomic desktop such as Silverblue, stop and follow its own software installation instructions.",
        {
          intro: "Run rpm -q --queryformat '%{ARCH}\\n' rpm in Terminal. Match x86_64 to the x86_64 RPM and aarch64 to ARM64 on the",
          link: "https://www.sensay.app/download",
          label: "official downloads page",
          outro: ". If the result is different or ambiguous, pause."
        },
        "Confirm the file with the publisher or your administrator. Sensay’s RPM sets up access to keyboard devices and virtual input for the active local user. Keyboard access covers all keystrokes, even though the app needs it to detect the shortcut. Only proceed on a machine where that access and the installation are approved."
      ]
    },
    {
      label: "The transaction",
      title: "Tell DNF where the file is",
      body: [
        "Open a terminal in the download folder. Run ls to confirm the filename. For the verified x86_64 release, the command is sudo dnf5 install ./sensay-0.2.1-1.x86_64.rpm",
        {
          intro: "For the matching ARM64 release, use sudo dnf5 install ./sensay-0.2.1-1.aarch64.rpm instead. The ./ points to a file in this directory. See the",
          link: "https://dnf5.readthedocs.io/en/latest/commands/install.8.html",
          label: "DNF5 local installation examples"
        },
        "Review the package and dependencies. Cancel if verification fails or the transaction would remove unexpected packages. Wait for successful completion."
      ]
    },
    {
      label: "The editor",
      title: "Write the first lab label",
      body: [
        "Launch Sensay from Applications. If GNOME needs a new session to load its extension, save your work, sign out and back in, then reopen Sensay. Run sensay settings from Terminal to open Settings and check Microphone and Activation key. Run sensay history to open History. Hosted recognition needs a connection.",
        "Click in a blank document in Text Editor. Hold the activation key, say “Spare sensor on shelf three” and release. Stay there. Replace “three” with “four.” If History contains the sentence but the editor is blank, check the desktop’s paste setup before reinstalling."
      ]
    }
  ],
  cta: [
    "Move the",
    "sensor.",
    "Can you edit the shelf number in Text Editor? Check the microphone if no words were recognized, or recover the line from History if it’s there."
  ],
  related: [
    "A098",
    "A011"
  ]
};
