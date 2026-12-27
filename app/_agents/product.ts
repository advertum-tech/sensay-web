import { en } from "@/app/locales/en";
import { buildVersions, downloadUrls, linuxDownloads } from "@/app/utils/downloads";

export const origin = en.metadata.url;
export const productSummary = "Sensay is a desktop dictation app for macOS, Windows and Linux. Speak into your microphone to enter text at the cursor.";
export const beta = "Sensay is free for a limited time. No account or payment card is required.";

export const facts = [
  ["How do I dictate?", "Click in a text field, hold the recording shortcut, speak and release. Review the text before sending. Start with a short sentence in a blank note."],
  ["Where can I use it?", "Try a message, an email draft or a prompt in a text editor. Insertion depends on the active field and the permissions your operating system grants."],
  ["Which computers are supported?", "The desktop releases cover macOS 13 or later on Apple silicon and Intel, Windows 10 and 11 on x64, and Linux on x86_64 and ARM64."],
  ["Does it need the internet?", "Hosted recognition sends your recording to a speech service over the network. On macOS and Linux, the Local setting lets you supply the address of a speech server you run. The app must be able to reach it."],
  ["What if the words don’t appear?", "Check that the intended field still has focus. On macOS and Linux, if the transcript is in Sensay history, you can copy it and paste it into your draft."],
  ["Can it write up a meeting?", "You can dictate your own recap after a call. Recording the call, identifying speakers and transcribing an uploaded file are separate tasks outside the dictation workflow described here."],
  ["What does it cost?", beta],
  ["Who makes Sensay?", "Advertum develops Sensay."],
] as const;

const linuxFormats = [
  ["deb", "Debian or Ubuntu", ".deb"],
  ["rpm", "Fedora", ".rpm"],
  ["appimage", "AppImage", ".AppImage"],
] as const;

export const platforms = [
  {
    id: "macos", name: "macOS", version: buildVersions.mac,
    help: "macOS 13 or later. Open About This Mac. Choose Apple silicon for an Apple M-series chip, or Intel for an Intel processor.",
    files: [
      { label: "Apple silicon", arch: "arm64", format: ".dmg", url: downloadUrls["mac-arm"] },
      { label: "Intel", arch: "x64", format: ".dmg", url: downloadUrls["mac-x64"] },
    ],
  },
  {
    id: "windows", name: "Windows", version: buildVersions.windows,
    help: "Windows 10 or 11. Check System type under Settings → System → About for an x64-based processor.",
    files: [{ label: "Windows installer", arch: "x64", format: ".exe", url: downloadUrls.windows }],
  },
  {
    id: "linux", name: "Linux", version: buildVersions.linux,
    help: "Choose your package format and processor. Run uname -m in a terminal to check the architecture. For aarch64, choose ARM64.",
    files: linuxFormats.flatMap(([format, label, extension]) =>
      (["x86_64", "arm64"] as const).map(arch => ({
        label, arch: arch === "arm64" ? "ARM64" : arch, format: extension, url: linuxDownloads[format][arch],
      }))),
  },
].map(platform => ({
  ...platform,
  files: platform.files.flatMap(file => file.url ? [{ ...file, url: file.url }] : []),
})).filter(platform => platform.files.length > 0);

export const downloadSummary = "Sensay is a voice dictation app by Advertum for macOS, Windows and Linux. Choose the installer for your operating system and processor.";
export const productPages = [
  { path: "/facts", title: "What is Sensay?", description: productSummary },
  { path: "/download", title: "Download for macOS, Windows and Linux", description: downloadSummary },
] as const;
