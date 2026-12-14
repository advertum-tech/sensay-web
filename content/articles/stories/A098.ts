import type { StorySource } from "./types";

export const linuxPackages: StorySource = {
  id: "A098",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  topic: "Linux downloads",
  headline: ["DEB, RPM or AppImage?", "Pick a Linux dictation package"],
  summary: "For Sensay, start with a DEB on Debian or Ubuntu and an RPM on Fedora. Check the package architecture before downloading. On other distributions, consider an AppImage only if your system supports that build and you can complete its device setup.",
  cover: {
    type: "mind-map", title: "Which Sensay file fits this Linux computer?",
    topic: "Choose one download",
    branches: [
      { label: "DEB", detail: "Debian or Ubuntu. Use the dpkg command below. Choose x86_64 for amd64 or ARM64 for arm64. Stop for other results." },
      { label: "RPM", detail: "Fedora. Check the installed rpm package’s architecture. Choose x86_64 for x86_64 or ARM64 for aarch64. Stop for other results." },
      { label: "AppImage", detail: "Check AppImage support and the device rule below. If missing, the rule needs admin approval. Match a 64-bit x86_64 or aarch64 system to x86_64 or ARM64 respectively." },
    ],
  },
  lead: "Six download buttons can represent just two decisions. Which kind of file does your system use? And which build of that file can it run?",
  chapters: [
    {
      label: "The row",
      title: "Start with the distribution",
      body: [
        { intro: "In a terminal on the computer where you’ll dictate, run cat /etc/os-release. Read PRETTY_NAME to identify the", link: "https://www.freedesktop.org/software/systemd/man/latest/os-release.html", label: "Linux distribution" },
        { intro: "On the", link: "https://www.sensay.app/download", label: "Sensay download page", outro: ", take the Debian or Ubuntu row for a DEB, or the Fedora row for an RPM. Those packages use the distribution’s package manager. If your system uses a different installation process, check its documentation before choosing a file." },
        "If a shared computer is managed by someone else, ask which formats and permissions are allowed. Sensay 0.2.1 needs access to keyboard input for its shortcut and uses virtual input for some paste operations. Its DEB and RPM include device access rules for the active local user.",
      ],
    },
    {
      label: "The build",
      title: "Translate the result into a filename",
      body: [
        { intro: "Debian or Ubuntu. Run dpkg --print-architecture. The", link: "https://manpages.ubuntu.com/manpages/jammy/man1/dpkg.1.html", label: "architecture used by dpkg", outro: " is the one you need for this choice. If you see amd64, select x86_64, even on an Intel PC. The filename ends in _amd64.deb. For arm64, select ARM64 and check for _arm64.deb." },
        "Suppose the machine reports aarch64 for uname -m but dpkg reports armhf. You might be tempted by the ARM64 button. Stop here. Neither DEB on this page is an armhf package.",
        { intro: "Fedora. To see the architecture of the installed RPM tool, run rpm -q --queryformat '%{ARCH}\\n' rpm in a terminal. This uses", link: "https://rpm.org/docs/latest/man/rpm-queryformat.7.html", label: "RPM’s package query format", outro: ". For x86_64, choose the .x86_64.rpm file. For aarch64, choose ARM64 and look for .aarch64.rpm. If the result is missing, different or ambiguous, check with your distribution before continuing." },
        "Here’s a useful cross-check. The same ARM64 label points to _arm64.deb for Ubuntu and .aarch64.rpm for Fedora. The different endings tell you which package manager gets the file.",
      ],
    },
    {
      label: "The portable file",
      title: "When would an AppImage help?",
      body: [
        { intro: "An AppImage is a file you run directly. It still needs a compatible Linux system and permission to run as a program. Check the", link: "https://docs.appimage.org/introduction/quickstart.html", label: "AppImage requirements and launch steps", outro: " for your desktop." },
        "Use uname -m as a first check. Confirm with your distribution that the installed operating system also runs 64-bit applications for that architecture. On a matching x86_64 system, look for -x86_64.AppImage. On a matching aarch64 system, the ARM64 download ends in -aarch64.AppImage. If you can’t confirm the match, pause.",
        "With Sensay 0.2.1 the AppImage has a separate one-time setup for device access. If the device access rule is missing, installing it requires administrator approval. If it’s already in place, setup skips that step. On a managed computer, ask IT to check the rule and confirm that the app is allowed before choosing this download.",
        { intro: "You may also see different setup steps for GNOME on Wayland. If you’re unsure which ones apply,", storyId: "A100", label: "check the session on the desktop you’ll use" },
      ],
    },
  ],
  cta: ["Check", "the ending.", "Before opening your download, match its final architecture and extension to the row you picked. On Ubuntu with amd64, look for _amd64.deb."],
  related: ["A009", "A008"],
};
