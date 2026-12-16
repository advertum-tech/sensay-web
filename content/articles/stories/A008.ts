import type { StorySource } from "./types";

export const linuxOptions: StorySource = {
  id: "A008",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  updatedAt: "2026-12-16T18:52:37Z",
  topic: "Linux",
  headline: ["Voice typing on Linux", "for your desktop"],
  summary: "On Linux, choose Sensay for a hold-to-talk shortcut with hosted recognition, Handy for on-device dictation, or Speech Note for a clipboard workflow. Check your desktop session before you count on automatic insertion.",
  cover: {
    type: "comparison",
    title: "Which Linux tool fits your editor?",
    criterion: "Tool",
    options: [{ label: "Recognition" }, { label: "Text entry" }],
    rows: [
      {
        label: "Sensay",
        values: [
          "Hosted or your own server.",
          "X11 paste or GNOME Wayland extension.",
        ],
      },
      {
        label: "Handy",
        values: [
          "Local model download.",
          "Paste helper or manual Ctrl + V.",
        ],
      },
      {
        label: "Speech Note",
        values: [
          "Local model for offline use.",
          "Clipboard or direct entry. Wayland needs ydotool for direct entry.",
        ],
      },
    ],
  },
  lead: "Imagine two people installing the same package on Ubuntu. One sees a sentence appear in the editor. The other finds the whole sentence in the app’s history and a blank page in front of them.",
  chapters: [
    {
      label: "The choice",
      title: "Do you need the words to appear automatically?",
      body: [
        {
          intro: "If the recording has to stay on this machine, start with",
          link: "https://handy.computer/docs/linux",
          label: "Handy’s Linux guide",
          outro: ". On X11, check for xdotool. On GNOME or KDE Wayland, check for ydotool and wl-clipboard. If you can’t install a helper, try manual paste first.",
        },
        {
          intro: "If you already use Speech Note, try its",
          link: "https://github.com/mkiol/dsnote#insert-into-active-window",
          label: "active window action",
          outro: ". On X11, try it directly. On Wayland, it needs the ydotool daemon and, with Flatpak, permission to reach it. The clipboard action lets you paste the caption yourself.",
        },
        "For hosted recognition with a held shortcut, check your processor. Sensay offers Linux builds for x86_64 and ARM64. On GNOME Wayland, make sure you can enable a Shell extension. On another compositor, try your actual caption field before committing to this route.",
      ],
    },
    {
      label: "Your setup",
      title: "What’s running on this desk?",
      body: [
        "Open a terminal from the desktop where you’ll actually dictate. A shell connected to a remote server would describe the wrong machine. These checks just print information.",
        {
          intro: "Run cat /etc/os-release and read PRETTY_NAME for the distribution. Here’s the",
          link: "https://www.freedesktop.org/software/systemd/man/latest/os-release.html",
          label: "definition of the OS name",
        },
        {
          intro: "On Debian or Ubuntu, run dpkg --print-architecture to get the",
          link: "https://manpages.debian.org/bookworm/dpkg/dpkg.1.en.html",
          label: "package architecture",
          outro: ". Use this result for the DEB even if uname -m reports a different name. On Fedora, check uname -m for the machine type and confirm that the matching RPM fits your installed system.",
        },
        {
          intro: "Run echo $XDG_SESSION_TYPE and look for wayland or x11. Then run echo $XDG_CURRENT_DESKTOP for the desktop name. A value like ubuntu:GNOME identifies GNOME. The",
          link: "https://www.freedesktop.org/software/systemd/man/latest/pam_systemd.html",
          label: "session type",
          outro: " can be missing. If either answer is empty or unfamiliar, check your desktop’s system information or ask whoever set up the computer before following a session-specific procedure.",
        },
        "Suppose you get Ubuntu, amd64, wayland and ubuntu:GNOME. Keep all four answers. You’ll use the first two to choose a file and the last two to check how the words get into your editor.",
      ],
    },
    {
      label: "Package",
      title: "Which download fits?",
      body: [
        {
          intro: "For our Ubuntu example, choose the x86_64 DEB on the",
          link: "https://www.sensay.app/download",
          label: "Sensay download page",
          outro: ". That’s the file for amd64. On Debian or Ubuntu with arm64, choose the ARM64 DEB. For any other dpkg result, including armhf, neither of those files matches. Stop here.",
        },
        "On Fedora, look in the RPM row. The x86_64 build is for an x86_64 system. The ARM64 build is for aarch64. If the system can’t use either architecture, skip these packages.",
        "On another distribution with a matching processor, check whether you can run an AppImage and complete Sensay’s separate device setup. For Sensay 0.2.1 the DEB and RPM include a rule that grants the active local user access to keyboard input and virtual input for pasting. Review those permissions before installing, especially on a shared computer.",
        {
          intro: "If speech recognition needs to run on the computer itself, look at",
          link: "https://handy.computer/docs",
          label: "Handy’s downloadable models",
          outro: ". You’ll need space for a speech model on the machine.",
        },
        {
          intro: "Check your processor against the",
          link: "https://handy.computer/download",
          label: "Handy downloads page",
          outro: ". Sensay’s hosted recognition sends your recording over the network. Its Local option on Linux needs a speech server you provide.",
        },
      ],
    },
    {
      label: "Mint Cinnamon",
      title: "Speech to text on Linux Mint Cinnamon",
      body: [
        {
          intro: "Take",
          link: "https://www.linuxmint.com/download_all.php",
          label: "Linux Mint 22 Cinnamon",
          outro: " on a PC where dpkg --print-architecture prints amd64. For Sensay 0.2.1 the matching package is sensay_0.2.1_amd64.deb. Review the device access above and the dependencies in the package installer before accepting the installation.",
        },
        "In Cinnamon’s sound settings, select your microphone under Input and speak. Look for activity on the meter. In Sensay Settings, select the same microphone and read Activation key. A fresh 0.2.1 configuration uses Ctrl + Super. Use the binding you actually see.",
        "Suppose the session check returned x11. With the hosted service connected, open a blank text document, hold the key combination, say “Footbridge in morning fog” and release. Keep the editor focused. Cinnamon on X11 uses the clipboard route here. You can skip the GNOME extension instructions.",
        "If the caption exists in History, copy it before troubleshooting the paste. If the desktop never started recording, look for a Cinnamon shortcut using the same keys. For a recording with no transcript, recheck the selected input and the speech service.",
      ],
    },
    {
      label: "Session",
      title: "Should the words appear on their own?",
      body: [
        "If you want to hold a key and have text appear automatically on our Ubuntu desktop, try Sensay with its GNOME Shell extension. In 0.2.1 Sensay sets up the extension at launch. If it reports that the extension isn’t running yet, save your work, log out and sign back in. On X11, Sensay uses the clipboard and paste keys instead. On other Wayland desktops, test insertion in your editor before relying on it.",
        "In Handy, go to Settings → Advanced and set Paste Method to None if a manual paste is fine. Handy copies the transcript. You paste it yourself. Save anything important on the clipboard first.",
        "On Wayland, if the Handy shortcut only works while its own window is in front, use the desktop shortcut in Handy’s Linux guide above. Press once to start and again to stop. If holding a key is essential, that particular shortcut won’t do it.",
      ],
    },
    {
      label: "Editor test",
      title: "Try a caption under a photo",
      body: [
        "Imagine you’re labeling photos of a hiking trip. In a text editor, type “Photo 12” and put the cursor on the next line. Use a microphone and an English speech model or service. For a hosted service, stay online. Leave the editor in front.",
        "With Sensay, hold your activation key, say “The bridge before the climb” and release it. With Handy, use your configured recording shortcut. For the Wayland desktop toggle, press once, say the same words and press again. If you selected manual paste, wait for the transcript to be copied and press Ctrl + V in the editor. Look for the full caption under Photo 12.",
        {
          intro: "For automatic insertion, the line should arrive without your help. If it’s only in Sensay History,",
          storyId: "A139",
          label: "recover the caption and check insertion",
          outro: ". If the shortcut didn’t start recording at all, check the shortcut in that desktop session first.",
        },
        "A successful paste by hand is enough if you chose that workflow. If you need direct insertion, repeat the test inside your photo app’s actual caption field. That field may behave differently from a plain text editor.",
      ],
    },
  ],
  cta: ["Label", "the next photo.", "Try the caption in a second field. Count it as automatic insertion only if the words appear before you press paste."],
  related: ["A009", "A035"],
};
