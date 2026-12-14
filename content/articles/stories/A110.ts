import type { StorySource } from "./types";

export const story110: StorySource = {
  id: "A110",
  status: "published",
  publishedAt: "2026-12-14T19:32:59Z",
  topic: "Linux architecture",
  headline: [
    "ARM64 or x86_64?",
    "Match a Linux dictation build"
  ],
  summary: "Use uname -m for a first look at the kernel architecture. Then check the installed system or package manager. In Debian and Ubuntu, amd64 matches x86_64 and arm64 matches aarch64. A 64-bit kernel alone can’t settle the package choice.",
  cover: {
    type: "decision-tree",
    title: "Which architecture fits a Sensay DEB?",
    question: "On Debian or Ubuntu, does the dpkg check below return arm64?",
    yes: {
      label: "ARM64",
      detail: "Choose the ARM64 DEB. Its filename ends in _arm64.deb."
    },
    no: {
      label: "Check for amd64",
      detail: "Choose the x86_64 DEB only for amd64. Stop for armhf, i386 or any other result."
    }
  },
  lead: "An Intel laptop just asked you for a file labeled amd64. A small ARM board produced two different answers to two architecture checks. Both results can make sense.",
  chapters: [
    {
      label: "The laptop",
      title: "Translate the package name",
      body: [
        {
          intro: "Run uname -m in a terminal on the target Linux desktop. Suppose the result is x86_64. On Debian or Ubuntu, run dpkg --print-architecture to get the",
          link: "https://manpages.ubuntu.com/manpages/jammy/man1/dpkg.1.html",
          label: "package architecture",
          outro: ". For amd64, use the x86_64 row on Sensay’s download page, including on an Intel laptop."
        },
        "The corresponding Fedora check is rpm -q --queryformat '%{ARCH}\\n' rpm for the installed RPM tool. For a normal native system, match x86_64 to the RPM ending in .x86_64.rpm and aarch64 to .aarch64.rpm. Pause if the result is ambiguous."
      ]
    },
    {
      label: "The board",
      title: "When the two results disagree",
      body: [
        {
          intro: "An aarch64 kernel can coexist with a 32-bit user environment. If dpkg says armhf, the ARM64 DEB is the wrong choice. The",
          link: "https://www.sensay.app/download",
          label: "Sensay 0.2.1 packages",
          outro: " don’t include that architecture. The download page’s aarch64 hint assumes a matching 64-bit system. For DEBs use the dpkg result, even if the kernel suggests ARM64. Changing the extension won’t change the program."
        },
        "If dpkg instead reports arm64 on that board, select the ARM64 DEB ending in _arm64.deb. For an AppImage, confirm the installed userspace supports the matching 64-bit binary and check the runtime requirements separately."
      ]
    },
    {
      label: "A failed launch",
      title: "Keep the actual error",
      body: [
        "If you see “Exec format error,” save the filename and exact message. Recheck the target machine and download against each other before trying again. A mismatch is one possible explanation. If they agree, check file integrity and distribution support with the publisher."
      ]
    }
  ],
  cta: [
    "Trust the",
    "package check.",
    "On the board with an aarch64 kernel, read the dpkg result again. If it says armhf, set the ARM64 DEB aside. If it says arm64, check for the _arm64.deb ending."
  ],
  related: [
    "A010",
    "A099"
  ]
};
