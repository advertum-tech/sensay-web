import type { StorySource } from "./types";

export const windowsInstaller: StorySource = {
  id: "A078",
  status: "published",
  publishedAt: "2026-12-14T18:47:42Z",
  topic: "Windows installation",
  headline: ["Install a dictation app", "from a Windows EXE"],
  summary: "On Windows 11, check that the installer fits your PC and comes from a publisher you trust. Run an approved EXE, review the setup choices and launch the installed app from Start. If Windows blocks it or you can’t verify the publisher, stop and check with the vendor or IT.",
  cover: {
    type: "flowchart", title: "A first Windows 11 install from an approved EXE",
    steps: [
      { label: "Check the file", detail: "Match the official source, publisher and PC type. Stop if any check fails." },
      { label: "Run setup", detail: "Open the approved EXE. Stop if blocked. Cancel any prompt unless both app and publisher match. Review setup choices." },
      { label: "Launch", detail: "Finish setup. Find the installed app in Start and check its recording shortcut." },
      { label: "Test", detail: "In Notepad, dictate a short line. Stop recording and check that you can edit the words." },
    ],
  },
  lead: "The file in Downloads and the item you want in Start can have almost the same name. Open the first one every morning and you may keep getting invited to install a program you already have.",
  chapters: [
    {
      label: "Before setup",
      title: "Can this PC run the installer?",
      body: [
        "On a work PC, check whether you need to use the company software catalog. If installation needs approval, request it before opening the EXE.",
        { intro: "Windows 11 in S mode only runs apps from the Microsoft Store. If that’s your setup, look for an approved Store option. See", link: "https://support.microsoft.com/en-us/windows/experience/platform-variants/windows-10-and-windows-11-in-s-mode-faq", label: "Microsoft’s S mode FAQ" },
        "For a regular desktop installation, open Settings → System → About. Read System type. An x64-based processor and an ARM-based processor can both be described as 64-bit. Check which one the developer lists for that version.",
        { intro: "Use the developer’s own downloads page and compare the product, version and publisher with what you expect. Avoid third-party download buttons. See", link: "https://support.microsoft.com/en-au/windows/apps/how-to-install-programs-from-online-sources-on-windows", label: "Microsoft’s guidance on installing software from the web" },
      ],
    },
    {
      label: "Publisher check",
      title: "What if the publisher is unknown?",
      body: [
        "In File Explorer, right-click the EXE and choose Properties. If there’s a Digital Signatures tab, select the signature, open Details and check both the signer and the signature status. If the signer is unfamiliar, the signature fails or you can’t establish who provided the file, stop. Ask the developer for a verifiable installer or use a package approved by IT.",
        { intro: "For example, the", link: "https://www.sensay.app/download", label: "Sensay Windows download", outro: " is for x64. When we inspected Sensay-Setup-0.3.1.exe on December 14, 2026, we found no embedded digital signature. You can’t confirm its publisher through that signature check. If you need a signed installer, pause here." },
        { intro: "If the app is blocked or a permission prompt shows an unknown or unexpected publisher, cancel. Keep Windows security protections on. Microsoft describes how", link: "https://learn.microsoft.com/en-gb/windows/security/application-security/application-control/user-account-control/how-it-works", label: "Windows displays publisher information" },
        { intro: "Need to write something while you wait? If online speech recognition is allowed, try", storyId: "A006", label: "Windows 11 voice typing without an installation" },
      ],
    },
    {
      label: "The wizard",
      title: "Go from Downloads to Start",
      body: [
        "Continue only with a verified installer you’re allowed to run. Double-click it in Downloads. If a permission prompt appears, read it before granting access. The app and publisher must match what you checked.",
        "In a typical setup wizard, review the license, installation location and optional startup settings. Leave optional items unchecked if you don’t want them. Choose Install when you’re ready, wait for completion and close the wizard with Finish. Some installers skip these choices.",
        "Open Start and search for the app by name. Open the installed app, check its microphone permission and find its recording instructions. If you see a setup wizard again, close it and check which result you opened.",
      ],
    },
    {
      label: "First launch",
      title: "Give the installed app its own test",
      body: [
        "Leave Windows voice typing closed. Use a working microphone and a speech service that supports English. Stay online if it needs a connection. In an empty Notepad document, start recording with the installed app’s shortcut, say “Keep the receipt” and stop according to its instructions.",
        "If the app uses manual paste, paste the result now. Change “receipt” to “ticket” with the keyboard. A line you can edit shows that the app delivered text. If recording never starts, check microphone access and the shortcut before running setup again.",
      ],
    },
  ],
  cta: ["Start with", "the publisher.", "Check the installer’s signature and publisher before opening it. If you can’t verify them, ask for a signed copy."],
  related: ["A080", "A003"],
};
