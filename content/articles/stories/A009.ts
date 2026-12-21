import type { StorySource } from "./types";

export const ubuntuDictation: StorySource = {
  id: "A009",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  updatedAt: "2026-12-21T15:17:24Z",
  topic: "Ubuntu",
  headline: ["Set up voice dictation", "on Ubuntu"],
  summary: "For Sensay on Ubuntu Desktop, match the DEB to your system’s architecture. Install it with APT, check the microphone and activation key, then dictate into a blank editor. The hosted speech service needs an internet connection.",
  cover: {
    type: "flowchart", title: "From the Sensay DEB to a line of text on Ubuntu",
    steps: [
      { label: "Match the DEB", detail: "Check dpkg architecture. Choose amd64 or arm64." },
      { label: "Review access", detail: "Check keyboard and paste permissions before installing with APT." },
      { label: "Set up input", detail: "Check mic activity, speech service and activation key." },
      { label: "Try a line", detail: "Hold the key in an editor. Speak, release and look for the words." },
    ],
  },
  lead: "Two files on the download page end in .deb. Pick the right one before you open a terminal to install anything. The name on your laptop lid won’t tell you which one you need.",
  chapters: [
    {
      label: "Your machine",
      title: "Match the package to Ubuntu",
      body: [
        "This walkthrough covers Sensay 0.2.1 on a local Ubuntu desktop with a keyboard and microphone. It follows the package contents and release code. We haven’t tested each Ubuntu release or desktop session.",
        { intro: "In Terminal, run dpkg --print-architecture to read the", link: "https://manpages.ubuntu.com/manpages/jammy/man1/dpkg.1.html", label: "package architecture", outro: ". If the result is amd64, pick the x86_64 DEB. That includes compatible Intel machines. For arm64, pick ARM64. For any other result, stop here." },
        { intro: "Use the Debian or Ubuntu row on the", link: "https://www.sensay.app/download", label: "Sensay download page", outro: ". For example, an amd64 system takes sensay_0.2.1_amd64.deb. The ARM file ends in _arm64.deb." },
      ],
    },
    {
      label: "Installation",
      title: "Review what APT will install",
      body: [
        "Before running the command, decide whether the device permissions are appropriate for this computer, especially if you share it. The DEB adds a rule giving the active local user access to keyboard input for the shortcut and virtual input for pasting. The separate AppImage setup step doesn’t apply here.",
        { intro: "The package requires libc6 version 2.35 or later, among other dependencies. If the dependencies are already installed, APT may proceed without asking for confirmation. See", link: "https://ubuntu.com/os/docs/latest/tutorial/learn-the-command-line/managing-software/", label: "Ubuntu’s guide to installing local packages" },
        "If you’re comfortable with that access, open a terminal in the download folder. Check the filename with ls. For the amd64 example the command is sudo apt install ./sensay_0.2.1_amd64.deb. Replace the filename with your exact download, including its version. The leading ./ tells APT to use the file in this folder.",
        "If APT asks you to confirm, review the proposed changes first. If it reports unmet dependencies, stop and check the package and Ubuntu release.",
      ],
    },
    {
      label: "Settings",
      title: "Choose what listens and what transcribes",
      body: [
        { intro: "On the standard GNOME desktop, open Settings → Sound → Input. Select your microphone and check that the", link: "https://help.gnome.org/gnome-help/sound-usemic.html", label: "input level responds to your voice", outro: ". If it stays flat, check the hardware mute switch and the selected source." },
        "Launch Sensay from Applications. Open Settings from the tray, or run sensay settings in Terminal. Under Microphone, choose the device you just checked. Read the shortcut next to Activation key so you know which keys to hold.",
        "Under Speech service, choose Sensay Whisper or Sensay Parakeet if you’re comfortable sending the recording to the hosted service. Stay online for the test. If Local is selected, it needs a working speech server at the configured address.",
      ],
    },
    {
      label: "First result",
      title: "Look in two places",
      body: [
        "Click in a blank document in Text Editor. Hold your activation key, say “The library opens at ten” and release the key. Stay in the editor until the result arrives. If the line appears there, you’ve checked recording, recognition and insertion in this application.",
        { intro: "If the editor stays empty, run sensay history. A matching transcript means you can", storyId: "A139", label: "recover the words and check the paste", outro: ". If there’s an error instead, check the speech service and connection. If there’s no new entry, recheck the activation key and the microphone before trying again." },
        { intro: "Next, repeat the line in a text editor inside Terminal. In Terminal, type nano library-note.txt by hand and press Enter. The", link: "https://www.nano-editor.org/dist/latest/nano.html", label: "nano manual", outro: " gives nano [FILE] as the usual way to start it. If nano isn’t installed, open the terminal editor you already use and switch it to the mode where typed letters go into the text. Wait until the editor fills the window and the cursor sits in the empty draft. Type one letter by hand and delete it. If it appeared in the draft, the cursor is in the text. Then hold your activation key, say “The library opens at ten” and release. The help lines at the bottom of nano show its commands." },
        "Dictate only after the cursor is inside the draft. Don’t dictate at the shell prompt, where commands are typed, and don’t try to run commands by voice. A dictated line that lands at the prompt can run as a command.",
        { intro: "Read the two signals separately. A new History entry means Sensay recognized your speech. A line under the cursor in the draft means the text was inserted. If History has the line and the draft is empty, open History from the tray menu, choose “Copy the text” on the matching row and paste it into the draft. In GNOME Terminal,", link: "https://help.gnome.org/users/gnome-terminal/stable/txt-copy-paste.html.en", label: "the copy and paste help", outro: " says to right-click and select Paste, or press Shift + Ctrl + V. Ctrl + V doesn’t paste there. In another terminal, use the Paste item in its menu. These keys are for your own paste. Whether automatic insertion reaches a terminal editor on your desktop is what this test shows." },
      ],
    },
  ],
  cta: ["Change the", "opening time.", "Dictate a second line with “eleven” in the same editor. Look for two distinct lines after you press Return between takes."],
  related: ["A354", "A043"],
};
